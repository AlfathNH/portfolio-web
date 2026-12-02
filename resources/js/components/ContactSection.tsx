import { useState, type FormEvent } from "react"
import { MotionConfig, motion } from "motion/react"
import {
  LinkIcon,
  Loader2Icon,
  MailIcon,
  MessageCircleIcon,
  SendIcon,
} from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export interface ContactProps {
  whatsappUrl: string
  linktree: string
  linktreeUrl: string
  github: string
  instagram: string
  youtube: string
  email: string
}

const fadeInUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} as const

export function ContactSection({
  whatsappUrl,
  linktree,
  linktreeUrl,
  github,
  instagram,
  youtube,
  email,
}: ContactProps) {
  const [name, setName] = useState("")
  const [senderEmail, setSenderEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const channels = [
    {
      id: "contact-whatsapp",
      label: "WhatsApp",
      value: "+62 895-3745",
      href: whatsappUrl,
      external: true,
      icon: <MessageCircleIcon className="size-5" />,
    },
    {
      id: "contact-linktree",
      label: "Linktree",
      value: `@${linktree}`,
      href: linktreeUrl,
      external: true,
      icon: <LinkIcon className="size-5" />,
    },
    {
      id: "contact-github",
      label: "GitHub",
      value: `@${github}`,
      href: `https://github.com/${github}`,
      external: true,
      icon: (
        <svg
          className="size-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      id: "contact-instagram",
      label: "Instagram",
      value: `@${instagram}`,
      href: `https://instagram.com/${instagram}`,
      external: true,
      icon: (
        <svg
          className="size-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      id: "contact-youtube",
      label: "YouTube",
      value: `@${youtube}`,
      href: `https://youtube.com/@${youtube}`,
      external: true,
      icon: (
        <svg
          className="size-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
        </svg>
      ),
    },
    {
      id: "contact-email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      external: false,
      icon: <MailIcon className="size-5" />,
    },
  ]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name || !senderEmail || !message) return

    setLoading(true)
    setSuccess(null)
    setError(null)

    try {
      const csrfEl = document.querySelector<HTMLMetaElement>(
        "meta[name=csrf-token]"
      )
      const csrfToken = csrfEl ? csrfEl.content : ""
      const res = await fetch("/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          message,
        }),
      })

      if (res.ok) {
        const data = (await res.json()) as {
          success?: boolean
          message?: string
        }
        if (data.success) {
          setSuccess(data.message ?? "Message sent successfully.")
          setName("")
          setSenderEmail("")
          setMessage("")
          return
        }
      }
      throw new Error("Static fallback")
    } catch {
      const subject = encodeURIComponent(`Pesan dari Portfolio: ${name}`)
      const body = encodeURIComponent(
        `Nama: ${name}\nEmail: ${senderEmail}\n\nPesan:\n${message}`
      )
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
      setSuccess(
        `Membuka aplikasi email Anda... Atau kirim langsung ke ${email}`
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="relative z-10">
        <div className="section-inner text-center">
          {/* Header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="mb-12"
          >
            <div className="mb-3 flex justify-center">
              <Badge variant="outline" size="lg">
                Contact
              </Badge>
            </div>
            <h2 className="section-title">Let&apos;s work together</h2>
            <p className="section-desc mx-auto mb-0">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision. Feel free to reach out
              through any channel below!
            </p>
          </motion.div>

          {/* Social Links Grid (6 Channels) */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-12"
          >
            {channels.map((ch) => (
              <a
                key={ch.id}
                id={ch.id}
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener" : undefined}
                className="no-underline group"
              >
                <Card
                  size="sm"
                  className="h-full items-center text-center transition-colors hover:bg-muted/50"
                >
                  <CardContent className="items-center gap-2 py-1">
                    <div className="size-10 rounded-lg bg-muted border border-border flex items-center justify-center text-foreground">
                      {ch.icon}
                    </div>
                    <strong className="text-sm font-semibold text-foreground">
                      {ch.label}
                    </strong>
                    <span className="text-xs text-muted-foreground truncate max-w-full">
                      {ch.value}
                    </span>
                  </CardContent>
                </Card>
              </a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="max-w-xl mx-auto text-left"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Send a Message
                </CardTitle>
                <CardDescription className="text-xs">
                  Drop me a message and I&apos;ll get back to you within 24
                  hours.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <FieldGroup className="gap-4">
                    <Field>
                      <FieldLabel htmlFor="contact-name">Your Name</FieldLabel>
                      <Input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="e.g. Budi Santoso"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="contact-email-input">
                        Email Address
                      </FieldLabel>
                      <Input
                        id="contact-email-input"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        required
                        placeholder="budi@example.com"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                      <Textarea
                        id="contact-message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={4}
                        placeholder="Tell me about your project or opportunity..."
                      />
                    </Field>
                  </FieldGroup>

                  {success && (
                    <Alert>
                      <AlertDescription>{success}</AlertDescription>
                    </Alert>
                  )}

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2Icon
                          data-icon="inline-start"
                          className="animate-spin"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <SendIcon data-icon="inline-start" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
