import React from 'react'

const CompactTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-6 w-[210mm] min-h-[297mm] shadow-2xl text-zinc-900 text-[10px] leading-snug">
      <div className="flex items-baseline justify-between border-b border-zinc-300 pb-2.5 mb-3.5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{resume.name || 'Your Name'}</h1>
          <div className="text-xs font-semibold text-zinc-600">{resume.title || 'Professional Title'}</div>
        </div>
        {contact.length > 0 && (
          <div className="text-[9.5px] text-zinc-500 text-right">{contact.join(' | ')}</div>
        )}
      </div>

      {resume.summary && (
        <section className="mb-3.5">
          <p className="text-[10px] text-zinc-700 whitespace-pre-line">{resume.summary}</p>
        </section>
      )}

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-3.5">
          {experience.length > 0 && (
            <section>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-0.5 mb-2">
                Experience
              </h2>
              <div className="space-y-2.5">
                {experience.map((exp, i) => (
                  <div key={exp.id || i} className="experience-item">
                    <div className="flex justify-between font-bold text-[10.5px]">
                      <span>{exp.title} — <span className="font-semibold text-zinc-600">{exp.company}</span></span>
                      <span className="text-[9.5px] font-normal text-zinc-500">{exp.duration}</span>
                    </div>
                    <p className="text-[9.8px] text-zinc-700 whitespace-pre-line mt-0.5">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-0.5 mb-2">
                Projects
              </h2>
              <div className="space-y-2.5">
                {projects.map((proj, i) => (
                  <div key={proj.id || i} className="project-item">
                    <div className="flex justify-between font-bold text-[10.5px]">
                      <span>{proj.title}</span>
                      <span className="text-[9.5px] font-normal text-zinc-500">{proj.duration}</span>
                    </div>
                    <p className="text-[9.8px] text-zinc-700 whitespace-pre-line mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-3.5">
          {skills.length > 0 && (
            <section>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-0.5 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill, i) => (
                  <span key={i} className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 text-[9px] rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-0.5 mb-2">
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu, i) => (
                  <div key={edu.id || i} className="education-item">
                    <div className="font-bold text-[10px]">{edu.degree}</div>
                    <div className="text-[9.5px] text-zinc-600">{edu.institution}</div>
                    <div className="text-[9px] text-zinc-500">{edu.duration}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompactTemplate
