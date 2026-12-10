import React from 'react'
import AIImproveButton from '../AIImproveButton'
import { inputClass } from './formStyles'

const ProjectsSection = ({
  projects,
  handleNestedChange,
  addSectionItem,
  removeSectionItem,
  handleAIEnhance,
  isAILoading,
  jobDescription,
}) => (
  <section className="space-y-4">
    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
      <h2 className="text-base font-bold text-white">Projects</h2>
      <button type="button" onClick={() => addSectionItem('projects')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
        + Add Project
      </button>
    </div>
    <div className="space-y-4">
      {(projects || []).map((proj, index) => (
        <div key={proj.id || index} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-500">Project {index + 1}</span>
            <button type="button" onClick={() => removeSectionItem('projects', index)} className="text-xs text-zinc-500 hover:text-red-400">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="text" name="title" placeholder="Project Title" value={proj.title || ''} onChange={(e) => handleNestedChange('projects', index, e)} className={inputClass} />
            <input type="text" name="duration" placeholder="Date / Tech Stack" value={proj.duration || ''} onChange={(e) => handleNestedChange('projects', index, e)} className={inputClass} />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Description</span>
              <AIImproveButton
                onClick={() => handleAIEnhance('projects', index, 'description', proj.description)}
                isLoading={isAILoading === `projects-${index}-description`}
                disabled={!proj.description?.trim()}
                label={jobDescription ? 'Improve & Tailor' : 'Improve with AI'}
              />
            </div>
            <textarea
              name="description"
              value={proj.description || ''}
              onChange={(e) => handleNestedChange('projects', index, e)}
              className={`${inputClass} h-24 resize-y`}
              placeholder="Describe what you built and its impact..."
            />
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default ProjectsSection
