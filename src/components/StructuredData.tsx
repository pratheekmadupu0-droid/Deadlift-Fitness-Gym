import React from 'react'
import { buildLocalBusinessJsonLd } from '../utils/seo'

export const StructuredData: React.FC = () => {
  const schema = buildLocalBusinessJsonLd()
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
