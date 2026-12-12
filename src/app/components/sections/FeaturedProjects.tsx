import React from 'react'
import ProjectCard from '../ui/ProjectCard'
import SectionHeading from '../ui/SectionHeading'
import { productionProjects } from '@/data/portfolio'

const FeaturedProjects: React.FC = () => {
  return (
    <section id="work" className="py-20 bg-gray-50 dark:bg-gray-900 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="2026"
          title="Production Work"
          description="Production systems I built or contributed to this year, handling real money, real networks and real customers."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {productionProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
