'use client'

import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'
import CvMenu from '../ui/CvMenu'
import { navLinks } from './navLinks'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Scroll spy: highlight the section currently under the navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const element = document.querySelector(navLinks[i].href)
        if (element && scrollPosition >= element.getBoundingClientRect().top + window.scrollY) {
          setActiveSection(navLinks[i].href.substring(1))
          break
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClass = (href: string) =>
    `text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative py-2 ${
      activeSection === href.substring(1) ? 'font-semibold text-blue-600 dark:text-blue-400' : ''
    }`

  return (
    <nav className="fixed w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md dark:shadow-gray-700/50 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Nicanor Nicolas<span className="text-primary-500 dark:text-primary-400">.</span>
        </a>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none ml-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop navigation */}
        <ul className="hidden lg:flex space-x-5 items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setActiveSection(link.href.substring(1))} className={linkClass(link.href)}>
                {link.label}
                {activeSection === link.href.substring(1) && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-pulse" />
                )}
              </a>
            </li>
          ))}
          <li>
            <CvMenu align="right" className="ml-2" />
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white/95 dark:bg-gray-800/95 backdrop-blur-md lg:hidden shadow-lg">
            <ul className="flex flex-col items-center py-4 space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass(link.href)} onClick={() => setIsOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <CvMenu />
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
