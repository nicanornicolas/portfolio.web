import React from 'react'
import { UilLinkedinAlt, UilTwitterAlt, UilGithubAlt, UilEnvelope } from '@iconscout/react-unicons'
import SectionHeading from '../ui/SectionHeading'
import { profile } from '@/data/portfolio'

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <UilEnvelope size="28" />,
  },
  {
    label: 'University email',
    value: profile.universityEmail,
    href: `mailto:${profile.universityEmail}`,
    icon: <UilEnvelope size="28" />,
  },
  {
    label: 'LinkedIn',
    value: 'in/nicanornicolas64',
    href: profile.socials.linkedin,
    icon: <UilLinkedinAlt size="28" />,
  },
  {
    label: 'GitHub',
    value: '@nicanornicolas',
    href: profile.socials.github,
    icon: <UilGithubAlt size="28" />,
  },
  {
    label: 'X',
    value: '@Nik_aNo',
    href: profile.socials.x,
    icon: <UilTwitterAlt size="28" />,
  },
]

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900 scroll-mt-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          description="Open to backend, full-stack, payments and infrastructure roles or projects. Email is the fastest way to reach me."
        />
        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-primary-600 dark:text-primary-400">{channel.icon}</span>
              <span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">{channel.label}</span>
                <span className="block font-medium text-gray-900 dark:text-gray-100 break-all">{channel.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
