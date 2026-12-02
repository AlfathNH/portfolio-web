import { useState } from "react"
import { MotionConfig, motion } from "motion/react"
import {
  GraduationCapIcon,
  MapPinIcon,
  MessageCircleIcon,
  TrophyIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface AboutProps {
  name: string
  location: string
  phone: string
  whatsappUrl: string
  stats: {
    projects_built: number
    awards_won: number
    years_study: number
    total_skills: number
  }
  photos: {
    almamater: string
    project_day: string
    casual: string
  }
}

type PhotoKey = "almamater" | "project_day" | "casual"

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

export function AboutSection({
  name,
  location,
  phone,
  whatsappUrl,
  stats,
  photos,
}: AboutProps) {
  const [activePhoto, setActivePhoto] = useState<PhotoKey>("almamater")

  const photoMeta: Record<
    PhotoKey,
    {
      src: string
      title: string
      caption: string
      badge: string
      objectPosition: string
      tabTitle: string
      tabSub: string
    }
  > = {
    almamater: {
      src: photos.almamater,
      title: "Menteri Pubdok BEM POLSUB",
      caption: "Badan Eksekutif Mahasiswa · Departemen Kominfo",
      badge: "Campus Leadership",
      objectPosition: "center 20%",
      tabTitle: "BEM Pubdok",
      tabSub: "Almamater",
    },
    project_day: {
      src: photos.project_day,
      title: "Panitia Subang Project Day",
      caption: "Dokumentasi & Pameran Karya Inovasi Teknologi",
      badge: "Innovation & Community",
      objectPosition: "center 95%",
      tabTitle: "Project Day",
      tabSub: "Panitia",
    },
    casual: {
      src: photos.casual,
      title: "Creative Energy",
      caption: "Beyond the Code · Authentic Perspective",
      badge: "Real Life Focus",
      objectPosition: "center 20%",
      tabTitle: "Casual",
      tabSub: "Real Life",
    },
  }

  const currentPhoto = photoMeta[activePhoto]

  const statItems = [
    { value: `${stats.projects_built}+`, label: "Featured Projects" },
    { value: `${stats.awards_won}`, label: "Awards & Honors" },
    { value: `${stats.total_skills}+`, label: "Skills & Tools" },
    { value: `${stats.years_study}`, label: "Years at POLSUB" },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative z-10">
        <div className="section-inner grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Narrative & Metrics */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="mb-3">
              <Badge variant="outline" size="lg">
                About Me
              </Badge>
            </div>

            <h2 className="section-title">
              Turning Ideas into <br className="hidden sm:inline" />
              <span>Impactful Reality</span>
            </h2>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
              I am a 2nd-year Information Systems student at{" "}
              <strong className="text-foreground font-semibold">
                Politeknik Negeri Subang (POLSUB)
              </strong>
              . My focus centers on web engineering (Laravel &amp; PHP),
              database systems, human-centered UI/UX design, and workflow
              automation (n8n).
            </p>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
              Active both as a software creator and student leader, I serve as{" "}
              <span className="font-semibold text-foreground">
                Menteri Publikasi &amp; Dokumentasi BEM POLSUB
              </span>{" "}
              (initiator of <em>&ldquo;Dwibulanan Pradipa&rdquo;</em>) and have
              earned multiple championships in international AI short film,
              national UI/UX, and videography.
            </p>

            {/* Quick Metadata Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <span className="size-8 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                  <MapPinIcon className="size-4" />
                </span>
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <span className="size-8 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                  <GraduationCapIcon className="size-4" />
                </span>
                <span>D3 Sistem Informasi · POLSUB</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <span className="size-8 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                  <TrophyIcon className="size-4" />
                </span>
                <a
                  href="#awards-spotlight"
                  className="hover:text-foreground font-medium transition-colors no-underline text-muted-foreground"
                >
                  4 Kejuaraan &amp; Prestasi Resmi
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <span className="size-8 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                  <MessageCircleIcon className="size-4" />
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-foreground transition-colors truncate no-underline text-muted-foreground"
                >
                  WA: {phone}
                </a>
              </div>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {statItems.map((item) => (
                <Card key={item.label} size="sm" className="text-center">
                  <CardHeader className="items-center pb-0">
                    <CardTitle className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {item.value}
                    </CardTitle>
                    <CardDescription className="text-xs font-medium">
                      {item.label}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Right: Photo Switcher */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            <Card className="overflow-hidden py-0 gap-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                <img
                  src={currentPhoto.src}
                  alt={name}
                  style={{ objectPosition: currentPhoto.objectPosition }}
                  className="size-full object-cover transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary">{currentPhoto.badge}</Badge>
                </div>
              </div>
              <CardContent className="p-4 border-t border-border bg-card">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {currentPhoto.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {currentPhoto.caption}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium shrink-0">
                    Alfath N. H.
                  </span>
                </div>
              </CardContent>
            </Card>

            <Tabs
              value={activePhoto}
              onValueChange={(value) => setActivePhoto(value as PhotoKey)}
              className="w-full"
            >
              <TabsList className="grid grid-cols-3 w-full h-auto p-1">
                {(Object.keys(photoMeta) as PhotoKey[]).map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="flex flex-col items-center py-2 h-auto cursor-pointer"
                  >
                    <span className="text-xs font-semibold">
                      {photoMeta[key].tabTitle}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-normal">
                      {photoMeta[key].tabSub}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
