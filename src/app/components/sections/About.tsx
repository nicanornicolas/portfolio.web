import React from 'react'
import Image from 'next/image'
import { journey } from '@/data/portfolio'
import CvMenu from '../ui/CvMenu'

const highlights = [
  {
    title: 'ISP platform in production',
    description:
      'IBS runs at beesmartbedak.com and serves several internet service providers from one multi-tenant deployment.',
  },
  {
    title: 'Google Cloud certified',
    description: 'Professional Cloud Architect (2026–2028), backed by hands-on GCP, Firebase and Terraform work.',
  },
  {
    title: '3 merged open-source PRs',
    description: 'Load benchmarking, room lifecycle management and protocol telemetry for the ChatterRoom encrypted chat relay.',
  },
]

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative group md:sticky md:top-28">
            <div className="absolute -inset-2 bg-primary-100/50 dark:bg-primary-900/30 rounded-xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative z-10 bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg dark:shadow-gray-900/50">
              <Image
                src="/images/professional-potrait.png"
                alt="Nicanor Nicolas portrait"
                width={600}
                height={600}
                className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">About Me</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                I&apos;m a Computer &amp; Electronic Systems engineer based in Kenya. I started in IT support,
                data analysis and AI data annotation, then spent a year and a half evaluating model-generated
                code and writing reference solutions for RLHF at Scale AI.
              </p>
              <p>
                Since then I have moved steadily toward owning production systems. At RentFlow360 I build the
                payments, KYC, digital-signing and AI features of a multi-tenant property SaaS. For Ikonex
                Systems I took the IBS ISP billing and network-operations platform from development into
                production, from MikroTik zero-touch provisioning and FreeRADIUS to M-Pesa reconciliation and
                zero-downtime releases.
              </p>
              <p>
                I care about the unglamorous parts: idempotency, tenancy isolation, test strategy, migrations
                that never break, and infrastructure that is cheap and observable. I&apos;m a Google Cloud
                Professional Cloud Architect and a DataCamp-certified Data Scientist.
              </p>
            </div>

            <div className="mt-8 grid gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border-l-4 border-primary-500 dark:border-primary-400"
                >
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{item.description}</p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mt-10 mb-6">My Journey</h3>
            <ol className="relative border-l-2 border-primary-200 dark:border-primary-800 ml-2 space-y-6">
              {journey.map((step) => (
                <li key={step.title} className="ml-6">
                  <span
                    className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-primary-500 dark:bg-primary-400 border-2 border-white dark:border-gray-800"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-300">{step.period}</p>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">{step.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <CvMenu />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
