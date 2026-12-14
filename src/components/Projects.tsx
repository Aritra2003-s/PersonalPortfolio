"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Shield, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"
import { GithubIcon } from "./Icons"
import { cn } from "@/lib/utils"
import ecobinImg from "../assets/ecobin.png"
import supportproImg from "../assets/supportpro.jpg"

const PROJECTS_PER_PAGE = 3

const projects = [
  {
    id: 1,
    title: "SupportPro — AI-Powered Customer Support Management Platform",
    description: "Full-stack MERN & Socket.IO support platform featuring AI-assisted ticket triage, SLA automation, real-time messaging, and role-based Admin, Agent, and Customer portals.",
    longDescription: "SupportPro is a full-stack, AI-powered customer support and ticket management platform built with React 19, Vite 8, Redux Toolkit, Node.js, Express 5, and MongoDB. Features three dedicated workspaces (Admin Portal, Agent Workspace, Customer Portal), Table and Kanban ticket views, real-time Socket.IO updates and presence, OpenAI-powered ticket classification, sentiment analysis, summarization, and reply suggestions with human-in-the-loop approval, node-cron SLA monitoring and escalation, Recharts analytics with CSV/PDF exports, and enterprise security (JWT, RBAC, Joi, Helmet, rate limiting, HMAC-SHA256 webhooks, Swagger/OpenAPI 3.0).",
    image: supportproImg,
    tags: ["MongoDB", "Express 5", "React 19", "Node.js", "Socket.IO", "OpenAI SDK", "Redux Toolkit", "Tailwind CSS"],
    category: "Full-Stack (MERN)",
    categoryIcon: Sparkles,
    categoryColor: "from-accent-indigo to-accent-cyan",
    liveUrl: "https://support-pro-7rtf.vercel.app/",
    githubUrl: "https://github.com/Aritra2003-s/SupportPro",
    featured: true,
    metrics: { stack: "MERN + AI", realtime: "Socket.IO", portals: "3 Roles" },
  },
  {
    id: 2,
    title: "EcoBin — Waste Management System",
    description: "Digitized municipal garbage collection with a multi-role ecosystem for citizens, drivers, and admins featuring real-time bin monitoring.",
    longDescription: "Digitized municipal garbage collection using a multi-role ecosystem for citizens, drivers, and admins. Built a real-time monitoring dashboard for tracking bin levels and centralized task assignments via JWT authentication with a high-contrast responsive UI.",
    image: ecobinImg,
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST API"],
    category: "Full-Stack (MERN)",
    categoryIcon: Shield,
    categoryColor: "from-accent-cyan to-accent-emerald",
    liveUrl: "https://ecobin-five.vercel.app/",
    githubUrl: "https://github.com/Aritra2003-s/ECOBIN",
    featured: true,
    metrics: { stack: "MERN", auth: "JWT", roles: "Multi-Role" },
  },
]

const categories = ["All", "Full-Stack (MERN)"]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.article
      layout
      className="card-hover group relative overflow-hidden flex flex-col h-full"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="relative z-10 h-full flex flex-col">
        {/* Project Header Image */}
        <div className="relative aspect-video overflow-hidden rounded-xl mb-5 bg-bg-tertiary">
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-30 group-hover:opacity-40 transition-opacity duration-300", project.categoryColor)} />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-500"
            loading="lazy"
          />

          <motion.div
            className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-card/90 backdrop-blur-md border border-border-primary/60 text-caption font-semibold text-text-primary shadow-glow-sm"
          >
            <project.categoryIcon className="w-3.5 h-3.5 text-accent-cyan" aria-hidden="true" />
            {project.category}
          </motion.div>

          <div className="absolute top-3 right-3 flex gap-2">
            {project.liveUrl && project.liveUrl !== project.githubUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-bg-card/90 backdrop-blur-md border border-border-primary/60 text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/50 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="View live demo"
              >
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            )}
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-bg-card/90 backdrop-blur-md border border-border-primary/60 text-text-secondary hover:text-accent-indigo hover:border-accent-indigo/50 transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="View source code on GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="heading-md font-bold text-text-primary mb-2 group-hover:text-accent-cyan transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-body-sm text-text-secondary mb-4 flex-1 leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-bg-tertiary/60 border border-border-primary/60 text-caption font-medium text-text-secondary hover:border-accent-indigo/40 hover:text-text-primary transition-all duration-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Metrics bar */}
          <div className="flex items-center justify-between pt-4 border-t border-border-primary/50 text-caption">
            {Object.entries(project.metrics).map(([key, value]) => (
              <div key={key} className="flex flex-col items-center">
                <span className="font-bold text-text-primary text-body-sm">{value}</span>
                <span className="text-text-muted capitalize">{key}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(0)

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()))

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setCurrentPage(0)
  }

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0))
  }

  const visibleProjects = filteredProjects.slice(
    currentPage * PROJECTS_PER_PAGE,
    (currentPage + 1) * PROJECTS_PER_PAGE
  )

  return (
    <section
      id="projects"
      className="py-20 md:py-32 relative overflow-hidden"
      aria-labelledby="projects-title"
    >
      {/* Soft Ambient Radial Gradient Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[550px] h-[550px] bg-accent-cyan/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-accent-indigo/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 text-accent-indigo text-caption font-medium mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
            Featured Work
          </motion.span>
          <h2 id="projects-title" className="section-title">
            Featured <span className="gradient-text">Engineering & Analytics Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world applications and analytical systems built with React 19, Node.js, SQL, and data-driven decision frameworks.
          </p>

          {/* Category Filter Tabs & Top Control Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8 max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-body-sm font-medium transition-all duration-300 relative",
                    activeCategory === cat
                      ? "text-text-primary bg-gradient-to-r from-accent-indigo to-accent-cyan shadow-glow-sm"
                      : "text-text-secondary bg-bg-card hover:bg-bg-tertiary hover:text-text-primary border border-border-primary/50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Header Arrow Controls (shown if totalPages > 1) */}
            {totalPages > 1 && (
              <div className="flex items-center gap-3">
                <span className="text-caption font-semibold text-text-secondary">
                  Page <span className="text-accent-cyan">{currentPage + 1}</span> of {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={handlePrevPage}
                    className="p-2.5 rounded-xl bg-bg-card border border-border-primary/60 text-text-secondary hover:text-text-primary hover:border-accent-cyan transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Previous projects"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    onClick={handleNextPage}
                    className="p-2.5 rounded-xl bg-bg-card border border-border-primary/60 text-text-secondary hover:text-text-primary hover:border-accent-cyan transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Next projects"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* 3 Projects in One Row Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto min-h-[460px]"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <motion.button
              onClick={handlePrevPage}
              className="p-2.5 rounded-xl bg-bg-card border border-border-primary/60 text-text-secondary hover:text-text-primary hover:border-accent-cyan transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous projects page"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    currentPage === idx
                      ? "w-8 bg-gradient-to-r from-accent-indigo to-accent-cyan shadow-glow-sm"
                      : "w-2.5 bg-bg-tertiary hover:bg-border-primary"
                  )}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNextPage}
              className="p-2.5 rounded-xl bg-bg-card border border-border-primary/60 text-text-secondary hover:text-text-primary hover:border-accent-cyan transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next projects page"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        )}

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.a
            href="https://github.com/Aritra2003-s"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <GithubIcon className="w-4 h-4" aria-hidden="true" />
            View Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}