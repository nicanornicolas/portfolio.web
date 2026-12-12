import React from 'react'
import { cvs } from '@/data/portfolio'

// Native <details> dropdown: works without JavaScript and is keyboard accessible.
const CvMenu: React.FC<{ align?: 'left' | 'right'; className?: string }> = ({ align = 'left', className = '' }) => (
  <details className={`relative group ${className}`}>
    <summary className="list-none cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white dark:hover:text-white transition-colors [&::-webkit-details-marker]:hidden">
      Download CV
      <i className="uil uil-angle-down transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>
    <ul
      className={`absolute z-50 mt-2 w-72 rounded-lg bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700 py-2 ${
        align === 'right' ? 'right-0' : 'left-0'
      }`}
    >
      {cvs.map((cv) => (
        <li key={cv.href}>
          <a
            href={cv.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <i className="uil uil-file-alt text-primary-500" aria-hidden="true" />
            {cv.label}
          </a>
        </li>
      ))}
    </ul>
  </details>
)

export default CvMenu
