import React from 'react'
import ModernTemplate from '../templates/ModernTemplate'
import ClassicTemplate from '../templates/ClassicTemplate'
import MinimalTemplate from '../templates/MinimalTemplate'
import ExecutiveTemplate from '../templates/ExecutiveTemplate'
import HarvardTemplate from '../templates/HarvardTemplate'
import TechTemplate from '../templates/TechTemplate'
import CreativeTemplate from '../templates/CreativeTemplate'
import CompactTemplate from '../templates/CompactTemplate'
import ElegantTemplate from '../templates/ElegantTemplate'
import BoldTemplate from '../templates/BoldTemplate'

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  executive: ExecutiveTemplate,
  harvard: HarvardTemplate,
  tech: TechTemplate,
  creative: CreativeTemplate,
  compact: CompactTemplate,
  elegant: ElegantTemplate,
  bold: BoldTemplate,
}

const ResumePreview = ({ resume, template = 'modern' }) => {
  if (!resume) return null
  const TemplateComponent = TEMPLATE_MAP[template] || ModernTemplate
  return <TemplateComponent resume={resume} />
}

export default ResumePreview
