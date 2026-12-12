import React from 'react'

const SectionHeading: React.FC<{ eyebrow: string; title: string; description?: string }> = ({
  eyebrow,
  title,
  description,
}) => (
  <div className="text-center mb-12">
    <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-2">
      {eyebrow}
    </p>
    <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">{title}</h2>
    {description && <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">{description}</p>}
  </div>
)

export default SectionHeading
