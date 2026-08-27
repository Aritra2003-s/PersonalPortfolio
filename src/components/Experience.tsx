"use client"

import { motion } from "framer-motion"
import { Building2, Code2, Database, ShieldCheck } from "lucide-react"

const experiences = [
  {
    role: "Inventory Operations Assistant",
    company: "Aarya Trans Pvt Ltd.",
    period: "August 2025 — February 2026",
    location: "Bangalore, Karnataka",
    type: "Full-time",
    description: "Managed end-to-end material flow operations, inventory auditing, and SAP purchase requisitions.",
    achievements: [
      "Managed end-to-end material flow operations using SAP, efficiently handling material inwarding and outwarding processes to maintain accurate stock levels.",
      "Initiated and tracked Purchase Requisitions (PR) in SAP to ensure timely availability of raw materials and supplies for operational needs.",
      "Maintained and optimized comprehensive inventory management records using advanced Microsoft Excel spreadsheets for daily stock audits and discrepancy tracking.",
      "Coordinated with internal departments and vendors to streamline material dispatch, receiving, and documentation workflows.",
    ],
    tech: ["SAP ERP", "PR Raising", "Material Flow", "Microsoft Excel", "Stock Auditing", "Vendor Coordination", "Supply Chain"],
    icon: Building2,
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Webstack Academy (WSA)",
    period: "July 2024 — September 2024",
    location: "Remote",
    type: "Internship",
    description: "Engineered scalable web applications, RESTful APIs, and responsive user interfaces using the MERN stack.",
    achievements: [
      "Engineered scalable web applications using the MERN stack, ensuring seamless integration between React frontends and Node.js/Express backends.",
      "Optimized database performance by designing efficient MongoDB schemas and high-throughput RESTful APIs.",
      "Enhanced user engagement by developing responsive UI components and real-time interactive features.",
      "Collaborated on peer code reviews and debugging, reducing overall application runtime errors by 15%.",
      "Integrated third-party APIs and implemented secure user authentication workflows using JWT and bcrypt, ensuring robust data security across all endpoints.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "bcrypt", "JavaScript", "Git"],
    icon: Code2,
  },
]

function TimelineItem({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const isLast = index === experiences.length - 1

  return (
    <motion.div
      className="relative flex gap-6 md:gap-8"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="relative flex-shrink-0 w-6 md:w-8">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-gradient-to-br from-accent-indigo to-accent-cyan border-4 border-bg-primary shadow-glow-sm z-10" />
        {!isLast && (
          <div className="absolute left-1/2 top-[1.25rem] md:top-[1.5rem] -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-accent-indigo/30 to-transparent" />
        )}
      </div>

      <motion.div
        className="flex-1 min-w-0 card-hover group"
        whileHover={{ y: -4 }}
      >
        <div className="flex flex-wrap items-start gap-3 mb-3">
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-cyan flex items-center justify-center text-xl shadow-glow-sm"
            whileHover={{ scale: 1.1, rotate: 6 }}
          >
            <experience.icon className="w-5 h-5 text-text-primary" aria-hidden="true" />
          </motion.div>
          <div className="flex-1 min-w-[200px]">
            <div className="flex flex-wrap items-baseline gap-3 mb-1">
              <h3 className="heading-md font-bold text-text-primary">{experience.role}</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 text-accent-indigo text-caption font-medium">{experience.type}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-body-sm text-text-secondary">
              <span className="font-semibold text-text-primary">{experience.company}</span>
              <span className="text-text-muted/50">•</span>
              <span className="text-accent-cyan font-medium">{experience.period}</span>
              <span className="text-text-muted/50">•</span>
              <span>{experience.location}</span>
            </div>
          </div>
        </div>

        <p className="text-body text-text-secondary mb-4">{experience.description}</p>

        <ul className="space-y-2.5 mb-5">
          {experience.achievements.map((achievement, i) => (
            <motion.li
              key={i}
              className="flex gap-3 text-body-sm text-text-secondary leading-relaxed"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.05 }}
            >
              <motion.span
                className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-accent-indigo"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 500, damping: 30 }}
              />
              <span>{achievement}</span>
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-border-primary/40">
          {experience.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-bg-tertiary/60 border border-border-primary/60 text-caption font-medium text-text-secondary hover:border-accent-indigo/50 hover:text-text-primary transition-all duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-32 bg-bg-secondary/50 relative overflow-hidden"
      aria-labelledby="experience-title"
    >
      {/* Soft Ambient Radial Gradient Glows */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[450px] h-[450px] bg-accent-indigo/10 rounded-full blur-[140px] pointer-events-none" />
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
            Work & Internships
          </motion.span>
          <h2 id="experience-title" className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Demonstrated background in software development and enterprise inventory operations.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-3 md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-indigo/30 via-transparent to-transparent" />
          <div className="space-y-8 md:space-y-12 pl-2">
            {experiences.map((exp, index) => (
              <TimelineItem key={exp.company} experience={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}