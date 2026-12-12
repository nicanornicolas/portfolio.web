import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import FeaturedProjects from './components/sections/FeaturedProjects'
import Experience from './components/sections/Experience'
import OpenSource from './components/sections/OpenSource'
import InfraAndAI from './components/sections/InfraAndAI'
import Skills from './components/sections/Skills'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <Experience />
        <OpenSource />
        <InfraAndAI />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
