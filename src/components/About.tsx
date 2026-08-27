import { motion } from "framer-motion"
import { Code2, Rocket, Award, Users, Target, Heart, Globe, Camera } from "lucide-react"

const stats = [
  { value: "8.23", label: "CGPA (B.Tech CSE)", icon: Award },
  { value: "MERN", label: "Stack Specialist", icon: Code2 },
  { value: "3+", label: "Key Full-Stack Projects", icon: Rocket },
  { value: "2025", label: "Engineering Graduate", icon: Users },
]

const highlights = [
  {
    icon: Target,
    title: "Full-Stack Development",
    description: "Engineered scalable web applications using the MERN stack (MongoDB, Express, React, Node.js) with clean architecture and RESTful APIs.",
  },
  {
    icon: Code2,
    title: "Core Problem Solving",
    description: "Solid foundations in Data Structures, DBMS, Object-Oriented Programming (OOPS), Operating Systems, and Computer Networks.",
  },
  {
    icon: Rocket,
    title: "Enterprise Operations & SAP",
    description: "Hands-on experience with SAP ERP (Material Inwarding/Outwarding, Purchase Requisitions) and inventory tracking operations.",
  },
  {
    icon: Heart,
    title: "Adaptability & Teamwork",
    description: "Strong communication skills, vendor coordination, procurement support, and collaborative code reviews reducing app errors by 15%.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-bg-secondary/50 relative overflow-hidden"
      aria-labelledby="about-title"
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
            About Me
          </motion.span>
          <h2 id="about-title" className="section-title">
            Passionate <span className="gradient-text">Computer Science Engineer</span> & <span className="gradient-text">Developer</span>
          </h2>
          <p className="section-subtitle">
            Building robust MERN stack applications, optimizing database performance, and driving operational efficiency.
          </p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="space-y-6">
            <motion.p
              className="text-body-lg text-text-secondary leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I am an enthusiastic Computer Science Engineering graduate from NSHM Knowledge Campus, Durgapur (CGPA: 8.23). I have a strong passion for software engineering, modern web technologies, and clean, efficient code that solves real-world challenges.
            </motion.p>
            <motion.p
              className="text-body-lg text-text-secondary leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              During my MERN Stack Developer internship at Webstack Academy (WSA), I engineered responsive web applications, designed optimized MongoDB schemas, implemented secure JWT & bcrypt authentication workflows, and collaborated on code reviews that reduced error rates by 15%.
            </motion.p>
            <motion.p
              className="text-body-lg text-text-secondary leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Additionally, my experience as an Inventory Operations Assistant at Aarya Trans Pvt Ltd gave me practical experience managing SAP ERP material processes, Purchase Requisitions (PR), and advanced Excel data analysis.
            </motion.p>

            {/* Core Tech Badges */}
            <motion.div
              className="flex flex-wrap gap-2.5 pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {["Java", "Python", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "SQL", "Git", "SAP"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-bg-card/60 border border-border-primary/60 text-body-sm font-medium text-text-secondary hover:border-accent-indigo/50 hover:text-text-primary transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Languages & Hobbies Box */}
            <motion.div
              className="mt-6 p-5 rounded-2xl bg-bg-card/40 border border-border-primary/50 grid sm:grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div>
                <div className="flex items-center gap-2 text-caption font-semibold text-text-muted uppercase tracking-wider mb-2">
                  <Globe className="w-4 h-4 text-accent-cyan" />
                  Languages Spoken
                </div>
                <div className="flex flex-wrap gap-2">
                  {["English", "Bengali", "Hindi"].map((lang) => (
                    <span key={lang} className="px-2.5 py-1 rounded-md bg-bg-tertiary text-body-sm font-medium text-text-primary">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-caption font-semibold text-text-muted uppercase tracking-wider mb-2">
                  <Camera className="w-4 h-4 text-accent-emerald" />
                  Hobbies & Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Photography 📸", "Travelling ✈️"].map((hobby) => (
                    <span key={hobby} className="px-2.5 py-1 rounded-md bg-bg-tertiary text-body-sm font-medium text-text-primary">
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="card-hover group relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="relative z-10">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-cyan flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 12 }}
                  >
                    <stat.icon className="w-6 h-6 text-text-primary" aria-hidden="true" />
                  </motion.div>
                  <div className="text-display-sm font-extrabold text-text-primary mb-1">{stat.value}</div>
                  <div className="text-body-sm text-text-secondary font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              className="card-hover group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <motion.div
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-indigo/20 to-accent-cyan/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:from-accent-indigo group-hover:to-accent-cyan transition-all duration-300"
                whileHover={{ rotate: 8 }}
              >
                <highlight.icon className="w-5 h-5 text-accent-indigo group-hover:text-text-primary transition-colors duration-300" aria-hidden="true" />
              </motion.div>
              <h3 className="heading-md font-semibold text-text-primary mb-2">{highlight.title}</h3>
              <p className="text-body-sm text-text-secondary leading-relaxed">{highlight.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}