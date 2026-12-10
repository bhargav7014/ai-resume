import React from 'react'
import ModernTemplate from '../templates/ModernTemplate'
import ClassicTemplate from '../templates/ClassicTemplate'
import MinimalTemplate from '../templates/MinimalTemplate'

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
}

const ResumePreview = ({ resume, template = 'modern' }) => {
  if (!resume) return null
  const TemplateComponent = TEMPLATE_MAP[template] || ModernTemplate
  return <TemplateComponent resume={resume} />
}

export default ResumePreview
