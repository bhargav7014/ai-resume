import React from 'react'

const ClassicTemplate = ({ resume }) => {
  if (!resume) return null
  const skills = (resume.skills || []).filter(Boolean)
  const experience = resume.experience || []
  const education = resume.education || []
  const projects = resume.projects || []
  const contact = [resume.email, resume.phone, resume.location].filter(Boolean)

  return (
    <div id="resume-preview" className="bg-white p-8 w-[210mm] min-h-[297mm] shadow-2xl text-black font-serif">
      <div className="text-center mb-6 border-b border-black pb-4">
        <h1 className="text-3xl font-bold uppercase tracking-tight mb-1">{resume.name || 'Your Name'}</h1>
        <h2 className="text-base italic text-zinc-700">{resume.title || 'Professional Title'}</h2>
        {contact.length > 0 && (
          <div className="mt-1.5 text-[10.5px] text-zinc-700">
            {contact.join(' • ')}
          </div>
        )}
      </div>

      {resume.summary && (
        <section className="mb-5">
          <h3 className="text-xs font-bold border-b border-black mb-2 uppercase tracking-widest">Summary</h3>
          <p className="text-[11px] leading-relaxed whitespace-pre-line">{resume.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-5">
          <h3 className="text-xs font-bold border-b border-black mb-2 uppercase tracking-widest">Experience</h3>
          <div className="space-y-3">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="experience-item">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-xs">{exp.company}</span>
                  <span className="text-[10px]">{exp.duration}</span>
                </div>
                <div className="font-bold text-[11px] italic mb-1">{exp.title}</div>
                <p className="text-[10.5px] leading-relaxed whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-5">
          <h3 className="text-xs font-bold border-b border-black mb-2 uppercase tracking-widest">Projects</h3>
          <div className="space-y-3">
            {projects.map((proj, i) => (
              <div key={proj.id || i} className="project-item">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-xs">{proj.title}</span>
                  <span className="text-[10px]">{proj.duration}</span>
                </div>
                <p className="text-[10.5px] leading-relaxed whitespace-pre-line mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-5">
          <h3 className="text-xs font-bold border-b border-black mb-2 uppercase tracking-widest">Skills</h3>
          <p className="text-[10.5px] leading-relaxed">{skills.join(', ')}</p>
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h3 className="text-xs font-bold border-b border-black mb-2 uppercase tracking-widest">Education</h3>
          <div className="space-y-2">
            {education.map((edu, i) => (
              <div key={edu.id || i} className="flex justify-between items-baseline education-item">
                <div>
                  <span className="font-bold text-xs">{edu.degree}</span>
                  {edu.institution && <span className="text-[10.5px]"> — {edu.institution}</span>}
                </div>
                <span className="text-[10px] italic">{edu.duration}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ClassicTemplate
