import { useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { LenisProvider } from "./components/LenisProvider"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Skills } from "./components/Skills"
import { Projects } from "./components/Projects"
import { Experience } from "./components/Experience"
import { Education } from "./components/Education"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import { ResumeModal } from "./components/ResumeModal"

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-bg-primary text-text-primary selection:bg-accent-indigo/30 selection:text-text-primary">
        {/* Top Scroll Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-indigo via-accent-cyan to-accent-emerald z-50 origin-left"
          style={{ scaleX }}
        />

        {/* Navigation */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content Sections */}
        <main id="main-content">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Education />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Resume Modal */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </LenisProvider>
  )
}
