const AI_ENDPOINT = '/api/ai'

const parseJsonResponse = (content) => {
  const cleaned = String(content || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1))
    }
    throw new Error('AI returned invalid JSON')
  }
}

const formatFriendlyAIError = (status, rawMessage = '') => {
  const msg = String(rawMessage || '')
  if (status === 402 || /quota|credits|billing|expired|insufficient/i.test(msg)) {
    return 'AI provider quota or free trial has expired. Please check your API credits in .env.'
  }
  if (status === 429 || status === 503 || /rate limit|too many requests|high demand/i.test(msg)) {
    return 'AI service is temporarily busy or rate-limited. Please wait a moment and try again.'
  }
  if (status === 401 || status === 403) {
    return 'AI authentication failed. Please verify your API keys in .env.'
  }
  return msg || `AI request failed (${status || 'unknown error'}). Please try again.`
}

const requestAI = async ({ messages, model = 'llama-3.3-70b-versatile', temperature = 0.3, json = false }) => {
  let response
  try {
    response = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        ...(json ? { response_format: { type: 'json_object' } } : {}),
      }),
    })
  } catch {
    throw new Error('Unable to reach the AI server. Make sure the backend is running (npm run dev:full).')
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(formatFriendlyAIError(response.status, data.error))

  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('AI returned an empty response. Please try again.')
  return content
}

export const analyzeResumeWithAI = async (resumeData, jobDescription = '') => {
  const prompt = `
You are an elite technical recruiter and ATS optimization expert.
Critically analyze the resume below for professional impact, measurable achievements, and keyword alignment.
${jobDescription ? `TARGET JOB DESCRIPTION:\n${jobDescription}\n` : 'Analyze against modern technology industry standards.'}

Return exactly this JSON shape:
{
  "score": number,
  "feedback": ["tip 1", "tip 2", "tip 3", "tip 4", "tip 5"]
}

Rules:
- Score from 0-100. Be strict; never guarantee employment.
- Give exactly 5 specific, actionable tips.
- Do not invent experience, metrics, skills, employers, or qualifications.
- Only recommend keywords that are supported by the target job description or resume.
- Return JSON only.

RESUME DATA:
${JSON.stringify(resumeData, null, 2)}
`

  const content = await requestAI({
    model: 'llama-3.3-70b-versatile',
    temperature: 0.2,
    json: true,
    messages: [
      { role: 'system', content: 'You are a professional resume analyzer. Return only valid JSON.' },
      { role: 'user', content: prompt },
    ],
  })

  const result = parseJsonResponse(content)
  return {
    score: Math.max(0, Math.min(100, Number(result.score) || 0)),
    feedback: Array.isArray(result.feedback) ? result.feedback.slice(0, 5) : [],
  }
}

export const enhanceTextWithAI = async (text, fieldType, jobDescription = '') => {
  const prompt = `
You are a professional resume writer and ATS specialist. Rewrite this ${fieldType} so it is concise, impactful, and ATS-friendly.
${jobDescription ? `Target job description:\n${jobDescription}\n` : ''}

Rules:
- Start bullet points with strong action verbs and highlight measurable results already present in the text.
- Preserve all original facts; never invent numbers, metrics, technologies, responsibilities, employers, or achievements.
- If a target job description is provided, align phrasing and relevant keywords only when supported by the original text.
- Do not add explanations, markdown headings, or quotation marks.
- Return only the improved text.

Original text:
${text}
`

  return (await requestAI({
    model: 'llama-3.1-8b-instant',
    temperature: 0.4,
    messages: [{ role: 'user', content: prompt }],
  })).trim()
}

export const parseResumeWithAI = async (rawText) => {
  const prompt = `
Extract structured resume data from the raw text below.
Return exactly this JSON structure:
{
  "name": "string",
  "title": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "summary": "string",
  "skills": ["string"],
  "experience": [{ "id": "unique_string", "title": "string", "company": "string", "duration": "string", "description": "string" }],
  "education": [{ "id": "unique_string", "degree": "string", "institution": "string", "duration": "string" }],
  "projects": [{ "id": "unique_string", "title": "string", "duration": "string", "description": "string" }]
}

Rules:
- Preserve facts exactly; do not invent missing information.
- Use empty strings/arrays when information is absent.
- Generate unique IDs for structured items.
- Return JSON only.

RAW RESUME:
${rawText}
`

  const content = await requestAI({
    model: 'llama-3.3-70b-versatile',
    temperature: 0.1,
    json: true,
    messages: [
      { role: 'system', content: 'You are a resume parsing assistant. Return only valid JSON.' },
      { role: 'user', content: prompt },
    ],
  })

  return parseJsonResponse(content)
}
