'use client'

import React, { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import Image from 'next/image'
import { UilLinkedinAlt, UilTwitterAlt, UilGithubAlt } from '@iconscout/react-unicons'
import { profile, stats } from '@/data/portfolio'

const socialLinks = [
  { href: profile.socials.linkedin, icon: <UilLinkedinAlt size="28" />, label: 'LinkedIn' },
  { href: profile.socials.x, icon: <UilTwitterAlt size="28" />, label: 'X (Twitter)' },
  { href: profile.socials.github, icon: <UilGithubAlt size="28" />, label: 'GitHub' },
]

const Hero: React.FC = () => {
  const typedRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!typedRef.current) return
    const typed = new Typed(typedRef.current, {
      strings: profile.roles,
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1600,
      loop: true,
    })
    return () => typed.destroy()
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden bg-gray-50 dark:bg-gray-900"
    >
      {/* Gradient blob background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-100/20 via-secondary-100/20 to-primary-200/20 dark:from-primary-900/10 dark:via-secondary-900/10 dark:to-primary-800/10 animate-blob-rotate">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-200/30 dark:bg-primary-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary-200/30 dark:bg-secondary-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-100/30 dark:bg-primary-700/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center relative z-10">
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-3">
            {profile.headline} · {profile.location}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-gray-100">{profile.name}</h1>
          <h2 className="text-2xl md:text-3xl mb-6 text-blue-600 dark:text-blue-400 min-h-[2.5rem]">
            <span ref={typedRef} />
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto md:mx-0">{profile.summary}</p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
            <a
              href="#work"
              className="btn btn-primary btn-floating px-6 py-3 bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors rounded-lg"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="btn btn-outline px-6 py-3 border border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 hover:bg-primary-600 dark:hover:bg-primary-400 hover:text-white dark:hover:text-white transition-colors rounded-lg"
            >
              Get in touch
            </a>
          </div>

          <div className="flex justify-center md:justify-start space-x-6">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <div className="w-64 h-64 md:w-96 md:h-96 relative group">
            <Image
              src="/images/profile.jpg"
              alt="Nicanor Nicolas"
              fill
              priority
              sizes="(min-width: 768px) 24rem, 16rem"
              className="rounded-full object-cover shadow-xl dark:shadow-gray-900/50 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            />
            <div className="absolute inset-0 rounded-full border-4 border-primary-200/50 dark:border-primary-600/50 animate-pulse-slow"></div>
          </div>
        </div>
      </div>

      {/* Verified at-a-glance numbers */}
      <dl className="container mx-auto px-4 mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-xl p-5 text-center shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-3xl font-bold text-primary-600 dark:text-primary-400">{stat.value}</dd>
            <dd className="text-sm text-gray-600 dark:text-gray-300 mt-1">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Hero
