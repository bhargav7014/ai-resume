import React from 'react'

const TEMPLATES = [
  { id: 'modern', label: 'Modern' },
  { id: 'classic', label: 'Classic' },
  { id: 'minimal', label: 'Minimal' },
]

const TemplateSelector = ({ selectedTemplate, onChange }) => (
  <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950 p-1">
    {TEMPLATES.map((tpl) => {
      const active = selectedTemplate === tpl.id
      return (
        <button
          key={tpl.id}
          type="button"
          onClick={() => onChange(tpl.id)}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            active
              ? 'bg-emerald-500 text-zinc-950'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {tpl.label}
        </button>
      )
    })}
  </div>
)

export default TemplateSelector
