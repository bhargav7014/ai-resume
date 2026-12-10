import React from 'react'
import { Download, FileText, RotateCcw, Target, Upload } from 'lucide-react'
import TemplateSelector from './TemplateSelector'
import AIImproveButton from './AIImproveButton'

const inputClass =
  'w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30'

const labelClass = 'block text-xs font-semibold text-zinc-400 mb-1.5'

const ResumeForm = ({
  resume,
  handleInputChange,
  handleNestedChange,
  addSectionItem,
  removeSectionItem,
  handleSkillChange,
  handleAIEnhance,
  isAILoading,
  downloadPDF,
  downloadWord,
  handleAnalyze,
  isAnalyzerLoading,
  selectedTemplate,
  setSelectedTemplate,
  onImportClick,
  onResetWorkspace,
  jobDescription,
  setJobDescription,
  aiError,
  onClearAiError,
}) => {
  return (
    <div className="w-full space-y-8 p-6 lg:p-8">
      {aiError && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          <span>{aiError}</span>
          <button type="button" onClick={onClearAiError} className="font-bold text-red-200 hover:text-white" aria-label="Dismiss error">
            ×
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <TemplateSelector selectedTemplate={selectedTemplate} onChange={setSelectedTemplate} />

          <button
            type="button"
            onClick={onImportClick}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-emerald-500/50 hover:text-white"
          >
            <Upload size={14} className="text-emerald-400" />
            Import
          </button>

          <button
            type="button"
            onClick={onResetWorkspace}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-400 transition hover:border-red-500/40 hover:text-red-400"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={isAnalyzerLoading}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAnalyzerLoading ? (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-950/30 border-t-zinc-950" />
          ) : (
            <Target size={14} />
          )}
          <span>{isAnalyzerLoading ? 'Analyzing...' : jobDescription ? 'Match Job Description' : 'Analyze Score'}</span>
        </button>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
        {/* Tailor to Job Description */}
        <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="jobDescription" className="text-xs font-semibold text-emerald-400">
              Tailor to job description (optional)
            </label>
            <span className="text-[11px] text-zinc-500">Used by AI Improve &amp; Score</span>
          </div>
          <textarea
            id="jobDescription"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className={`${inputClass} h-24 resize-y`}
            placeholder="Paste a target job description here to tailor AI improvements and ATS scoring..."
          />
        </section>

        {/* Personal Info */}
        <section className="space-y-4">
          <h2 className="text-base font-bold text-white border-b border-zinc-800 pb-2">Personal Info</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className={labelClass}>Full Name</label>
              <input id="name" name="name" type="text" value={resume.name || ''} onChange={handleInputChange} className={inputClass} placeholder="Jane Doe" />
            </div>
            <div>
              <label htmlFor="title" className={labelClass}>Professional Title</label>
              <input id="title" name="title" type="text" value={resume.title || ''} onChange={handleInputChange} className={inputClass} placeholder="Full Stack Developer" />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input id="email" name="email" type="email" value={resume.email || ''} onChange={handleInputChange} className={inputClass} placeholder="jane@example.com" />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>Phone</label>
              <input id="phone" name="phone" type="text" value={resume.phone || ''} onChange={handleInputChange} className={inputClass} placeholder="+1 555 123 4567" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="location" className={labelClass}>Location</label>
              <input id="location" name="location" type="text" value={resume.location || ''} onChange={handleInputChange} className={inputClass} placeholder="Bangalore, India" />
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="summary" className="text-base font-bold text-white">Professional Summary</label>
            <AIImproveButton
              onClick={() => handleAIEnhance('summary', null, 'summary', resume.summary)}
              isLoading={isAILoading === 'summary'}
              disabled={!resume.summary?.trim()}
              label={jobDescription ? 'Improve & Tailor' : 'Improve with AI'}
              loadingLabel="Improving..."
            />
          </div>
          <textarea
            id="summary"
            name="summary"
            value={resume.summary || ''}
            onChange={handleInputChange}
            className={`${inputClass} h-28 resize-y`}
            placeholder="Briefly summarize your experience, strengths, and focus..."
          />
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-base font-bold text-white">Experience</h2>
            <button type="button" onClick={() => addSectionItem('experience')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
              + Add Experience
            </button>
          </div>
          <div className="space-y-4">
            {(resume.experience || []).map((exp, index) => (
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
                  <textarea name="description" value={exp.description || ''} onChange={(e) => handleNestedChange('experience', index, e)} className={`${inputClass} h-24 resize-y`} placeholder="Describe your work and measurable impact..." />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-base font-bold text-white">Projects</h2>
            <button type="button" onClick={() => addSectionItem('projects')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
              + Add Project
            </button>
          </div>
          <div className="space-y-4">
            {(resume.projects || []).map((proj, index) => (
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
                  <textarea name="description" value={proj.description || ''} onChange={(e) => handleNestedChange('projects', index, e)} className={`${inputClass} h-24 resize-y`} placeholder="Describe what you built and its impact..." />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-base font-bold text-white">Education</h2>
            <button type="button" onClick={() => addSectionItem('education')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
              + Add Education
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(resume.education || []).map((edu, index) => (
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

        {/* Skills */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-base font-bold text-white">Skills</h2>
            <button type="button" onClick={() => addSectionItem('skills')} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
              + Add Skill
            </button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {(resume.skills || []).map((skill, index) => (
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

        {/* Export Actions */}
        <div className="flex flex-col sm:flex-row gap-3 border-t border-zinc-800 pt-6">
          <button
            type="button"
            onClick={downloadPDF}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            <Download size={16} />
            Download PDF
          </button>
          <button
            type="button"
            onClick={downloadWord}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-bold text-zinc-100 transition hover:bg-zinc-800"
          >
            <FileText size={16} />
            Export DOCX
          </button>
        </div>
      </form>
    </div>
  )
}

export default ResumeForm
