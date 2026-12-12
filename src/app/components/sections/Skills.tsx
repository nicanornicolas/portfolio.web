import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups } from '@/data/portfolio'

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills & Stack"
          description="Technologies I have shipped with in the projects above, not a wish list."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-100 dark:border-gray-600"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">{group.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm px-3 py-1 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
