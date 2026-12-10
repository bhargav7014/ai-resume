import React from 'react'

const HarvardTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] shadow-2xl text-black font-serif leading-tight">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold uppercase tracking-tight mb-0.5">{resume.name || 'Your Name'}</h1>
        <div className="text-[10.5px]">
          <span>{resume.title || 'Professional Title'}</span>
          {contact.length > 0 && <span> • {contact.join(' • ')}</span>}
        </div>
      </div>

      {resume.summary && (
        <section className="mb-4">
          <h2 className="text-[11px] font-bold uppercase border-b border-black mb-1">Professional Summary</h2>
          <p className="text-[10px] leading-normal whitespace-pre-line">{resume.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[11px] font-bold uppercase border-b border-black mb-2">Professional Experience</h2>
          <div className="space-y-3">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="experience-item">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[11px]">{exp.company}</span>
                  <span className="text-[10px] font-bold">{exp.duration}</span>
                </div>
                <div className="text-[10px] italic font-bold mb-0.5">{exp.title}</div>
                <p className="text-[10px] leading-snug whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[11px] font-bold uppercase border-b border-black mb-2">Projects</h2>
          <div className="space-y-2.5">
            {projects.map((proj, i) => (
              <div key={proj.id || i} className="project-item">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-bold text-[11px]">{proj.title}</span>
                  <span className="text-[10px] font-bold">{proj.duration}</span>
                </div>
                <p className="text-[10px] leading-snug whitespace-pre-line">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-[11px] font-bold uppercase border-b border-black mb-2">Education</h2>
          <div className="space-y-2">
            {education.map((edu, i) => (
              <div key={edu.id || i} className="education-item">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-[11px]">{edu.institution}</span>
                  <span className="text-[10px] font-bold">{edu.duration}</span>
                </div>
                <div className="text-[10px] italic font-bold">{edu.degree}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-[11px] font-bold uppercase border-b border-black mb-1">Technical Skills</h2>
          <p className="text-[10px]">{skills.join(', ')}</p>
        </section>
      )}
    </div>
  )
}

export default HarvardTemplate
