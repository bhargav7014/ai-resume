import React from 'react'

const ElegantTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-9 w-[210mm] min-h-[297mm] shadow-2xl text-stone-800">
      <div className="text-center pb-5 mb-6 border-b border-indigo-200">
        <h1 className="font-serif text-3xl font-bold text-stone-900 tracking-wide">{resume.name || 'Your Name'}</h1>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-700 mt-1">
          {resume.title || 'Professional Title'}
        </p>
        {contact.length > 0 && (
          <div className="mt-2.5 text-[10.5px] text-stone-500">{contact.join('  •  ')}</div>
        )}
      </div>

      <div className="space-y-5">
        {resume.summary && (
          <section>
            <h2 className="font-serif text-sm font-bold text-indigo-900 mb-1.5">Profile</h2>
            <p className="text-[11px] leading-relaxed text-stone-600 whitespace-pre-line">{resume.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h2 className="font-serif text-sm font-bold text-indigo-900 border-b border-stone-200 pb-1 mb-3">
              Experience
            </h2>
            <div className="space-y-3.5">
              {experience.map((exp, i) => (
                <div key={exp.id || i} className="experience-item">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-stone-900">{exp.title}</h3>
                    <span className="text-[10px] text-indigo-700 font-medium">{exp.duration}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 italic mb-1">{exp.company}</div>
                  <p className="text-[10.5px] leading-relaxed text-stone-600 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="font-serif text-sm font-bold text-indigo-900 border-b border-stone-200 pb-1 mb-3">
              Selected Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj, i) => (
                <div key={proj.id || i} className="project-item">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-stone-900">{proj.title}</h3>
                    <span className="text-[10px] text-indigo-700 font-medium">{proj.duration}</span>
                  </div>
                  <p className="text-[10.5px] leading-relaxed text-stone-600 whitespace-pre-line mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6 pt-1">
          {education.length > 0 && (
            <section>
              <h2 className="font-serif text-sm font-bold text-indigo-900 border-b border-stone-200 pb-1 mb-2">
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu, i) => (
                  <div key={edu.id || i} className="education-item">
                    <div className="text-xs font-bold text-stone-900">{edu.degree}</div>
                    <div className="text-[10.5px] text-stone-600">{edu.institution}</div>
                    <div className="text-[10px] text-stone-400">{edu.duration}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h2 className="font-serif text-sm font-bold text-indigo-900 border-b border-stone-200 pb-1 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span key={i} className="bg-indigo-50 text-indigo-800 px-2 py-0.5 text-[10px] font-medium rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default ElegantTemplate
