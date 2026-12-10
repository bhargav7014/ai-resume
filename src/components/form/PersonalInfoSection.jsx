import React from 'react'
import AIImproveButton from '../AIImproveButton'
import { inputClass, labelClass } from './formStyles'

const PersonalInfoSection = ({ resume, handleInputChange, handleAIEnhance, isAILoading, jobDescription }) => (
  <>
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
  </>
)

export default PersonalInfoSection
