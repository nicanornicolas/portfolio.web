import React from 'react'
import ProjectCard from '../ui/ProjectCard'
import SectionHeading from '../ui/SectionHeading'
import { infrastructureProjects, aiProjects } from '@/data/portfolio'

const items = [
  ...infrastructureProjects.map((project) => ({ project, group: 'Cloud Infrastructure', icon: 'uil-cloud' })),
  ...aiProjects.map((project) => ({ project, group: 'AI & Agents', icon: 'uil-robot' })),
]

const InfraAndAI: React.FC = () => {
  return (
    <section id="cloud-ai" className="py-20 bg-gray-50 dark:bg-gray-900 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Beyond the app layer"
          title="Cloud Infrastructure & AI"
          description="The infrastructure underneath the apps, plus machine learning and agentic automation."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {items.map(({ project, group, icon }) => (
            <div key={project.slug} className="flex flex-col">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                <i className={`uil ${icon} text-primary-500 dark:text-primary-400`} aria-hidden="true" />
                {group}
              </p>
              <div className="flex-1">
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InfraAndAI
