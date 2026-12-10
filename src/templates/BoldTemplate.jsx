import React from 'react'

const BoldTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white w-[210mm] min-h-[297mm] shadow-2xl text-zinc-900 flex">
      <div className="w-2.5 bg-blue-600 flex-shrink-0" />
      <div className="flex-1 p-8 space-y-6">
        <div className="border-b-2 border-zinc-900 pb-4">
          <h1 className="text-4xl font-black tracking-tight text-zinc-900">{resume.name || 'Your Name'}</h1>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">
              {resume.title || 'Professional Title'}
            </span>
            {contact.length > 0 && (
              <span className="text-[10.5px] text-zinc-500 font-medium">{contact.join(' • ')}</span>
            )}
          </div>
        </div>

        {resume.summary && (
          <section>
            <h2 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-1.5">About</h2>
            <p className="text-[11px] leading-relaxed text-zinc-700 whitespace-pre-line">{resume.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h2 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <div key={exp.id || i} className="experience-item">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-extrabold text-zinc-900">{exp.title}</h3>
                    <span className="text-[10px] font-bold text-blue-600">{exp.duration}</span>
                  </div>
                  <div className="text-[11px] font-bold text-zinc-500 mb-1">{exp.company}</div>
                  <p className="text-[10.5px] leading-relaxed text-zinc-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-3">Projects</h2>
            <div className="space-y-3">
              {projects.map((proj, i) => (
                <div key={proj.id || i} className="project-item">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-extrabold text-zinc-900">{proj.title}</h3>
                    <span className="text-[10px] font-bold text-blue-600">{proj.duration}</span>
                  </div>
                  <p className="text-[10.5px] leading-relaxed text-zinc-700 whitespace-pre-line mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6 pt-2 border-t border-zinc-200">
          {skills.length > 0 && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span key={i} className="bg-zinc-900 text-white px-2 py-0.5 text-[10px] font-semibold rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Education</h2>
              <div className="space-y-2">
                {education.map((edu, i) => (
                  <div key={edu.id || i} className="education-item">
                    <div className="text-xs font-bold text-zinc-900">{edu.degree}</div>
                    <div className="text-[10.5px] text-zinc-600">{edu.institution}</div>
                    <div className="text-[10px] text-blue-600 font-semibold">{edu.duration}</div>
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

export default BoldTemplate
