import React from 'react'
import { inputClass } from './formStyles'

const EducationSkillsSection = ({
  education,
  skills,
  handleNestedChange,
  handleSkillChange,
  addSectionItem,
  removeSectionItem,
}) => (
  <>
    <section className="space-y-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
        <h2 className="text-base font-bold text-white">Education</h2>
        <button type="button" onClick={() => addSectionItem('education')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
          + Add Education
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {(education || []).map((edu, index) => (
          <div key={edu.id || index} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500">Education {index + 1}</span>
              <button type="button" onClick={() => removeSectionItem('education', index)} className="text-xs text-zinc-500 hover:text-red-400">
                Remove
              </button>
            </div>
            <input type="text" name="degree" placeholder="Degree" value={edu.degree || ''} onChange={(e) => handleNestedChange('education', index, e)} className={inputClass} />
            <input type="text" name="institution" placeholder="Institution" value={edu.institution || ''} onChange={(e) => handleNestedChange('education', index, e)} className={inputClass} />
            <input type="text" name="duration" placeholder="Year / Duration" value={edu.duration || ''} onChange={(e) => handleNestedChange('education', index, e)} className={inputClass} />
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
        <h2 className="text-base font-bold text-white">Skills</h2>
        <button type="button" onClick={() => addSectionItem('skills')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
          + Add Skill
        </button>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {(skills || []).map((skill, index) => (
          <div key={index} className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5">
            <input
              type="text"
              value={skill}
              onChange={(e) => handleSkillChange(index, e)}
              className="w-28 bg-transparent text-sm text-zinc-100 outline-none focus:w-40 transition-all"
              placeholder="Skill"
            />
            <button type="button" onClick={() => removeSectionItem('skills', index)} className="text-xs text-zinc-500 hover:text-red-400" aria-label="Remove skill">
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  </>
)

export default EducationSkillsSection
