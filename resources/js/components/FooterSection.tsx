import { LinkIcon, MailIcon, MessageCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export interface FooterProps {
  year: string
  name: string
  whatsappUrl: string
  linktreeUrl: string
  github: string
  instagram: string
  youtube: string
  email: string
}

export function FooterSection({
  year,
  name,
  whatsappUrl,
  linktreeUrl,
  github,
  instagram,
  youtube,
  email,
}: FooterProps) {
  const quickLinks = [
    {
      title: "WhatsApp",
      href: whatsappUrl,
      external: true,
      icon: <MessageCircleIcon />,
    },
    {
      title: "Linktree",
      href: linktreeUrl,
      external: true,
      icon: <LinkIcon />,
    },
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
      title: "Email",
      href: `mailto:${email}`,
      external: false,
      icon: <MailIcon />,
    },
  ]

  return (
    <footer className="relative z-10 bg-background">
      <Separator />
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="text-center sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {year}{" "}
            <span className="font-semibold text-foreground">{name}</span>. All
            Rights Reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Built with ♥ using Laravel + Tailwind CSS + Alpine.js
          </p>
        </div>

        {/* Right: Quick Links */}
        <div className="flex items-center gap-1">
          {quickLinks.map((link) => (
            <Button
              key={link.title}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              render={
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener" : undefined}
                  title={link.title}
                  aria-label={link.title}
                />
              }
              nativeButton={false}
            >
              {link.icon}
            </Button>
          ))}
        </div>
      </div>
    </footer>
  )
}
