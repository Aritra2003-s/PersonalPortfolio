"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award, BookOpen, Code2, Star, CheckCircle, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "NSHM Knowledge Campus, Durgapur",
    location: "Durgapur, West Bengal, India",
    period: "2021 — 2025",
    gpa: "8.23 CGPA",
    honors: ["First Class with Distinction", "Strong Foundations in CS Fundamentals"],
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Object-Oriented Programming (OOPS)",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
    ],
    thesis: null,
    icon: GraduationCap,
    color: "from-accent-indigo to-accent-cyan",
  },
]

const trainingAndCertifications = [
  {
    name: "Full Stack Development Certification",
    issuer: "Besant Technologies, Jayanagar",
    location: "Bangalore, Karnataka, India",
    period: "Aug 2025 — April 2026",
    certId: "EICT/2526/013-OC/36-005/146",
    certUrl: "https://drive.google.com/file/d/1G-TQ26GePWbByiYgb1zKn7lAyI2gmKxC/view?usp=drivesdk",
    description: "Comprehensive training in modern full-stack web development, covering front-end and back-end technologies, database design, and building scalable web applications.",
    icon: Code2,
    color: "from-accent-cyan to-accent-emerald",
  },
]

function EducationCard({ edu, index }: { edu: typeof education[0]; index: number }) {
  return (
    <motion.div
      className="card-hover group relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="relative z-10">
        <div className="flex items-start gap-4 mb-5">
          <motion.div
            className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 shadow-glow-sm", edu.color)}
            whileHover={{ scale: 1.1, rotate: 6 }}
          >
            <edu.icon className="w-7 h-7 text-text-primary" aria-hidden="true" />
          </motion.div>
          <div className="flex-1 min-w-0">
            <h3 className="heading-md font-bold text-text-primary mb-1">{edu.degree}</h3>
            <p className="text-body text-text-secondary font-medium">{edu.institution}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-body-sm text-text-muted">
              <span>{edu.location}</span>
              <span>•</span>
              <span>{edu.period}</span>
              <span>•</span>
              <span className="font-semibold text-accent-cyan">CGPA: {edu.gpa}</span>
            </div>
          </div>
        </div>

        {edu.honors.length > 0 && (
          <div className="mb-4">
            <h4 className="text-caption font-semibold text-text-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-accent-indigo" aria-hidden="true" />
              Achievements & Performance
            </h4>
            <div className="flex flex-wrap gap-2">
              {edu.honors.map((honor) => (
                <span
                  key={honor}
                  className="px-2.5 py-1 rounded-lg bg-accent-indigo/10 border border-accent-indigo/20 text-accent-indigo text-caption font-medium"
                >
                  {honor}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
          <h4 className="text-caption font-semibold text-text-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-accent-emerald" aria-hidden="true" />
            Core Academic Coursework
          </h4>
          <div className="flex flex-wrap gap-2">
            {edu.coursework.map((course) => (
              <span
                key={course}
                className="px-2.5 py-1 rounded-md bg-bg-tertiary/60 border border-border-primary/60 text-caption font-medium text-text-secondary hover:border-accent-indigo/50 hover:text-text-primary transition-all duration-200"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function CertificationCard({ cert, index }: { cert: typeof trainingAndCertifications[0]; index: number }) {
  return (
    <motion.div
      className="card-hover group relative overflow-hidden p-6 md:p-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="flex items-start gap-4 mb-4">
        <motion.div
          className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 shadow-glow-sm", cert.color)}
          whileHover={{ scale: 1.1, rotate: 6 }}
        >
          <cert.icon className="w-6 h-6 text-text-primary" aria-hidden="true" />
        </motion.div>
        <div>
          <h4 className="heading-md font-bold text-text-primary mb-1">{cert.name}</h4>
          <p className="text-body-sm text-text-secondary font-medium">{cert.issuer} • {cert.location}</p>
          <div className="flex flex-wrap items-center gap-2 mt-1 text-caption text-text-muted">
            <span>Duration: {cert.period}</span>
            <span>•</span>
            <span className="font-mono text-accent-emerald">ID: {cert.certId}</span>
          </div>
        </div>
      </div>

      <p className="text-body-sm text-text-secondary leading-relaxed mb-6">{cert.description}</p>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border-primary/50">
        <div className="flex items-center gap-2 text-caption text-accent-emerald font-medium">
          <CheckCircle className="w-4 h-4" /> Verified Professional Credential
        </div>
        {cert.certUrl && (
          <motion.a
            href={cert.certUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan/20 text-body-sm font-semibold transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Certificate
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </motion.a>
        )}
      </div>
    </motion.div>
  )
}

export function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-32 bg-bg-secondary/50 relative overflow-hidden"
      aria-labelledby="education-title"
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
            Background & Credentials
          </motion.span>
          <h2 id="education-title" className="section-title">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Academic degree in Computer Science Engineering and specialized Full Stack Web Development training.
          </p>
        </motion.div>

        <div className="space-y-6 mb-12">
          {education.map((edu, index) => (
            <EducationCard key={edu.institution} edu={edu} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <h3 className="heading-lg font-bold text-text-primary mb-6 flex items-center justify-center gap-2">
            <Star className="w-6 h-6 text-accent-emerald" aria-hidden="true" />
            Professional Training & Certification
          </h3>
          <div className="max-w-4xl mx-auto">
            {trainingAndCertifications.map((cert, index) => (
              <CertificationCard key={cert.name} cert={cert} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}