import { useEffect, useState } from "react"
import { MotionConfig, motion } from "motion/react"
import { ArrowRightIcon, MailIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface HeroProps {
  name: string
  availabilityLabel: string
  roles: string[]
  github: string
  instagram: string
  youtube: string
  email: string
  avatarUrl: string
}

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} as const

const ctaHoverTransition = {
  duration: 0.15,
  ease: "easeOut",
} as const

export function HeroSection({
  name,
  availabilityLabel,
  roles,
  github,
  instagram,
  youtube,
  email,
  avatarUrl,
}: HeroProps) {
  const [typedRole, setTypedRole] = useState("")

  useEffect(() => {
    if (!roles.length) return

    let timeoutId: number
    let textIndex = 0
    let charIndex = 0
    let isDeleting = false

    const typingSpeed = 80
    const deletingSpeed = 45
    const pauseDuration = 1800

    function tick() {
      const currentText = roles[textIndex] ?? ""

      if (!isDeleting) {
        charIndex += 1
        setTypedRole(currentText.slice(0, charIndex))
        if (charIndex === currentText.length) {
          isDeleting = true
          timeoutId = window.setTimeout(tick, pauseDuration)
          return
        }
      } else {
        charIndex -= 1
        setTypedRole(currentText.slice(0, charIndex))
        if (charIndex === 0) {
          isDeleting = false
          textIndex = (textIndex + 1) % roles.length
        }
      }

      timeoutId = window.setTimeout(
        tick,
        isDeleting ? deletingSpeed : typingSpeed
      )
    }

    tick()
    return () => window.clearTimeout(timeoutId)
  }, [roles])

  const socialLinks = [
    {
      title: "GitHub",
      href: `https://github.com/${github}`,
      external: true,
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      title: "Instagram",
      href: `https://instagram.com/${instagram}`,
      external: true,
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      title: "YouTube",
      href: `https://youtube.com/@${youtube}`,
      external: true,
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
        </svg>
      ),
    },
    {
      title: "Email Direct",
      href: `mailto:${email}`,
      external: false,
      icon: <MailIcon />,
    },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 pt-12 pb-16 lg:py-24 z-10"
      >
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Narrative & Credentials */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
          >
            {/* Availability Pill (shadcn/ui Badge) */}
            <Badge
              variant="outline"
              size="lg"
              className="p5-hero-badge mb-6"
            >
              <span>{availabilityLabel} · Available for Collaboration</span>
            </Badge>

            {/* Main Title */}
            <h1 className="text-display text-foreground mb-4">
              Hi, I&apos;m <br className="hidden sm:inline" />
              <span className="hero-display-name">Alfath Noorislami</span>
            </h1>

            {/* Dynamic Subtitle & Typed Role */}
            <div className="hero-subtitle text-muted-foreground text-base sm:text-lg font-normal max-w-xl mb-5 leading-relaxed">
              Information Systems Student at{" "}
              <span className="font-semibold text-foreground">
                Politeknik Negeri Subang
              </span>
              <div className="mt-1.5 flex items-center justify-center lg:justify-start gap-1.5 text-muted-foreground font-mono text-sm min-h-6">
                <span>&gt;</span>
                <span id="typed-role" className="text-foreground font-medium">
                  {typedRole}
                </span>
                <span className="animate-blink-cursor">_</span>
              </div>
            </div>

            {/* Brief Value Proposition */}
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-lg mb-8">
              Fusing high-performance backend architecture, modern web design,
              and computer vision AI to build practical digital solutions.
            </p>

            {/* CTA Action Buttons (shadcn/ui Button) */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-8">
              <motion.div
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={ctaHoverTransition}
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  render={
                    <a
                      href="#projects"
                      id="hero-view-work"
                      className="no-underline"
                    />
                  }
                  nativeButton={false}
                >
                  <ArrowRightIcon data-icon="inline-start" />
                  <span>Explore Projects</span>
                </Button>
              </motion.div>

              <motion.div
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={ctaHoverTransition}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  render={
                    <a
                      href="#contact"
                      id="hero-contact"
                      className="no-underline"
                    />
                  }
                  nativeButton={false}
                >
                  <MailIcon data-icon="inline-start" />
                  <span>Get In Touch</span>
                </Button>
              </motion.div>
            </div>

            {/* Social Quick Links */}
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground mr-1">
                Connect:
              </span>
              {socialLinks.map((social) => (
                <Button
                  key={social.title}
                  variant="outline"
                  size="icon"
                  render={
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener" : undefined}
                      title={social.title}
                      aria-label={social.title}
                    />
                  }
                  nativeButton={false}
                >
                  {social.icon}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Right: Clean Portrait & Integrated Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2"
          >
            <div
              id="hero-avatar-container"
              className="relative w-60 sm:w-72 lg:w-80 aspect-square flex items-center justify-center"
            >
              {/* Persona 5 Slanted Cutout Backdrops (Only visible in P5 mode) */}
              <div className="p5-avatar-backdrop-red absolute -inset-3 sm:-inset-5 bg-[#e60012] -rotate-6 border-4 border-black shadow-[10px_10px_0px_#000] z-0 hidden" />
              <div className="p5-avatar-backdrop-black absolute -inset-1.5 sm:-inset-2.5 bg-black rotate-2 border-2 border-white z-0 hidden" />

              {/* Clean Minimalist Portrait */}
              <div
                id="hero-avatar-photo"
                className="relative size-full rounded-2xl overflow-hidden border border-border bg-card shadow-xs z-10"
              >
                <img
                  src={avatarUrl}
                  alt={name}
                  className="size-full object-cover object-top"
                  loading="eager"
                />

                {/* Persona 5 Vignette Overlays (Only visible in P5 mode) */}
                <div className="p5-photo-vignette absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none hidden" />
                <div className="p5-photo-bottom-red absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#e60012]/60 to-transparent pointer-events-none hidden" />

                {/* Persona 5 Stamps inside Photo */}
                <div className="p5-stamp-lv absolute top-2.5 right-2.5 bg-[#fbe500] text-black font-extrabold text-xs px-2.5 py-0.5 rotate-12 border-2 border-black shadow-[3px_3px_0_#000] uppercase tracking-wider hidden">
                  LV. 99 MASTER
                </div>
                <div className="p5-stamp-arcana absolute bottom-2.5 left-2.5 bg-black text-white text-[10px] font-extrabold px-2.5 py-0.5 -rotate-2 border-2 border-[#e60012] uppercase tracking-wider hidden">
                  <span className="text-[#e60012]">ARCANA:</span> FOOL
                </div>
              </div>
            </div>

            {/* Integrated Minimalist Badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Badge variant="secondary" size="lg" className="avatar-chip-1">
                <span className="chip-text">Full-Stack &amp; AI</span>
              </Badge>
              <Badge variant="outline" size="lg" className="avatar-chip-2">
                <span className="chip-text">POLSUB IT</span>
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
