import { useState, type KeyboardEvent } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { ChevronDownIcon, SendIcon, XIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Message,
  MessageContent,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

export interface ChatbotProps {
  email: string
  maxMessages: number
  avatarUrl: string
}

interface ChatMessageItem {
  id: string
  role: "user" | "ai"
  text: string
}

const SUGGESTED_QUESTIONS = [
  "Apa proyek terbaikmu?",
  "Apakah kamu open to freelance?",
  "Tech stack apa yang kamu kuasai?",
] as const

declare global {
  interface Window {
    Persona5?: {
      activate: () => void
    }
  }
}

function getSmartFallback(message: string): string {
  const q = message.toLowerCase()

  if (
    q.includes("persona 5") ||
    q === "persona5" ||
    q.includes("persona five")
  ) {
    window.setTimeout(() => window.Persona5?.activate(), 600)
    return '🃏 **EASTER EGG DISCOVERED!**\n\n*"I am thou... thou art I..."*\n\nTheme **PERSONA 5** telah diaktifkan! Portofolio ini sekarang memiliki jiwa Phantom Thieves.\n\n★ *Take Your Heart* ★\n\nKamu bisa menonaktifkan tema ini kapan saja dengan tombol ★ di pojok kanan bawah, atau cukup **refresh halaman** untuk kembali ke mode semula (Night / Cerah).'
  }
  if (
    q.includes("prestasi") ||
    q.includes("kejuaraan") ||
    q.includes("juara") ||
    q.includes("lomba") ||
    q.includes("menang") ||
    q.includes("award") ||
    q.includes("honor")
  ) {
    return "Berikut adalah 4 prestasi & kejuaraan resmi yang diraih Alfath:\n\n🥇 **Juara 1 International Short Film** — Kompetisi AI (HMJ MI Polnes Sambas)\n🥉 **Juara 3 UI/UX Design FUSE** — Politeknik Manufaktur Bandung (POLMAN)\n🎖️ **4th Runner Up (Juara Harapan 1) Short Movie** — The 7th WinAction (Univ Widyatama & LLDIKTI IV)\n🏅 **Juara Harapan 1 Videografi** — Kesejarahan Lokal (Dinas Pendidikan Kab. Subang)\n\nAnda dapat melihat kartu trofi selengkapnya di bagian Journey / Roadmap!"
  }
  if (
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("karya") ||
    q.includes("portfolio") ||
    q.includes("portofolio") ||
    q.includes("aplikasi")
  ) {
    return "Berikut adalah beberapa proyek utama Alfath:\n\n1. 🦩 **Ostrich Smart Hub** — Sistem manajemen tiket & satwa Mini Zoo berbasis Laravel, MySQL, dan otomatisasi alur kerja n8n.\n2. 📷 **Meme Reaction Virtual Camera** — Virtual camera Python berbasis deep learning & computer vision real-time.\n3. 🚚 **Vertex Logistics Smart System** — Konsep purwarupa UI/UX Figma untuk sistem logistik cerdas.\n4. 📊 **Sistem Retribusi Pasar Kalijati** — Aplikasi pencatatan retribusi pasar desa berbasis Excel VBA & Macros.\n\nKlik kartu proyek di bagian Projects untuk membuka pratinjau interaktif!"
  }
  if (
    q.includes("skill") ||
    q.includes("keahlian") ||
    q.includes("bahasa") ||
    q.includes("stack") ||
    q.includes("teknologi") ||
    q.includes("kuasai") ||
    q.includes("tech")
  ) {
    return "Keahlian utama Alfath meliputi:\n\n• **Hard Skills:** Web Dev (Laravel, PHP, Tailwind CSS, Alpine.js), Database (MySQL, SQLite), UI/UX Design (Figma), Otomasi Alur Kerja (n8n), Excel VBA & Macros.\n• **Soft Skills:** Kepemimpinan, Analisis, Kerja Sama Tim, Komunikasi Efektif, Pemecahan Masalah.\n• **Bahasa:** Indonesia (Bahasa Ibu), Inggris (Tingkat Pemula)."
  }
  if (
    q.includes("kuliah") ||
    q.includes("kampus") ||
    q.includes("pendidikan") ||
    q.includes("jurusan") ||
    q.includes("polsub") ||
    q.includes("sekolah") ||
    q.includes("almamater") ||
    q.includes("sma")
  ) {
    return "Riwayat pendidikan resmi Alfath:\n\n🎓 **Politeknik Negeri Subang (POLSUB)** — D3 Sistem Informasi (2024 – Sekarang)\n🏫 **SMAN 2 Subang** — Jurusan MIPA (2021 – 2024)\n\nFokus akademik Alfath berpusat pada rekayasa web, arsitektur database, dan otomatisasi alur kerja."
  }
  if (
    q.includes("bem") ||
    q.includes("organisasi") ||
    q.includes("menteri") ||
    q.includes("pengalaman") ||
    q.includes("experience") ||
    q.includes("project day") ||
    q.includes("pradipa")
  ) {
    return "Pengalaman kepemimpinan & organisasi Alfath:\n\n• **Menteri Publikasi & Dokumentasi BEM POLSUB (2025–2026)** — Memimpin tim media dalam mengelola identitas visual dan menginisiasi program konten kreatif digital *'Dwibulanan Pradipa'*.\n• **Panitia Pelaksana Subang Project Day (2025)** — Divisi Publikasi & Dokumentasi pameran karya inovasi teknologi mahasiswa."
  }
  if (
    q.includes("kerja") ||
    q.includes("freelance") ||
    q.includes("hire") ||
    q.includes("open") ||
    q.includes("tersedia") ||
    q.includes("magang") ||
    q.includes("intern") ||
    q.includes("kontrak")
  ) {
    return "Ya, Alfath saat ini **Open to Collaboration, Freelance, & Projects**! Siap membantu kebutuhan Web Development (Laravel), Otomasi (n8n/VBA), maupun UI/UX Design (Figma). Hubungi WhatsApp di **+62 895-3745-17121** atau email di **alfathnoor11@gmail.com**."
  }
  if (
    q.includes("kontak") ||
    q.includes("email") ||
    q.includes("instagram") ||
    q.includes("hubungi") ||
    q.includes("contact") ||
    q.includes("wa") ||
    q.includes("whatsapp") ||
    q.includes("sosmed") ||
    q.includes("linktree") ||
    q.includes("telepon")
  ) {
    return "Hubungi Alfath langsung melalui:\n\n💬 **WhatsApp:** +62 895-3745-17121 (https://wa.me/62895374517121)\n🌲 **Linktree:** https://linktr.ee/alfathnoor11\n📧 **Email:** alfathnoor11@gmail.com\n📱 **Instagram:** @fathz_19\n💻 **GitHub:** https://github.com/AlfathNH"
  }
  if (
    q.includes("meme") ||
    q.includes("camera") ||
    q.includes("kamera") ||
    q.includes("virtual")
  ) {
    return "Proyek **Meme Reaction Virtual Camera** dibuat menggunakan Python & Computer Vision. Aplikasi ini menangkap ekspresi wajah secara live dan menampilkan reaksi meme yang cocok sebagai input virtual camera untuk OBS / Zoom / Google Meet!\n\nLink repo: https://github.com/AlfathNH/Meme-Reaction-Virtual-Camera"
  }
  if (
    q.includes("halo") ||
    q.includes("hai") ||
    q.includes("hi") ||
    q.includes("pagi") ||
    q.includes("siang") ||
    q.includes("malam") ||
    q.includes("assalam")
  ) {
    return "Halo! Senang menyapa Anda. Saya asisten cerdas portofolio Alfath. Anda bisa bertanya tentang kejuaraan/prestasi, proyek (Ostrich Smart Hub, Virtual Camera), riwayat BEM POLSUB, atau kontak WhatsApp Alfath!"
  }

  return "Terima kasih atas pertanyaannya! Saya asisten virtual portofolio Alfath Noorislami. Untuk kerja sama atau diskusi lebih lanjut, hubungi WhatsApp di **+62 895-3745-17121** atau email di **alfathnoor11@gmail.com**."
}

export function ChatbotWidget({
  email,
  maxMessages,
  avatarUrl,
}: ChatbotProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const [messages, setMessages] = useState<ChatMessageItem[]>([])
  const [userInput, setUserInput] = useState("")

  const rateLimited = messageCount >= maxMessages
  const canSend = userInput.trim().length > 0 && !loading && !rateLimited

  const sendMessage = async (overrideText?: string) => {
    const rawText = (overrideText ?? userInput).trim()
    if (!rawText || loading || rateLimited) return

    if (!overrideText) {
      setUserInput("")
    }

    const userMsg: ChatMessageItem = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: "user",
      text: rawText,
    }

    setMessages((prev) => [...prev, userMsg])
    setMessageCount((prev) => prev + 1)
    setLoading(true)

    try {
      const csrfEl = document.querySelector<HTMLMetaElement>(
        'meta[name="csrf-token"]'
      )
      const csrfToken = csrfEl ? csrfEl.content : ""
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify({ message: rawText }),
      })

      if (res.ok) {
        const data = (await res.json()) as { response?: string }
        if (data?.response) {
          setMessages((prev) => [
            ...prev,
            {
              id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              role: "ai",
              text: data.response as string,
            },
          ])
          return
        }
      }
      throw new Error("API unavailable")
    } catch {
      const fallbackReply = getSmartFallback(rawText)
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: "ai",
          text: fallbackReply,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      void sendMessage()
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <Card
                id="chatbot-panel"
                className="w-80 sm:w-96 h-[460px] py-0 gap-0 shadow-lg"
              >
                {/* Header */}
                <CardHeader
                  id="chatbot-header"
                  className="border-b border-border py-3.5 bg-card"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={avatarUrl}
                        alt="Alfath's AI Mascot"
                        className="object-contain bg-background p-0.5"
                      />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-sm font-semibold">
                        Alfath&apos;s AI Assistant
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Ask me anything about Alfath!
                      </CardDescription>
                    </div>
                  </div>
                  <CardAction>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setOpen(false)}
                      aria-label="Close chat"
                    >
                      <XIcon />
                    </Button>
                  </CardAction>
                </CardHeader>

                {/* Messages Thread */}
                <MessageScrollerProvider autoScroll>
                  <MessageScroller className="flex-1 min-h-0">
                    <MessageScrollerViewport className="p-4">
                      <MessageScrollerContent className="gap-3">
                        {messages.length === 0 && (
                          <MessageScrollerItem messageId="welcome">
                            <Message align="start">
                              <MessageContent>
                                <Bubble variant="muted" align="start">
                                  <BubbleContent>
                                    Hi! I&apos;m Alfath&apos;s AI assistant. You
                                    can ask me about his projects, skills, or
                                    availability. How can I help?
                                  </BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MessageScrollerItem>
                        )}

                        {messages.map((msg) => (
                          <MessageScrollerItem
                            key={msg.id}
                            messageId={msg.id}
                            scrollAnchor={msg.role === "user"}
                          >
                            <Message
                              align={msg.role === "user" ? "end" : "start"}
                            >
                              <MessageContent>
                                <Bubble
                                  variant={
                                    msg.role === "user" ? "default" : "muted"
                                  }
                                  align={msg.role === "user" ? "end" : "start"}
                                >
                                  <BubbleContent className="whitespace-pre-line">
                                    {msg.text}
                                  </BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MessageScrollerItem>
                        ))}

                        {loading && (
                          <MessageScrollerItem messageId="loading">
                            <Message align="start">
                              <MessageContent>
                                <Bubble variant="muted" align="start">
                                  <BubbleContent>
                                    <span className="shimmer text-xs text-muted-foreground">
                                      Thinking...
                                    </span>
                                  </BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MessageScrollerItem>
                        )}

                        {rateLimited && (
                          <MessageScrollerItem messageId="rate-limit">
                            <p className="text-center text-xs text-muted-foreground pt-2">
                              You&apos;ve reached the message limit. Please{" "}
                              <a
                                href={`mailto:${email}`}
                                className="underline text-foreground"
                              >
                                email directly
                              </a>{" "}
                              for more.
                            </p>
                          </MessageScrollerItem>
                        )}
                      </MessageScrollerContent>
                    </MessageScrollerViewport>
                    <MessageScrollerButton />
                  </MessageScroller>
                </MessageScrollerProvider>

                {/* Suggested Questions */}
                {messages.length === 0 && (
                  <div className="px-4 pb-3 flex flex-col gap-2">
                    <div className="text-xs text-muted-foreground">
                      Suggested questions:
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <Button
                          key={q}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => void sendMessage(q)}
                          className="justify-start h-auto py-2 px-3 text-xs font-normal text-left whitespace-normal"
                        >
                          {q}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Footer */}
                <CardFooter className="flex-col items-stretch gap-2 border-t border-border p-3 bg-card">
                  <InputGroup>
                    <InputGroupTextarea
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      disabled={rateLimited || loading}
                      placeholder="Ask me about Alfath..."
                      rows={1}
                      className="min-h-9 max-h-24 text-sm"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        type="button"
                        variant="default"
                        size="icon-sm"
                        disabled={!canSend}
                        onClick={() => void sendMessage()}
                        aria-label="Send message"
                      >
                        <SendIcon />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground px-0.5">
                    <span>Enter to send · Shift+Enter for new line</span>
                    <span>
                      {messageCount}/{maxMessages} msgs
                    </span>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            onClick={() => setOpen((prev) => !prev)}
            title={open ? "Close chat" : "Ask AI about Alfath"}
            aria-label={open ? "Close chat" : "Ask AI about Alfath"}
            className="size-12 rounded-full shadow-md bg-background"
          >
            {open ? (
              <ChevronDownIcon />
            ) : (
              <Avatar size="default">
                <AvatarImage
                  src={avatarUrl}
                  alt="OwO"
                  className="object-contain bg-background p-0.5"
                />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            )}
          </Button>
        </motion.div>
      </div>
    </MotionConfig>
  )
}
