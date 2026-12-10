import React from 'react'
import { Download, FileText, RotateCcw, Target, Upload } from 'lucide-react'
import TemplateSelector from './TemplateSelector'
import PersonalInfoSection from './form/PersonalInfoSection'
import ExperienceSection from './form/ExperienceSection'
import ProjectsSection from './form/ProjectsSection'
import EducationSkillsSection from './form/EducationSkillsSection'
import { inputClass } from './form/formStyles'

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

        <PersonalInfoSection
          resume={resume}
          handleInputChange={handleInputChange}
          handleAIEnhance={handleAIEnhance}
          isAILoading={isAILoading}
          jobDescription={jobDescription}
        />

        <ExperienceSection
          experience={resume.experience}
          handleNestedChange={handleNestedChange}
          addSectionItem={addSectionItem}
          removeSectionItem={removeSectionItem}
          handleAIEnhance={handleAIEnhance}
          isAILoading={isAILoading}
          jobDescription={jobDescription}
        />

        <ProjectsSection
          projects={resume.projects}
          handleNestedChange={handleNestedChange}
          addSectionItem={addSectionItem}
          removeSectionItem={removeSectionItem}
          handleAIEnhance={handleAIEnhance}
          isAILoading={isAILoading}
          jobDescription={jobDescription}
        />

        <EducationSkillsSection
          education={resume.education}
          skills={resume.skills}
          handleNestedChange={handleNestedChange}
          handleSkillChange={handleSkillChange}
          addSectionItem={addSectionItem}
          removeSectionItem={removeSectionItem}
        />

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
