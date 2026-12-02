import { StrictMode, type ReactNode } from "react"
import { createRoot } from "react-dom/client"

import { AboutSection, type AboutProps } from "@/components/AboutSection"
import { ChatbotWidget, type ChatbotProps } from "@/components/ChatbotWidget"
import { ContactSection, type ContactProps } from "@/components/ContactSection"
import { FooterSection, type FooterProps } from "@/components/FooterSection"
import { HeroSection, type HeroProps } from "@/components/HeroSection"
import { Navbar } from "@/components/Navbar"
import { ProjectsSection, type ProjectsProps } from "@/components/ProjectsSection"
import { SkillsSection, type SkillsProps } from "@/components/SkillsSection"
import { TimelineSection, type TimelineProps } from "@/components/TimelineSection"

function parseJsonProps<T>(scriptId: string): T | null {
  const el = document.getElementById(scriptId)
  if (!el?.textContent) return null

  try {
    return JSON.parse(el.textContent) as T
  } catch {
    return null
  }
}

function mountIsland(rootId: string, node: ReactNode): void {
  const root = document.getElementById(rootId)
  if (!root) return

  createRoot(root).render(<StrictMode>{node}</StrictMode>)
}

export function mountPortfolioSections(): void {
  mountIsland("navbar-root", <Navbar />)

  const heroProps = parseJsonProps<HeroProps>("portfolio-hero-props")
  if (heroProps) {
    mountIsland("hero-root", <HeroSection {...heroProps} />)
  }

  const aboutProps = parseJsonProps<AboutProps>("portfolio-about-props")
  if (aboutProps) {
    mountIsland("about-root", <AboutSection {...aboutProps} />)
  }

  const skillsProps = parseJsonProps<SkillsProps>("portfolio-skills-props")
  if (skillsProps) {
    mountIsland("skills-root", <SkillsSection {...skillsProps} />)
  }

  const projectsProps = parseJsonProps<ProjectsProps>("portfolio-projects-props")
  if (projectsProps) {
    mountIsland("projects-root", <ProjectsSection {...projectsProps} />)
  }

  const timelineProps = parseJsonProps<TimelineProps>("portfolio-timeline-props")
  if (timelineProps) {
    mountIsland("timeline-root", <TimelineSection {...timelineProps} />)
  }

  const contactProps = parseJsonProps<ContactProps>("portfolio-contact-props")
  if (contactProps) {
    mountIsland("contact-root", <ContactSection {...contactProps} />)
  }

  const footerProps = parseJsonProps<FooterProps>("portfolio-footer-props")
  if (footerProps) {
    mountIsland("footer-root", <FooterSection {...footerProps} />)
  }

  const chatbotProps = parseJsonProps<ChatbotProps>("portfolio-chatbot-props")
  if (chatbotProps) {
    mountIsland("chatbot-root", <ChatbotWidget {...chatbotProps} />)
  }
}
