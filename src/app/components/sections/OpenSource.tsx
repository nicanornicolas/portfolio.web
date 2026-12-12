import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import { openSource } from '@/data/portfolio'

const OpenSource: React.FC = () => {
  return (
    <section id="open-source" className="py-20 bg-white dark:bg-gray-800 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Community"
          title="Open Source Contributions"
          description="Merged pull requests to public projects. Each one links to the reviewed PR."
        />

        {openSource.map((project) => (
          <div key={project.name} className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  {project.org}/{project.name}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mt-2 max-w-2xl">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 text-xs px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 shrink-0 text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:border-primary-500 hover:text-primary-600 dark:hover:border-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                <i className="uil uil-github-alt" aria-hidden="true" />
                View repository
              </a>
            </div>

            <ol className="relative border-l-2 border-primary-200 dark:border-primary-800 ml-2 space-y-6">
              {project.contributions.map((pr) => (
                <li key={pr.href} className="ml-6">
                  <span
                    className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-primary-500 dark:bg-primary-400 border-2 border-white dark:border-gray-800"
                    aria-hidden="true"
                  />
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 px-2 py-0.5">
                        <i className="uil uil-code-branch" aria-hidden="true" />
                        Merged {pr.merged}
                      </span>
                      <span className="font-mono text-gray-500 dark:text-gray-400">{pr.stats}</span>
                    </div>
                    <a
                      href={pr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
                    >
                      {pr.title}
                      <i className="uil uil-external-link-alt text-sm ml-1" aria-hidden="true" />
                    </a>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">{pr.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OpenSource
