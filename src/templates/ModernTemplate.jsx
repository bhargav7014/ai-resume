import React from 'react'

const ModernTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] shadow-2xl text-zinc-800">
      <div className="border-b-4 border-emerald-600 pb-4 mb-6">
        <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tight">
          {resume.name || 'Your Name'}
        </h1>
        <h2 className="text-base font-bold text-emerald-700 uppercase tracking-widest mt-0.5">
          {resume.title || 'Professional Title'}
        </h2>
        {contact.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-500 font-medium">
            {contact.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-6">
          {resume.summary && (
            <section>
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-2 border-b border-zinc-200 pb-1">
                Professional Summary
              </h3>
              <p className="leading-relaxed text-zinc-600 text-[11px] whitespace-pre-line">{resume.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-3 border-b border-zinc-200 pb-1">
                Experience
              </h3>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <div key={exp.id || i} className="experience-item">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-sm font-bold text-zinc-900">{exp.title}</h4>
                      <span className="text-[10px] text-zinc-500 font-semibold">{exp.duration}</span>
                    </div>
                    <div className="text-[11px] text-emerald-700 font-semibold mb-1">{exp.company}</div>
                    <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-3 border-b border-zinc-200 pb-1">
                Projects
              </h3>
              <div className="space-y-4">
                {projects.map((proj, i) => (
                  <div key={proj.id || i} className="project-item">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-sm font-bold text-zinc-900">{proj.title}</h4>
                      <span className="text-[10px] text-zinc-500 font-semibold">{proj.duration}</span>
                    </div>
                    <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-1 space-y-6">
          {skills.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-2 border-b border-zinc-200 pb-1">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span key={i} className="bg-zinc-100 text-zinc-700 px-2 py-0.5 text-[10px] font-semibold rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-widest mb-2 border-b border-zinc-200 pb-1">
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu, i) => (
                  <div key={edu.id || i} className="education-item">
                    <h4 className="text-xs font-bold text-zinc-900">{edu.degree}</h4>
                    <div className="text-[10.5px] text-zinc-600">{edu.institution}</div>
                    <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">{edu.duration}</div>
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

export default ModernTemplate
