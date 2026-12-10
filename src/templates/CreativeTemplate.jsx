import React from 'react'

const CreativeTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)
  const nameParts = (resume.name || 'Your Name').trim().split(/\s+/)
  const firstName = nameParts[0] || ''
  const restName = nameParts.slice(1).join(' ')

  return (
    <div id="resume-preview" className="bg-white w-[210mm] min-h-[297mm] shadow-2xl flex overflow-hidden">
      <div className="w-1/3 bg-zinc-900 text-white p-7 flex flex-col gap-7">
        <div>
          <h1 className="text-2xl font-black leading-tight">{firstName}</h1>
          {restName && <h1 className="text-2xl font-light leading-tight text-zinc-300">{restName}</h1>}
          <div className="h-1 w-10 bg-emerald-500 mt-3" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400 mt-3">
            {resume.title || 'Professional Title'}
          </p>
        </div>

        {contact.length > 0 && (
          <section className="space-y-1 text-[10px] text-zinc-300">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1.5">Contact</h3>
            {contact.map((item, i) => <div key={i} className="break-words">{item}</div>)}
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2.5">Skills</h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, i) => (
                <span key={i} className="border border-zinc-700 text-zinc-200 px-2 py-0.5 text-[9.5px] font-medium rounded">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2.5">Education</h3>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <div key={edu.id || i} className="education-item">
                  <div className="font-bold text-[10.5px]">{edu.degree}</div>
                  <div className="text-[9.5px] text-zinc-400">{edu.institution}</div>
                  <div className="text-[9.5px] text-emerald-400 mt-0.5 font-semibold">{edu.duration}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="w-2/3 p-8 bg-zinc-50 text-zinc-800 space-y-6">
        {resume.summary && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Profile</h3>
            <p className="text-[11px] text-zinc-600 leading-relaxed whitespace-pre-line">{resume.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-3">Experience</h3>
            <div className="space-y-4 border-l-2 border-emerald-500/40 pl-4">
              {experience.map((exp, i) => (
                <div key={exp.id || i} className="experience-item">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-zinc-900">{exp.title}</h4>
                    <span className="text-[10px] text-emerald-700 font-bold">{exp.duration}</span>
                  </div>
                  <div className="text-[10.5px] text-zinc-500 font-semibold mb-1">{exp.company}</div>
                  <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-3">Projects</h3>
            <div className="space-y-4 border-l-2 border-zinc-300 pl-4">
              {projects.map((proj, i) => (
                <div key={proj.id || i} className="project-item">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-zinc-900">{proj.title}</h4>
                    <span className="text-[10px] text-emerald-700 font-bold">{proj.duration}</span>
                  </div>
                  <p className="text-[10.5px] text-zinc-600 leading-relaxed whitespace-pre-line mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default CreativeTemplate
