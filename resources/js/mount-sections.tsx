import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { HeroSection, type HeroProps } from "@/components/HeroSection"
import { Navbar } from "@/components/Navbar"

function parseHeroProps(): HeroProps | null {
  const el = document.getElementById("portfolio-hero-props")
  if (!el?.textContent) return null

  try {
    return JSON.parse(el.textContent) as HeroProps
  } catch {
    return null
  }
}

export function mountPortfolioSections(): void {
  const navbarRoot = document.getElementById("navbar-root")
  if (navbarRoot) {
    createRoot(navbarRoot).render(
      <StrictMode>
        <Navbar />
      </StrictMode>
    )
  }

  const heroRoot = document.getElementById("hero-root")
  const heroProps = parseHeroProps()
  if (heroRoot && heroProps) {
    createRoot(heroRoot).render(
      <StrictMode>
        <HeroSection {...heroProps} />
      </StrictMode>
    )
  }
}
