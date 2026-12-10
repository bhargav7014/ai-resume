import { Document, Packer, Paragraph, TextRun } from 'docx'
import { saveAs } from 'file-saver'

export const exportResumeToDocx = (resume) => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({ children: [new TextRun({ text: resume.name, bold: true, size: 32 })] }),
          new Paragraph({ children: [new TextRun({ text: resume.title, size: 24 })] }),
          new Paragraph({ text: resume.summary }),
          new Paragraph({ text: 'Skills', heading: 'Heading1' }),
          ...(resume.skills || []).map((skill) => new Paragraph({ text: skill, bullet: { level: 0 } })),
          new Paragraph({ text: 'Experience', heading: 'Heading1' }),
          ...(resume.experience || []).flatMap((exp) => [
            new Paragraph({ children: [new TextRun({ text: exp.title || '', bold: true })] }),
            new Paragraph({ children: [new TextRun(exp.company || '')] }),
            new Paragraph({ children: [new TextRun(exp.duration || '')] }),
            new Paragraph({ text: exp.description || '' }),
          ]),
          new Paragraph({ text: 'Education', heading: 'Heading1' }),
          ...(resume.education || []).flatMap((edu) => [
            new Paragraph({ children: [new TextRun({ text: edu.degree || '', bold: true })] }),
            new Paragraph({ children: [new TextRun(edu.institution || '')] }),
            new Paragraph({ children: [new TextRun(edu.duration || '')] }),
          ]),
          ...(resume.projects && resume.projects.length > 0
            ? [
                new Paragraph({ text: 'Projects', heading: 'Heading1' }),
                ...resume.projects.flatMap((proj) => [
                  new Paragraph({ children: [new TextRun({ text: proj.title || '', bold: true })] }),
                  new Paragraph({ children: [new TextRun(proj.duration || '')] }),
                  new Paragraph({ text: proj.description || '' }),
                ]),
              ]
            : []),
        ],
      },
    ],
  })

  Packer.toBlob(doc).then((blob) => {
    saveAs(blob, 'resume.docx')
  })
}
