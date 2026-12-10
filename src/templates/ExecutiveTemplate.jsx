import React from 'react'

const ExecutiveTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white w-[210mm] min-h-[297mm] shadow-2xl text-slate-800">
      <div className="bg-slate-900 text-white px-8 py-7">
        <h1 className="text-3xl font-bold tracking-tight">{resume.name || 'Your Name'}</h1>
        <p className="text-sm font-medium text-slate-300 uppercase tracking-widest mt-1">
          {resume.title || 'Professional Title'}
        </p>
        {contact.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-slate-300">
            {contact.map((item, i) => <span key={i}>{item}</span>)}
          </div>
        )}
      </div>

      <div className="p-8 space-y-6">
        {resume.summary && (
          <section>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-2">
              Executive Summary
            </h3>
            <p className="text-[11px] leading-relaxed text-slate-700 whitespace-pre-line">{resume.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-3">
              Leadership &amp; Experience
            </h3>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <div key={exp.id || i} className="experience-item">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-sm font-bold text-slate-900">{exp.title}</h4>
                    <span className="text-[10.5px] font-semibold text-slate-500">{exp.duration}</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 mb-1">{exp.company}</div>
                  <p className="text-[10.5px] leading-relaxed text-slate-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-3">
              Key Initiatives &amp; Projects
            </h3>
            <div className="space-y-3">
              {projects.map((proj, i) => (
                <div key={proj.id || i} className="project-item">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-sm font-bold text-slate-900">{proj.title}</h4>
                    <span className="text-[10.5px] font-semibold text-slate-500">{proj.duration}</span>
                  </div>
                  <p className="text-[10.5px] leading-relaxed text-slate-700 whitespace-pre-line mt-0.5">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8 pt-2">
          {education.length > 0 && (
            <section>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-2">
                Education
              </h3>
              <div className="space-y-2.5">
                {education.map((edu, i) => (
                  <div key={edu.id || i} className="education-item">
                    <div className="text-xs font-bold text-slate-900">{edu.degree}</div>
                    <div className="text-[10.5px] text-slate-600">{edu.institution}</div>
                    <div className="text-[10px] text-slate-500">{edu.duration}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-2">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span key={i} className="border border-slate-300 text-slate-800 px-2 py-0.5 text-[10px] font-medium rounded">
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

export default ExecutiveTemplate
