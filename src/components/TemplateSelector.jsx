import React from 'react'

const TEMPLATES = [
  { id: 'modern', label: 'Modern' },
  { id: 'classic', label: 'Classic' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'executive', label: 'Executive' },
  { id: 'harvard', label: 'Harvard ATS' },
  { id: 'tech', label: 'Tech Focused' },
  { id: 'creative', label: 'Creative Sidebar' },
  { id: 'compact', label: 'Compact 1-Page' },
  { id: 'elegant', label: 'Elegant Serif' },
  { id: 'bold', label: 'Bold Accent' },
]

const TemplateSelector = ({ selectedTemplate, onChange }) => (
  <select
    aria-label="Resume Template"
    value={selectedTemplate}
    onChange={(e) => onChange(e.target.value)}
    className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-100 outline-none transition hover:border-emerald-500/50 focus:border-emerald-500 cursor-pointer"
  >
    {TEMPLATES.map((tpl) => (
      <option key={tpl.id} value={tpl.id}>
        Template: {tpl.label}
      </option>
    ))}
  </select>
)

export default TemplateSelector
