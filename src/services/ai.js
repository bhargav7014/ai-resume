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

const STOP_WORDS = new Set([
  'with', 'that', 'this', 'from', 'have', 'will', 'your', 'about', 'into', 'more', 'than',
  'they', 'them', 'were', 'been', 'being', 'also', 'such', 'only', 'over', 'some', 'when',
  'where', 'which', 'while', 'work', 'working', 'experience', 'team', 'role', 'ability',
  'strong', 'skills', 'years', 'year', 'using', 'used', 'including', 'across', 'must', 'should',
])

const extractKeywords = (text) => {
  const tokens = String(text || '').toLowerCase().match(/[a-z0-9][a-z0-9+#.-]{1,}/g) || []
  return [...new Set(tokens.filter((t) => t.length >= 3 && !STOP_WORDS.has(t)))]
}

const computeResumeSignals = (resumeData, jobDescription = '') => {
  const skills = (resumeData.skills || []).filter(Boolean)
  const experience = resumeData.experience || []
  const education = resumeData.education || []
  const projects = resumeData.projects || []

  let completeness = 0
  if (resumeData.name?.trim()) completeness += 2
  if (resumeData.title?.trim()) completeness += 2
  if (resumeData.email?.trim() || resumeData.phone?.trim() || resumeData.location?.trim()) completeness += 2
  if ((resumeData.summary || '').trim().length >= 40) completeness += 3
  if (experience.some((e) => e.title?.trim() && e.description?.trim())) completeness += 5
  if (skills.length >= 3) completeness += 3
  if (education.length > 0) completeness += 2
  if (projects.length > 0) completeness += 1

  const resumeText = [
    resumeData.title,
    resumeData.summary,
    skills.join(' '),
    ...experience.map((e) => `${e.title || ''} ${e.company || ''} ${e.description || ''}`),
    ...projects.map((p) => `${p.title || ''} ${p.description || ''}`),
    ...education.map((ed) => `${ed.degree || ''} ${ed.institution || ''}`),
  ]
    .join(' ')
    .toLowerCase()

  const jdKeywords = extractKeywords(jobDescription).slice(0, 30)
  const matchedKeywords = jdKeywords.filter((kw) => resumeText.includes(kw))
  const missingKeywords = jdKeywords.filter((kw) => !resumeText.includes(kw))
  const keywordMatchRatio = jdKeywords.length > 0 ? matchedKeywords.length / jdKeywords.length : null

  return {
    completeness, // 0..20
    matchedKeywords: matchedKeywords.slice(0, 12),
    missingKeywords: missingKeywords.slice(0, 10),
    keywordMatchRatio,
  }
}

export const analyzeResumeWithAI = async (resumeData, jobDescription = '') => {
  const signals = computeResumeSignals(resumeData, jobDescription)

  const prompt = `
You are an elite technical recruiter and ATS optimization expert.
Evaluate the resume below using this exact 100-point rubric:
1. "keywordScore" (0-35): ${
    jobDescription
      ? `Alignment with the target job description (${Math.round((signals.keywordMatchRatio || 0) * 100)}% literal keyword overlap; matched: ${signals.matchedKeywords.join(', ') || 'none'}).`
      : 'Presence of clear, relevant technical and domain keywords for the stated role.'
  }
2. "impactScore" (0-25): Strong action verbs, concrete ownership, and measurable outcomes/metrics.
3. "clarityScore" (0-20): Concise phrasing, scannable structure, and ATS readability.
4. "completenessScore" (0-20): Deterministic baseline is ${signals.completeness}/20 based on filled sections.

Scoring bands:
- 0-39: Sparse or missing core sections.
- 40-59: Basic draft lacking impact or key details.
- 60-74: Solid resume but missing measurable metrics or target keywords.
- 75-89: Strong, well-structured resume with clear impact and solid alignment.
- 90-100: Exceptional, tightly tailored, high-impact resume.

${jobDescription ? `TARGET JOB DESCRIPTION:\n${jobDescription}\n` : 'No target job description provided; evaluate against standard industry expectations for the stated title.'}

Return exactly this JSON shape:
{
  "keywordScore": number,
  "impactScore": number,
  "clarityScore": number,
  "feedback": ["tip 1", "tip 2", "tip 3", "tip 4", "tip 5"]
}

Rules:
- Score each category honestly across the full range (do not default to ~68).
- Give exactly 5 specific, actionable tips referencing actual sections/content.
- Do not invent experience, metrics, skills, employers, or qualifications.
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
  const keywordScore = Math.max(0, Math.min(35, Number(result.keywordScore) || 0))
  const impactScore = Math.max(0, Math.min(25, Number(result.impactScore) || 0))
  const clarityScore = Math.max(0, Math.min(20, Number(result.clarityScore) || 0))
  const completenessScore = signals.completeness
  const totalScore = Math.max(0, Math.min(100, Math.round(keywordScore + impactScore + clarityScore + completenessScore)))

  return {
    score: totalScore,
    breakdown: {
      keywords: Math.round(keywordScore),
      impact: Math.round(impactScore),
      clarity: Math.round(clarityScore),
      completeness: completenessScore,
    },
    missingKeywords: signals.missingKeywords,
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
