"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    category: "Full-Stack & Real-Time Web",
    icon: "💻",
    color: "from-accent-indigo to-accent-cyan",
    borderColor: "border-accent-indigo/30",
    skills: [
      { name: "React 19 & Tailwind CSS", level: 92 },
      { name: "Node.js & Express.js", level: 90 },
      { name: "MongoDB & Mongoose", level: 88 },
      { name: "Redux Toolkit & TypeScript", level: 85 },
      { name: "Socket.IO (Real-Time)", level: 88 },
      { name: "RESTful APIs, JWT & RBAC", level: 90 },
      { name: "OpenAI SDK & AI Workflows", level: 85 },
    ],
  },
  {
    category: "Languages & CS Core",
    icon: "⚡",
    color: "from-accent-cyan to-accent-emerald",
    borderColor: "border-accent-cyan/30",
    skills: [
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Java", level: 85 },
      { name: "Python", level: 80 },
      { name: "SQL & Relational DB", level: 85 },
      { name: "DBMS & Data Modeling", level: 90 },
      { name: "Object-Oriented Programming", level: 92 },
      { name: "OS & Computer Networks", level: 84 },
    ],
  },
  {
    category: "Tools, DevOps & Enterprise",
    icon: "🛠️",
    color: "from-accent-emerald to-accent-indigo",
    borderColor: "border-accent-emerald/30",
    skills: [
      { name: "Git, GitHub & Docker", level: 88 },
      { name: "Vite, Postman & Swagger", level: 92 },
      { name: "API Security (Helmet, Joi)", level: 86 },
      { name: "SAP (Material Flow & PR)", level: 85 },
      { name: "Microsoft Excel (Advanced Data)", level: 90 },
      { name: "Supply Chain & Inventory Ops", level: 86 },
    ],
  },
]

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="flex justify-between mb-1.5">
        <span className="text-body-sm font-medium text-text-primary">{name}</span>
        <span className="text-body-sm font-mono text-text-muted">{level}%</span>
      </div>
      <div className="relative h-2 bg-bg-tertiary rounded-full overflow-hidden">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", color)}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.3, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
    </motion.div>
  )
}

function SkillCategory({ category, icon, color, borderColor, skills, index }: typeof skillCategories[0] & { index: number }) {
  return (
    <motion.div
      className={cn(
        "card-hover group relative overflow-hidden",
        borderColor
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl shadow-glow-sm", color)}
            whileHover={{ scale: 1.1, rotate: 6 }}
          >
            {icon}
          </motion.div>
          <h3 className="heading-lg font-bold text-text-primary">{category}</h3>
        </div>
        <div className="space-y-5">
          {skills.map((skill) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              color={color}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-32 relative overflow-hidden"
      aria-labelledby="skills-title"
    >
      {/* Soft Ambient Radial Gradient Glows */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-accent-indigo/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[450px] h-[450px] bg-accent-cyan/10 rounded-full blur-[140px] pointer-events-none" />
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
            Skills & Competencies
          </motion.span>
          <h2 id="skills-title" className="section-title">
            My <span className="gradient-text">Technical & Operational Stack</span>
          </h2>
          <p className="section-subtitle">
            Strong foundations in computer science, full-stack software development, and enterprise data management.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {skillCategories.map((cat, index) => (
            <SkillCategory key={cat.category} {...cat} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {[
            { label: "Frontend & UI", skills: ["React 19", "Tailwind CSS", "Redux Toolkit", "Recharts"] },
            { label: "Backend & AI", skills: ["Node.js / Express", "Socket.IO", "OpenAI SDK", "Swagger / OpenAPI"] },
            { label: "DevOps & Security", skills: ["Docker", "JWT & RBAC", "Joi & Zod", "Git & GitHub"] },
            { label: "ERP & Operations", skills: ["SAP (MM / PR)", "MS Excel", "Stock Tracking", "Vendor Ops"] },
          ].map((cat, index) => (
            <motion.div
              key={cat.label}
              className="card-hover text-center p-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <h4 className="heading-sm font-semibold text-text-primary mb-3">{cat.label}</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-bg-tertiary/50 border border-border-primary/50 text-caption font-medium text-text-secondary hover:border-accent-indigo/50 hover:text-text-primary transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}