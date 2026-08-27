"use client"

import { motion } from "framer-motion"
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./Icons"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border-primary/50 bg-bg-secondary/60 relative">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-cyan flex items-center justify-center font-bold text-text-primary text-sm shadow-glow-sm">
                AS
              </div>
              <span className="font-bold text-heading-sm text-text-primary">Aritra Sarkar</span>
            </div>
            <p className="text-body-sm text-text-secondary max-w-sm leading-relaxed">
              Full Stack Developer (MERN) & Computer Science Engineering Graduate (CGPA 8.23). Crafting clean, efficient, and scalable web solutions.
            </p>
            <div className="flex items-center gap-2 text-caption text-text-muted">
              <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
              <span>Available for full-time opportunities & projects</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-caption font-semibold uppercase tracking-wider text-text-primary mb-4">Navigation</h4>
            <ul className="space-y-2 text-body-sm text-text-secondary">
              {["About", "Experience", "Projects", "Skills", "Education", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="hover:text-accent-cyan transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-caption font-semibold uppercase tracking-wider text-text-primary mb-4">Core Stack</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {["React.js", "Node.js", "Express.js", "MongoDB", "Java", "Python", "SQL", "SAP ERP"].map((tech) => (
                <span key={tech} className="px-2 py-1 rounded bg-bg-tertiary border border-border-primary/50 text-caption text-text-muted">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border-primary/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-text-muted">
          <p>© {new Date().getFullYear()} Aritra Sarkar. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="https://github.com/Aritra2003-s" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors" aria-label="GitHub Profile">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/aritra-sarkar-7804a5218" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors" aria-label="LinkedIn Profile">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <motion.button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border-primary text-text-secondary hover:text-text-primary hover:border-accent-indigo transition-all duration-200"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
