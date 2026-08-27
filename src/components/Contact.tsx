"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Mail, MapPin, Phone, Clock, CheckCircle2, AlertCircle, MessageSquare, ArrowUpRight } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./Icons"
import { cn } from "@/lib/utils"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Full-Stack Opportunity",
    message: "",
  })

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error")
      setErrorMessage("Please fill out all required fields.")
      return
    }

    setStatus("submitting")

    const whatsappText = `*New Portfolio Enquiry for Aritra Sarkar*\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `📌 *Subject:* ${formData.subject}\n` +
      `💬 *Message:* ${formData.message}`

    const whatsappUrl = `https://wa.me/918101507172?text=${encodeURIComponent(whatsappText)}`

    setTimeout(() => {
      setStatus("success")
      window.open(whatsappUrl, "_blank")
      setFormData({ name: "", email: "", subject: "Full-Stack Opportunity", message: "" })
    }, 1000)
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-32 relative overflow-hidden"
      aria-labelledby="contact-title"
    >
      {/* Soft Ambient Radial Gradient Glows */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-indigo/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-accent-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10">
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
            Get In Touch
          </motion.span>
          <h2 id="contact-title" className="section-title">
            Let's Connect & <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="section-subtitle">
            Whether you have a MERN stack project, software engineering opportunity, or technical consultation — feel free to reach out directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Details (5 Cols) */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="card space-y-6">
              <h3 className="heading-md font-bold text-text-primary mb-2">Aritra Sarkar</h3>
              <p className="text-body-sm text-text-secondary leading-relaxed">
                Full Stack MERN Developer & Computer Science Graduate. Ready to contribute clean code and technical enthusiasm to collaborative engineering teams.
              </p>

              <div className="space-y-4 pt-2">
                <motion.a
                  href="mailto:sarkararitra2003@gmail.com"
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-bg-tertiary/40 border border-border-primary/50 hover:border-accent-indigo/50 hover:bg-bg-tertiary transition-all duration-300 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-caption text-text-muted">Email Address</div>
                    <div className="text-body-sm font-medium text-text-primary group-hover:text-accent-indigo transition-colors duration-200">
                      sarkararitra2003@gmail.com
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted ml-auto group-hover:text-accent-indigo transition-colors duration-200" />
                </motion.a>

                <motion.a
                  href="tel:+918101507172"
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-bg-tertiary/40 border border-border-primary/50 hover:border-accent-cyan/50 hover:bg-bg-tertiary transition-all duration-300 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-caption text-text-muted">Phone / WhatsApp</div>
                    <div className="text-body-sm font-medium text-text-primary group-hover:text-accent-cyan transition-colors duration-200">
                      +91 8101507172
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted ml-auto group-hover:text-accent-cyan transition-colors duration-200" />
                </motion.a>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-bg-tertiary/40 border border-border-primary/50">
                  <div className="w-10 h-10 rounded-lg bg-accent-emerald/10 border border-accent-emerald/20 flex items-center justify-center text-accent-emerald">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-caption text-text-muted">Location</div>
                    <div className="text-body-sm font-medium text-text-primary">
                      Asansol, West Bengal, India
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border-primary/50">
                <div className="text-caption text-text-muted mb-3 font-medium uppercase tracking-wider">Professional Networks</div>
                <div className="flex gap-3">
                  {[
                    { icon: GithubIcon, href: "https://github.com/Aritra2003-s", label: "GitHub" },
                    { icon: LinkedinIcon, href: "https://www.linkedin.com/in/aritra-sarkar-7804a5218", label: "LinkedIn" },
                  ].map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-bg-tertiary/60 border border-border-primary/60 text-text-secondary hover:text-text-primary hover:border-accent-indigo/50 hover:bg-bg-card-hover transition-all duration-300 flex items-center gap-2 text-body-sm font-medium"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                      <span>{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Form (7 Cols) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="card relative">
              <h3 className="heading-md font-bold text-text-primary mb-6 flex items-center justify-between">
                <span>Send a Message</span>
                <span className="text-caption font-normal text-text-muted">* Required fields</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-body-sm font-medium text-text-secondary mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Full Name"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-body-sm font-medium text-text-secondary mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-body-sm font-medium text-text-secondary mb-2">
                    Inquiry Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-field bg-bg-tertiary"
                  >
                    <option value="Full-Stack Opportunity">Full-Stack Developer Role</option>
                    <option value="MERN Stack Project">MERN Stack Web Project</option>
                    <option value="Software Engineer Role">Software Engineering Opportunity</option>
                    <option value="General Technical Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-body-sm font-medium text-text-secondary mb-2">
                    Message Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="input-field resize-none"
                    required
                  />
                </div>

                <AnimatePresence mode="wait">
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-body-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-body-sm flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold">Message Formatted & Opening WhatsApp!</div>
                        <div className="text-caption text-accent-emerald/80">Directly sending your enquiry details to Aritra's phone number (+91 8101507172).</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  className={cn(
                    "btn-primary w-full flex items-center justify-center gap-2 py-4",
                    status === "submitting" && "opacity-75 cursor-not-allowed"
                  )}
                  whileHover={{ scale: status === "submitting" ? 1 : 1.01 }}
                  whileTap={{ scale: status === "submitting" ? 1 : 0.98 }}
                >
                  {status === "submitting" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-text-primary border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-body font-semibold">
                      Send Message <Send className="w-4 h-4" />
                    </span>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
