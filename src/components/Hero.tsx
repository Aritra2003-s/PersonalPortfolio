"use client"

import { useRef, useEffect, useState, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { motion } from "framer-motion"
import { ArrowRight, Code, Server, Layers, MapPin, Sparkles, CheckCircle2 } from "lucide-react"
import profileImg from "../assets/profile.jpg"

const roles = [
  "MERN Stack Developer",
  "Full-Stack Developer",
  "React.js Specialist",
  "Node.js Backend Engineer",
  "CS Engineering Graduate",
]

function TypewriterText() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[currentRoleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting) {
      if (currentText.length < role.length) {
        timeout = setTimeout(() => {
          setCurrentText(role.slice(0, currentText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, 2000)
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(role.slice(0, currentText.length - 1))
        }, 40)
      } else {
        setIsDeleting(false)
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [currentText, currentRoleIndex, isDeleting])

  return (
    <motion.span
      className="gradient-text font-semibold text-body-lg"
      key={currentRoleIndex}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {currentText}
      <span className="relative inline-block w-1 h-5 ml-1 align-bottom bg-accent-cyan animate-pulse" />
    </motion.span>
  )
}

// 1. Tiny Glass Bubbles & Spheres
function TinyGlassBubbles() {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  const bubbleData = useMemo(() => {
    return Array.from({ length: 18 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
      ] as [number, number, number],
      scale: 0.12 + Math.random() * 0.18, // Very small sizes (0.12 to 0.30)
      speed: 0.4 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.5 ? "#818cf8" : "#22d3ee",
    }))
  }, [])

  useFrame((_, delta) => {
    timeRef.current += delta
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const b = bubbleData[index]
        if (b && child instanceof THREE.Mesh) {
          child.position.y = b.position[1] + Math.sin(timeRef.current * b.speed + b.phase) * 0.35
          child.position.x = b.position[0] + Math.cos(timeRef.current * b.speed * 0.7 + b.phase) * 0.2
          child.rotation.x += delta * 0.2
          child.rotation.y += delta * 0.3
        }
      })
    }
  })

  return (
    <group ref={groupRef}>
      {bubbleData.map((b, index) => (
        <mesh key={index} position={b.position} scale={b.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={b.color}
            roughness={0.15}
            metalness={0.2}
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}
    </group>
  )
}

// 2. Modern Mini Floating 3D Geometries (Tiny Torus, Octahedrons, Tetrahedrons)
function MiniGeometries() {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  const items = useMemo(() => {
    const geometries = [
      new THREE.TorusGeometry(0.18, 0.05, 16, 32),
      new THREE.OctahedronGeometry(0.18),
      new THREE.TetrahedronGeometry(0.18),
      new THREE.IcosahedronGeometry(0.16),
    ]

    const colors = ["#6366f1", "#06b6d4", "#10b981", "#a855f7"]

    return Array.from({ length: 14 }).map((_, i) => ({
      geometry: geometries[i % geometries.length],
      color: colors[i % colors.length],
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 5,
      ] as [number, number, number],
      speed: 0.3 + Math.random() * 0.4,
      rotationSpeed: 0.5 + Math.random() * 0.8,
    }))
  }, [])

  useFrame((_, delta) => {
    timeRef.current += delta
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const item = items[index]
        if (item && child instanceof THREE.Mesh) {
          child.rotation.x += delta * item.rotationSpeed
          child.rotation.y += delta * item.rotationSpeed * 0.8
          child.position.y = item.position[1] + Math.sin(timeRef.current * item.speed + index) * 0.25
        }
      })
    }
  })

  return (
    <group ref={groupRef}>
      {items.map((item, index) => (
        <mesh key={index} geometry={item.geometry} position={item.position}>
          <meshStandardMaterial
            color={item.color}
            roughness={0.2}
            metalness={0.4}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}

// 3. Subtle Floating 3D Dots & Stars Field
function SubtleGlowingDots() {
  const pointsRef = useRef<THREE.Points>(null)

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.012
      pointsRef.current.rotation.x += delta * 0.006
    }
  })

  const count = 350
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [count])

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#818cf8"
        size={0.045}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function HeroCanvas() {
  const [isIntersecting, setIsIntersecting] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "100px" }
    )
    const canvas = document.querySelector("canvas")
    if (canvas) observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  if (!isIntersecting) return null

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} />
      <pointLight position={[-4, 4, -2]} color="#6366f1" intensity={2} decay={2} />
      <pointLight position={[4, -4, 2]} color="#06b6d4" intensity={2} decay={2} />

      <TinyGlassBubbles />
      <MiniGeometries />
      <SubtleGlowingDots />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.15} />
    </Canvas>
  )
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-28 pb-16"
      aria-labelledby="hero-title"
    >
      {/* Clean Ambient Radial Glow Backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-indigo/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] bg-accent-cyan/15 rounded-full blur-[140px] pointer-events-none" />

      <HeroCanvas />

      <div className="relative z-10 section-container px-4 py-8 md:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Large Profile Photo Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="relative group w-full max-w-sm md:max-w-md">
              {/* Soft Gradient Backdrop Glow */}
              <motion.div
                className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-accent-indigo via-accent-cyan to-accent-emerald blur-lg opacity-70 group-hover:opacity-90 transition duration-700"
                animate={{ rotate: [0, 3, 0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Clean Glass Frame */}
              <motion.div
                className="relative rounded-3xl overflow-hidden border border-border-primary/80 bg-bg-card/90 backdrop-blur-xl shadow-glow-md"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Profile Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={profileImg}
                    alt="Aritra Sarkar"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-85" />

                  {/* Information Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent-emerald animate-pulse" />
                      <h2 className="text-heading-md font-extrabold text-text-primary">Aritra Sarkar</h2>
                    </div>
                    <p className="text-body-sm font-medium text-accent-cyan flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Full-Stack MERN Developer
                    </p>
                    <div className="flex items-center gap-2 text-caption text-text-muted pt-1">
                      <MapPin className="w-3.5 h-3.5 text-accent-indigo" /> Asansol, West Bengal, India
                    </div>
                  </div>
                </div>

                {/* Footer Badge */}
                <div className="p-4 bg-bg-card/95 border-t border-border-primary/60 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-caption font-semibold text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-accent-emerald" />
                    <span>B.Tech CSE (8.23 CGPA)</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent-indigo/15 border border-accent-indigo/30 text-accent-indigo text-caption font-medium">
                    2025 Grad
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Hero Details */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-bg-card/70 backdrop-blur-lg border border-border-primary/60 text-caption font-medium text-text-secondary">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                <span>Available for Opportunities</span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              className="text-display-lg md:text-display-xl font-extrabold text-text-primary tracking-tight leading-[1.1]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              Building Scalable MERN Stack Apps
              <br />
              <span className="gradient-text">& Clean Code Solutions</span>
            </motion.h1>

            <motion.p
              className="text-body-lg text-text-secondary max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              Enthusiastic Computer Science Engineering graduate skilled in building scalable full-stack applications with React, Node.js, Express, and MongoDB — solving complex problems through clean, efficient software design.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.querySelector("#projects")
                  if (el) {
                    if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { duration: 1.0 })
                    else el.scrollIntoView({ behavior: "smooth" })
                  }
                }}
                className="btn-primary group w-full sm:w-auto"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center gap-2">
                  View My Projects
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.querySelector("#contact")
                  if (el) {
                    if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { duration: 1.0 })
                    else el.scrollIntoView({ behavior: "smooth" })
                  }
                }}
                className="btn-secondary w-full sm:w-auto text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>

            <motion.div
              className="space-y-3 pt-6 border-t border-border-primary/40 text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {/* Line 1: Typewriter Text */}
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Code className="w-5 h-5 text-accent-indigo flex-shrink-0" aria-hidden="true" />
                <TypewriterText />
              </div>

              {/* Line 2: Secondary Technical Stack Text */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 text-body-sm text-text-secondary font-medium">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-card/80 border border-border-primary/50">
                  <Server className="w-4 h-4 text-accent-cyan" aria-hidden="true" />
                  <span>Node.js • Express • MongoDB</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-card/80 border border-border-primary/50">
                  <Layers className="w-4 h-4 text-accent-emerald" aria-hidden="true" />
                  <span>React.js • Java • Python • SQL</span>
                </span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}