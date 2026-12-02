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
      <motion.header
        ref={headerRef}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-3 z-50 px-4 sm:px-6 w-full max-w-6xl mx-auto"
      >
        <nav
          id="navbar"
          aria-label="Primary Navigation"
          className={cn(
            "rounded-xl border border-border bg-background/85 backdrop-blur-md px-4 sm:px-5 h-14 flex items-center justify-between gap-4 transition-shadow duration-200",
            scrolled && "shadow-sm"
          )}
        >
          {/* Brand / Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground no-underline z-50 select-none"
          >
            <span className="size-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
              A
            </span>
            <span className="flex items-center gap-1 font-semibold">
              <span className="brand-name text-foreground">Alfath</span>
              <span className="brand-suffix text-muted-foreground">NH</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.anchor}>
                <a
                  href={`#${item.anchor}`}
                  className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground no-underline transition-colors hover:text-foreground hover:bg-muted/70"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls (Theme Toggle + CTA + Hamburger) */}
          <div className="flex items-center gap-2 z-50">
            {/* Contact CTA button (Desktop) */}
            <motion.div
              className="hidden lg:inline-flex"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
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
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleToggleTheme}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </Button>

            {/* Hamburger Button (Mobile) */}
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden"
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </Button>
          </div>
        </nav>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="md:hidden mt-2 p-3 rounded-xl bg-background/95 backdrop-blur-md border border-border shadow-md flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.anchor}
                  href={`#${item.anchor}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center px-3 min-h-11 text-sm font-medium text-foreground rounded-md hover:bg-muted transition-colors no-underline"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 border-t border-border mt-1">
                <Button
                  size="lg"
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
      </motion.header>
    </MotionConfig>
  )
}
