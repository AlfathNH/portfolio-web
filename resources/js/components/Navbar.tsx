import { useEffect, useRef, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { anchor: "home", label: "Home" },
  { anchor: "about", label: "About" },
  { anchor: "skills", label: "Skills" },
  { anchor: "projects", label: "Projects" },
  { anchor: "timeline", label: "Journey" },
  { anchor: "contact", label: "Contact" },
] as const

const navSpring = {
  type: "spring",
  stiffness: 420,
  damping: 26,
  mass: 0.6,
} as const

declare global {
  interface Window {
    ThemeManager?: {
      toggle: () => void
    }
    Alpine?: {
      store: (name: string) => { dark?: boolean } | undefined
    }
  }
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true
  )

  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }
    syncTheme()
    window.addEventListener("portfolio-theme-change", syncTheme)
    return () => window.removeEventListener("portfolio-theme-change", syncTheme)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])

  const handleToggleTheme = () => {
    if (window.ThemeManager) {
      window.ThemeManager.toggle()
    } else {
      const nextDark = !document.documentElement.classList.contains("dark")
      document.documentElement.classList.toggle("dark", nextDark)
      localStorage.setItem("portfolio_theme", nextDark ? "dark" : "light")
    }
    const nextDark = document.documentElement.classList.contains("dark")
    setIsDark(nextDark)
    if (window.Alpine?.store) {
      const themeStore = window.Alpine.store("theme")
      if (themeStore) {
        themeStore.dark = nextDark
      }
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 w-full max-w-6xl mx-auto transition-all duration-300"
      >
        <nav
          id="navbar"
          aria-label="Primary Navigation"
          className={cn(
            "glass-pill rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 transition-all duration-300",
            scrolled && "shadow-md"
          )}
        >
          {/* Brand / Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={navSpring}
            className="group flex items-center gap-2.5 text-sm sm:text-base font-bold tracking-tight text-foreground no-underline z-50 select-none"
          >
            <motion.span
              whileHover={{ rotate: -6, scale: 1.08 }}
              transition={navSpring}
              className="size-8 rounded-xl bg-gradient-to-br from-primary-600 via-primary-500 to-cyan-400 flex items-center justify-center text-white text-xs font-black shadow-md shadow-primary-600/30"
            >
              A
            </motion.span>
            <div className="flex items-center gap-1 font-extrabold">
              <span className="text-gradient">Alfath</span>
              <span className="brand-suffix text-foreground">NH</span>
            </div>
          </motion.a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-1.5 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.anchor}>
                <motion.a
                  href={`#${item.anchor}`}
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  transition={navSpring}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground no-underline transition-colors hover:text-accent-foreground hover:bg-accent/70"
                >
                  {item.label}
                </motion.a>
              </li>
            ))}
          </ul>

          {/* Right Controls (Theme Toggle + CTA + Hamburger) */}
          <div className="flex items-center gap-2 sm:gap-2.5 z-50">
            {/* Contact CTA button (Desktop) */}
            <motion.div
              className="hidden lg:inline-flex"
              whileHover={{ y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={navSpring}
            >
              <Button
                size="sm"
                render={<a href="#contact" className="no-underline" />}
                nativeButton={false}
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Dark Mode Toggle */}
            <motion.div
              className="inline-flex"
              whileHover={{ y: -1.5, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={navSpring}
            >
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                onClick={handleToggleTheme}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle theme"
                className="rounded-xl"
              >
                {isDark ? (
                  <SunIcon className="text-amber-400" />
                ) : (
                  <MoonIcon />
                )}
              </Button>
            </motion.div>

            {/* Hamburger Button (Mobile - min 44px touch target) */}
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden size-11 rounded-xl"
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </Button>
          </div>
        </nav>

        {/* Mobile Drawer Menu (Mobile-First with >= 44px tap targets) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className="md:hidden mt-2 p-4 rounded-2xl glass-pill shadow-2xl border border-border flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <motion.a
                  key={item.anchor}
                  href={`#${item.anchor}`}
                  onClick={() => setMenuOpen(false)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={navSpring}
                  className="flex items-center px-4 min-h-[44px] text-base font-semibold text-foreground rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors no-underline"
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="pt-2 border-t border-border mt-1">
                <Button
                  size="xl"
                  className="w-full"
                  render={
                    <a
                      href="#contact"
                      onClick={() => setMenuOpen(false)}
                      className="no-underline"
                    />
                  }
                  nativeButton={false}
                >
                  Get In Touch
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  )
}
