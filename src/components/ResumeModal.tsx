"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Download, Mail, Phone, MapPin, ExternalLink, Award, Briefcase, GraduationCap, Code2, Globe } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./Icons"

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        {/* Backdrop click to close */}
        <motion.div
          className="fixed inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg-card border border-border-primary rounded-2xl shadow-2xl z-10 flex flex-col my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between p-4 md:p-6 bg-bg-card/95 backdrop-blur-xl border-b border-border-primary/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-cyan flex items-center justify-center text-text-primary">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="heading-sm font-bold text-text-primary">Aritra Sarkar — Official Resume</h3>
                <p className="text-caption text-text-secondary">Full Stack Developer | B.Tech CSE (8.23 CGPA)</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="btn-secondary text-body-sm py-2 px-3 flex items-center gap-2"
                title="Print or Save PDF"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Body */}
          <div className="p-6 md:p-10 space-y-8 bg-bg-primary text-text-primary print:p-0 print:bg-white print:text-black">
            {/* Header */}
            <div className="text-center space-y-3 border-b border-border-primary/60 pb-6 print:border-black">
              <h1 className="text-display-md font-extrabold tracking-tight text-text-primary print:text-black">
                ARITRA SARKAR
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-4 text-body-sm text-text-secondary print:text-gray-800">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-accent-cyan print:hidden" /> +91 8101507172</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-accent-cyan print:hidden" /> Asansol, West Bengal</span>
                <span>•</span>
                <a href="mailto:sarkararitra2003@gmail.com" className="flex items-center gap-1.5 hover:text-accent-cyan transition-colors">
                  <Mail className="w-4 h-4 text-accent-cyan print:hidden" /> sarkararitra2003@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center gap-6 text-body-sm font-medium pt-1">
                <a href="https://www.linkedin.com/in/aritra-sarkar-7804a5218" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent-indigo hover:text-accent-cyan transition-colors print:text-black">
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn <ExternalLink className="w-3 h-3 print:hidden" />
                </a>
                <a href="https://github.com/Aritra2003-s" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent-indigo hover:text-accent-cyan transition-colors print:text-black">
                  <GithubIcon className="w-4 h-4" /> GitHub <ExternalLink className="w-3 h-3 print:hidden" />
                </a>
              </div>
            </div>

            {/* Objective */}
            <div className="space-y-2">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                OBJECTIVE
              </h2>
              <p className="text-body text-text-secondary leading-relaxed print:text-gray-900">
                Enthusiastic Computer Science graduate with strong foundations in software development. Skilled in building scalable MERN stack applications and solving complex problems through clean, efficient code. Eager to contribute to innovative projects in a collaborative environment.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                <GraduationCap className="w-4 h-4 print:hidden" /> EDUCATION
              </h2>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 print:border-gray-300 print:bg-transparent">
                <div>
                  <h3 className="text-body-lg font-bold text-text-primary print:text-black">B.Tech in Computer Science Engineering</h3>
                  <p className="text-body-sm text-text-secondary print:text-gray-700">NSHM Knowledge Campus, Durgapur</p>
                </div>
                <div className="text-left sm:text-right mt-2 sm:mt-0">
                  <span className="text-body-sm font-semibold text-accent-emerald print:text-black">CGPA: 8.23</span>
                  <p className="text-caption text-text-muted print:text-gray-600">2021 — 2025</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                <Code2 className="w-4 h-4 print:hidden" /> TECHNICAL SKILLS & COMPETENCIES
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-body-sm">
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">Technical Skills:</span>
                  <p className="text-text-secondary mt-1">Java, Python, JavaScript, SQL, HTML5, CSS3, React.js, Node.js, Express.js, MongoDB</p>
                </div>
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">Tools:</span>
                  <p className="text-text-secondary mt-1">Git, GitHub, VS Code, Vite</p>
                </div>
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">Core Fundamentals:</span>
                  <p className="text-text-secondary mt-1">DBMS, OOPS, Operating Systems, Computer Networks</p>
                </div>
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">ERP & Enterprise Systems:</span>
                  <p className="text-text-secondary mt-1">SAP (Material Inwarding, Material Outwarding, Purchase Requisition PR Raising)</p>
                </div>
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">Inventory & Operations:</span>
                  <p className="text-text-secondary mt-1">Material Inventory Management, Stock Tracking, Supply Chain Operations</p>
                </div>
                <div className="p-3 rounded-xl bg-bg-card/40 border border-border-primary/40">
                  <span className="font-semibold text-text-primary">Data Management & Tools:</span>
                  <p className="text-text-secondary mt-1">Microsoft Excel (Inventory Tracking, Data Analysis, Reporting)</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                <Briefcase className="w-4 h-4 print:hidden" /> EXPERIENCE
              </h2>

              <div className="space-y-3 p-4 rounded-xl bg-bg-card/60 border border-border-primary/50">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <h3 className="text-body-lg font-bold text-text-primary print:text-black">Inventory Operations Assistant</h3>
                    <p className="text-body-sm font-medium text-accent-cyan print:text-gray-800">Aarya Trans Pvt Ltd. — Bangalore, Karnataka</p>
                  </div>
                  <span className="text-caption font-medium text-text-muted mt-1 sm:mt-0">August 2025 – February, 2026</span>
                </div>
                <ul className="list-disc list-inside text-body-sm text-text-secondary space-y-1.5 pl-1 leading-relaxed">
                  <li>Managed end-to-end material flow operations using SAP, efficiently handling material inwarding and outwarding processes to maintain accurate stock levels.</li>
                  <li>Initiated and tracked Purchase Requisitions (PR) in SAP to ensure timely availability of raw materials and supplies for operational needs.</li>
                  <li>Maintained and optimized comprehensive inventory management records using advanced Microsoft Excel spreadsheets for daily stock audits and discrepancy tracking.</li>
                  <li>Coordinated with internal departments and vendors to streamline material dispatch, receiving, and documentation workflows.</li>
                </ul>
              </div>

              <div className="space-y-3 p-4 rounded-xl bg-bg-card/60 border border-border-primary/50">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <h3 className="text-body-lg font-bold text-text-primary print:text-black">MERN Stack Developer Intern</h3>
                    <p className="text-body-sm font-medium text-accent-cyan print:text-gray-800">Webstack Academy (WSA) — Remote</p>
                  </div>
                  <span className="text-caption font-medium text-text-muted mt-1 sm:mt-0">July 2024 – Sep 2024</span>
                </div>
                <ul className="list-disc list-inside text-body-sm text-text-secondary space-y-1.5 pl-1 leading-relaxed">
                  <li>Engineered scalable web applications using the MERN stack, ensuring seamless integration between React frontends and Node.js/Express backends.</li>
                  <li>Optimized database performance by designing efficient MongoDB schemas and RESTful APIs.</li>
                  <li>Enhanced user engagement by developing responsive UI components and real-time features.</li>
                  <li>Collaborated on code reviews and debugging, reducing application errors by 15%.</li>
                  <li>Integrated third-party APIs and implemented secure user authentication workflows using JWT and bcrypt, ensuring robust data security across all application endpoints.</li>
                </ul>
              </div>
            </div>

            {/* Training & Certifications */}
            <div className="space-y-3">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                <Award className="w-4 h-4 print:hidden" /> TRAINING & CERTIFICATIONS
              </h2>
              <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                <div className="flex flex-col sm:flex-row justify-between">
                  <h3 className="text-body-lg font-bold text-text-primary print:text-black">Full Stack Development — Besant Technologies, Jayanagar</h3>
                  <span className="text-caption text-text-muted">Aug 2025 – April 2026 | Bangalore, Karnataka</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-body-sm text-accent-emerald font-mono">Certificate ID: EICT/2526/013-OC/36-005/146</p>
                  <a
                    href="https://drive.google.com/file/d/1G-TQ26GePWbByiYgb1zKn7lAyI2gmKxC/view?usp=drivesdk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-cyan hover:underline flex items-center gap-1 text-caption font-semibold print:hidden"
                  >
                    View Certificate <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-body-sm text-text-secondary leading-relaxed">
                  Comprehensive training in modern full-stack web development, covering front-end and back-end technologies, database design, and building scalable web applications.
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-caption font-bold text-accent-cyan uppercase tracking-wider flex items-center gap-2 print:text-black">
                PROJECTS
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-body-sm">
                <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-text-primary">PETPUJO — Bengali Restaurant Workstation</h3>
                    <a href="https://github.com/Aritra2003-s/Petpujo" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline flex items-center gap-1 text-caption">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Production-grade MERN + Socket.IO restaurant portal & staff workstation.</li>
                    <li>Real-time KDS, 5-step order progress tracking & dynamic menu discovery.</li>
                    <li>Server-side price validation, stock guards & anti-tamper security.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-text-primary">Finova — Personal Finance Dashboard</h3>
                    <a href="https://github.com/Aritra2003-s/Financial-Dashboard" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline flex items-center gap-1 text-caption">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Developed React 19 dashboard with minimalist cinematic design.</li>
                    <li>Implemented Role-Based Access Control (RBAC) system.</li>
                    <li>Context API & useReducer for state management.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-text-primary">EcoBin — Waste Management System</h3>
                    <a href="https://github.com/Aritra2003-s/ECOBIN" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline flex items-center gap-1 text-caption">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Digitized municipal garbage collection ecosystem.</li>
                    <li>Real-time bin monitoring dashboard with JWT auth.</li>
                    <li>High-contrast responsive UI for operational efficiency.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-text-primary">Indian E-Bookstore SQL & Analytics</h3>
                    <a href="https://github.com/Aritra2003-s/sql-bookstore-analytics" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline flex items-center gap-1 text-caption">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Production-style SQL database & retail analytics.</li>
                    <li>Modeled order processing, inventory & customer segmentation.</li>
                    <li>Generated business KPI reporting & revenue insights.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-bg-card/60 border border-border-primary/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-text-primary">Student Exam Analytics System</h3>
                    <a href="https://github.com/Aritra2003-s/SQL_Student-Exam-Performance-Analytics" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline flex items-center gap-1 text-caption">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="list-disc list-inside text-text-secondary space-y-1">
                    <li>Enterprise MySQL 8.0+ 3NF normalized database.</li>
                    <li>Modeled exams, attendance & performance data.</li>
                    <li>Advanced analytical SQL for institutional BI reporting.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Languages & Hobbies */}
            <div className="pt-2 border-t border-border-primary/60 flex flex-wrap justify-between text-body-sm">
              <div>
                <span className="font-semibold text-text-primary">Languages:</span> English, Bengali, Hindi
              </div>
              <div>
                <span className="font-semibold text-text-primary">Hobbies:</span> Photography, Travelling
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
