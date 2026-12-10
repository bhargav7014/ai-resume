import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 3001
const groqApiKey = process.env.GROQ_API_KEY
const geminiApiKey = process.env.GEMINI_API_KEY
const perplexityApiKey = process.env.PERPLEXITY_API_KEY

app.use(express.json({ limit: '2mb' }))

const cooldownUntil = new Map()
const RATE_LIMIT_COOLDOWN_MS = 60_000

function isInCooldown(name) {
  const until = cooldownUntil.get(name)
  if (!until) return false
  if (Date.now() >= until) {
    cooldownUntil.delete(name)
    return false
  }
  return true
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(groqApiKey || geminiApiKey || perplexityApiKey),
    providers: {
      groq: Boolean(groqApiKey),
      gemini: Boolean(geminiApiKey),
      perplexity: Boolean(perplexityApiKey),
    },
  })
})

let cachedGroqModels = null

async function getAvailableGroqModels() {
  if (cachedGroqModels) return cachedGroqModels
  const response = await fetch('https://api.groq.com/openai/v1/models', {
    headers: { Authorization: `Bearer ${groqApiKey}` },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok || !Array.isArray(data.data)) return []
  cachedGroqModels = data.data
    .map((m) => m.id)
    .filter((id) => id && !/whisper|tts|guard|safeguard|prompt-guard|orpheus/i.test(id))
  return cachedGroqModels
}

async function callGroq({ messages, temperature, model, response_format }) {
  const tried = new Set()
  let modelsToTry = [model, 'openai/gpt-oss-120b', 'llama-3.1-8b-instant']
  let lastErr = null

  for (let i = 0; i < modelsToTry.length; i++) {
    const groqModel = modelsToTry[i]
    if (!groqModel || tried.has(groqModel)) continue
    tried.add(groqModel)

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: groqModel, messages, temperature, ...(response_format ? { response_format } : {}) }),
    })
    const data = await response.json().catch(() => ({}))
    if (response.ok) return data

    lastErr = new Error(data.error?.message || 'Groq API request failed.')
    lastErr.status = response.status
    if (response.status !== 400 && response.status !== 404) {
      throw lastErr
    }

    if (i === 0) {
      const available = await getAvailableGroqModels().catch(() => [])
      modelsToTry = [...modelsToTry, ...available]
    }
  }

  throw lastErr
}

async function callGemini({ messages, temperature, response_format }) {
  const systemMessages = messages.filter((m) => m.role === 'system').map((m) => m.content).filter(Boolean)
  const contents = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }],
    }))

  const body = {
    contents,
    generationConfig: {
      temperature,
      ...(response_format?.type === 'json_object' ? { responseMimeType: 'application/json' } : {}),
    },
    ...(systemMessages.length > 0 ? { systemInstruction: { parts: [{ text: systemMessages.join('\n') }] } } : {}),
  }

  const geminiModels = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-pro']
  let lastErr = null

  for (const geminiModel of geminiModels) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(geminiApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    )
    const data = await response.json().catch(() => ({}))
    if (response.ok) {
      const content = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || ''
      return { choices: [{ message: { content } }] }
    }

    lastErr = new Error(data.error?.message || 'Gemini API request failed.')
    lastErr.status = response.status
    if (response.status !== 400 && response.status !== 404 && response.status !== 503) {
      throw lastErr
    }
  }

  throw lastErr
}

async function callPerplexity({ messages, temperature }) {
  const response = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${perplexityApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: 'sonar', messages, temperature }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const err = new Error(data.error?.message || 'Perplexity API request failed.')
    err.status = response.status
    throw err
  }
  return data
}

app.post('/api/ai', async (req, res) => {
  const configured = [
    groqApiKey && { name: 'groq', call: callGroq },
    geminiApiKey && { name: 'gemini', call: callGemini },
    perplexityApiKey && { name: 'perplexity', call: callPerplexity },
  ].filter(Boolean)

  if (configured.length === 0) {
    return res.status(500).json({ error: 'No AI API key (GROQ_API_KEY, GEMINI_API_KEY, or PERPLEXITY_API_KEY) is configured on the server.' })
  }

  const { messages, temperature = 0.3, model = 'llama-3.3-70b-versatile', response_format } = req.body || {}
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages must be a non-empty array.' })
  }

  const active = configured.filter((p) => !isInCooldown(p.name))
  const providers = active.length > 0 ? active : configured

  const errors = []
  let lastStatus = 502
  for (const provider of providers) {
    try {
      const data = await provider.call({ messages, temperature, model, response_format })
      const content = data?.choices?.[0]?.message?.content
      if (!content || !String(content).trim()) {
        throw new Error(`${provider.name} returned an empty response.`)
      }
      return res.json({ ...data, provider: provider.name })
    } catch (error) {
      if (error.status === 429) {
        cooldownUntil.set(provider.name, Date.now() + RATE_LIMIT_COOLDOWN_MS)
      }
      lastStatus = error.status || lastStatus
      errors.push(`${provider.name}: ${error.message}`)
      console.error(`${provider.name} AI error:`, error.message)
    }
  }

  return res.status(lastStatus).json({ error: errors.join(' | ') || 'Unable to reach the AI service.' })
})

app.listen(port, () => {
  console.log(`AI Resume API running on http://localhost:${port}`)
})
