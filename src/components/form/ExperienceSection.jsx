import React from 'react'
import AIImproveButton from '../AIImproveButton'
import { inputClass } from './formStyles'

const ExperienceSection = ({
  experience,
  handleNestedChange,
  addSectionItem,
  removeSectionItem,
  handleAIEnhance,
  isAILoading,
  jobDescription,
}) => (
  <section className="space-y-4">
    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
      <h2 className="text-base font-bold text-white">Experience</h2>
      <button type="button" onClick={() => addSectionItem('experience')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
        + Add Experience
      </button>
    </div>
    <div className="space-y-4">
      {(experience || []).map((exp, index) => (
        <div key={exp.id || index} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-500">Position {index + 1}</span>
            <button type="button" onClick={() => removeSectionItem('experience', index)} className="text-xs text-zinc-500 hover:text-red-400">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="text" name="title" placeholder="Job Title" value={exp.title || ''} onChange={(e) => handleNestedChange('experience', index, e)} className={inputClass} />
            <input type="text" name="company" placeholder="Company" value={exp.company || ''} onChange={(e) => handleNestedChange('experience', index, e)} className={inputClass} />
          </div>
          <input type="text" name="duration" placeholder="Duration (e.g. Oct 2024 - Present)" value={exp.duration || ''} onChange={(e) => handleNestedChange('experience', index, e)} className={inputClass} />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Achievements &amp; Responsibilities</span>
              <AIImproveButton
                onClick={() => handleAIEnhance('experience', index, 'description', exp.description)}
                isLoading={isAILoading === `experience-${index}-description`}
                disabled={!exp.description?.trim()}
                label={jobDescription ? 'Improve & Tailor' : 'Improve with AI'}
              />
            </div>
            <textarea
              name="description"
              value={exp.description || ''}
              onChange={(e) => handleNestedChange('experience', index, e)}
              className={`${inputClass} h-24 resize-y`}
              placeholder="Describe your work and measurable impact..."
            />
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default ExperienceSection
