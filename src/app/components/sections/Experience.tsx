import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import { certifications, earlierExperience, education, experience, languages } from '@/data/portfolio'

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Career" title="Experience & Certifications" />

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Roles */}
          <div className="lg:col-span-2">
            <ol className="relative border-l-2 border-primary-200 dark:border-primary-800 ml-2 space-y-8">
              {experience.map((role) => (
                <li key={`${role.company}-${role.title}`} className="ml-6">
                  <span
                    className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-primary-500 dark:bg-primary-400 border-2 border-white dark:border-gray-800"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-300">
                    {role.period} · {role.location}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{role.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{role.company}</p>
                  <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300 list-disc pl-5">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Earlier experience</h3>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1 list-disc pl-5">
                {earlierExperience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications, education, languages */}
          <aside className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Certifications</h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border-l-4 border-primary-500 dark:border-primary-400"
                  >
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{cert.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {cert.issuer} · {cert.date}
                    </p>
                    {cert.detail && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 break-all">{cert.detail}</p>
                    )}
                    {cert.href && (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-300 hover:underline mt-2"
                      >
                        View certificate
                        <i className="uil uil-external-link-alt" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Education</h3>
              <ul className="space-y-3 text-sm">
                {education.map((item) => (
                  <li key={item.name}>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
                    <p className="text-gray-600 dark:text-gray-300">
                      {item.school} · {item.date}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Languages</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">{languages}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Experience
