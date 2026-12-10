import React from 'react'

const MinimalTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []

  return (
    <div id="resume-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] shadow-2xl text-zinc-900 leading-snug">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight mb-1">{resume.name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500 font-medium">
          <span className="text-zinc-900 font-bold">{resume.title || 'Professional Title'}</span>
          {resume.email && <span>{resume.email}</span>}
          {resume.phone && <span>{resume.phone}</span>}
          {resume.location && <span>{resume.location}</span>}
        </div>
      </div>

      {resume.summary && (
        <section className="mb-6">
          <p className="text-[11px] leading-relaxed text-zinc-600 border-l-2 border-zinc-200 pl-4 whitespace-pre-line">
            {resume.summary}
          </p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="experience-item">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[13px] font-bold">{exp.title}</h3>
                  <span className="text-[10px] text-zinc-400 font-semibold">{exp.duration}</span>
                </div>
                <div className="text-[11px] text-zinc-500 mb-1 font-semibold">{exp.company}</div>
                <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Projects</h2>
          <div className="space-y-4">
            {projects.map((proj, i) => (
              <div key={proj.id || i} className="project-item">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[13px] font-bold">{proj.title}</h3>
                  <span className="text-[10px] text-zinc-400 font-semibold">{proj.duration}</span>
                </div>
                <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Skills</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {skills.map((skill, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-zinc-400" />
                <span className="text-[10.5px] font-semibold text-zinc-700">{skill}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h2 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Education</h2>
          <div className="space-y-3">
            {education.map((edu, i) => (
              <div key={edu.id || i} className="flex justify-between items-baseline education-item">
                <div>
                  <div className="text-[11px] font-bold">{edu.degree}</div>
                  <div className="text-[10px] text-zinc-500 font-semibold">{edu.institution}</div>
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold">{edu.duration}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default MinimalTemplate
