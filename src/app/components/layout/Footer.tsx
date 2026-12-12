import React from 'react'
import { UilLinkedinAlt, UilTwitterAlt, UilGithubAlt } from '@iconscout/react-unicons'
import { profile } from '@/data/portfolio'
import { navLinks } from './navLinks'

const socialLinks = [
  { name: 'LinkedIn', href: profile.socials.linkedin, icon: <UilLinkedinAlt size="24" /> },
  { name: 'X (Twitter)', href: profile.socials.x, icon: <UilTwitterAlt size="24" /> },
  { name: 'GitHub', href: profile.socials.github, icon: <UilGithubAlt size="24" /> },
]

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary-500 dark:text-primary-400">{profile.name}</h3>
            <p className="text-gray-400 dark:text-gray-300 text-sm">
              {profile.headline}. Production backends, payments, networks and cloud infrastructure.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200 dark:text-gray-100">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200 dark:text-gray-100">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 p-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-700"
                  aria-label={`${social.name} profile`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 dark:border-gray-700 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">© {currentYear} {profile.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
