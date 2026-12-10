import React from 'react'

const TechTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] shadow-2xl text-zinc-900">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-zinc-900 pb-4 mb-5 gap-2">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900">{resume.name || 'Your Name'}</h1>
          <p className="text-sm font-mono font-bold text-blue-600 mt-0.5">{resume.title || 'Software Engineer'}</p>
        </div>
        {contact.length > 0 && (
          <div className="text-[10.5px] font-mono text-zinc-600 sm:text-right space-y-0.5">
            {contact.map((item, i) => <div key={i}>{item}</div>)}
          </div>
        )}
      </div>

      {skills.length > 0 && (
        <section className="mb-5 rounded-lg bg-zinc-50 border border-zinc-200 p-3">
          <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-2">
            // Tech Stack
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, i) => (
              <span key={i} className="bg-white border border-zinc-300 text-zinc-800 px-2 py-0.5 text-[10px] font-mono font-semibold rounded">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {resume.summary && (
        <section className="mb-5">
          <h2 className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 mb-1.5">Summary</h2>
          <p className="text-[11px] leading-relaxed text-zinc-700 whitespace-pre-line">{resume.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 mb-2.5">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="experience-item border-l-2 border-blue-200 pl-3.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-zinc-900">
                    {exp.title} <span className="font-normal text-zinc-500">@ {exp.company}</span>
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-500">{exp.duration}</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-zinc-700 whitespace-pre-line mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 mb-2.5">Projects</h2>
          <div className="space-y-3">
            {projects.map((proj, i) => (
              <div key={proj.id || i} className="project-item border-l-2 border-zinc-200 pl-3.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-zinc-900">{proj.title}</h3>
                  <span className="text-[10px] font-mono text-zinc-500">{proj.duration}</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-zinc-700 whitespace-pre-line mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h2 className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 mb-2">Education</h2>
          <div className="space-y-2">
            {education.map((edu, i) => (
              <div key={edu.id || i} className="flex justify-between items-baseline education-item">
                <div>
                  <span className="text-xs font-bold text-zinc-900">{edu.degree}</span>
                  {edu.institution && <span className="text-[10.5px] text-zinc-600"> — {edu.institution}</span>}
                </div>
                <span className="text-[10px] font-mono text-zinc-500">{edu.duration}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default TechTemplate
