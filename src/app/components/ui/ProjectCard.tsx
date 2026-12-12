import React from 'react'
import type { Project, ProjectLink } from '@/data/portfolio'

const linkIcon: Record<ProjectLink['kind'], string> = {
  github: 'uil-github-alt',
  live: 'uil-external-link-alt',
  pr: 'uil-code-branch',
}

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <article className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-gray-900/50 p-6 border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-medium">
        <span className="text-gray-500 dark:text-gray-400">{project.period}</span>
        {project.inProduction && (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 px-2 py-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
            In production
          </span>
        )}
        {project.privateRepo && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5">
            <i className="uil uil-lock" aria-hidden="true" />
            Private codebase
          </span>
        )}
      </div>

      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{project.title}</h3>
      <p className="text-sm text-primary-600 dark:text-primary-300 mt-1">{project.tagline}</p>
      <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mt-3">{project.role}</p>

      <p className="text-gray-700 dark:text-gray-300 mt-3">{project.description}</p>

      <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
        {project.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <i className="uil uil-check text-primary-500 dark:text-primary-400 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-xs px-2 py-1 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-auto pt-6">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:border-primary-500 hover:text-primary-600 dark:hover:border-primary-400 dark:hover:text-primary-300 transition-colors"
            >
              <i className={`uil ${linkIcon[link.kind]}`} aria-hidden="true" />
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default ProjectCard
