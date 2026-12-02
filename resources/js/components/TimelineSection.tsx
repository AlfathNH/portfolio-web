import { useMemo, useState } from "react"
import { MotionConfig, motion } from "motion/react"
import {
  AwardIcon,
  BriefcaseIcon,
  Building2Icon,
  CameraIcon,
  CompassIcon,
  GraduationCapIcon,
  TrophyIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface AwardItem {
  rank: string
  badge: string
  title: string
  competition: string
  organizer: string
  level: string
  color: string
  icon: string
  year: string
}

export interface TimelineEntryItem {
  id: number
  type: string
  title: string
  institution: string
  description: string | null
  image_url: string | null
  period: string
  is_current: boolean
}

export interface TimelineProps {
  awards: AwardItem[]
  timeline: TimelineEntryItem[]
}

const TYPE_TABS = [
  { key: "all", label: "All" },
  { key: "education", label: "Education" },
  { key: "achievement", label: "Achievements" },
  { key: "organization", label: "Organization" },
  { key: "internship", label: "Experience" },
] as const

const TYPE_ICON_MAP: Record<string, React.ReactNode> = {
  education: <GraduationCapIcon className="size-4" />,
  achievement: <AwardIcon className="size-4" />,
  organization: <Building2Icon className="size-4" />,
  internship: <BriefcaseIcon className="size-4" />,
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

export function TimelineSection({ awards, timeline }: TimelineProps) {
  const [activeType, setActiveType] = useState<string>("all")

  const filteredEntries = useMemo(() => {
    if (activeType === "all") return timeline
    return timeline.filter((entry) => entry.type === activeType)
  }, [timeline, activeType])

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="timeline"
        className="relative z-10 border-y border-border bg-muted/30"
      >
        <div className="section-inner">
          {/* Header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="text-center mb-12"
          >
            <div className="mb-3 flex justify-center">
              <Badge variant="outline" size="lg">
                Journey
              </Badge>
            </div>
            <h2 className="section-title">
              Career &amp; Education
              <br />
              <span>Roadmap</span>
            </h2>
            <p className="section-desc mx-auto">
              Educational milestones, competitive awards, student leadership,
              and real-world project experience.
            </p>
          </motion.div>

          {/* Honors & Awards Spotlight */}
          {awards.length > 0 && (
            <motion.div
              id="awards-spotlight"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="mb-14"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="size-9 rounded-md bg-background border border-border flex items-center justify-center text-foreground shrink-0">
                    <TrophyIcon className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">
                      Honors &amp; Championships
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Prestasi kejuaraan resmi skala Internasional, Nasional, dan
                      Regional
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="hidden sm:inline-flex">
                  4 Verified Awards
                </Badge>
              </div>

              <Separator className="mb-6" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {awards.map((award) => (
                  <Card
                    key={award.title}
                    size="sm"
                    className="justify-between"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <Badge variant="secondary">{award.badge}</Badge>
                        <span className="text-xs font-mono text-muted-foreground">
                          {award.year}
                        </span>
                      </div>
                      <CardTitle className="text-sm font-semibold leading-snug">
                        {award.title}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {award.competition}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="border-t border-border pt-3 text-[11px] text-muted-foreground">
                      <span className="truncate" title={award.organizer}>
                        {award.organizer}
                      </span>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Filter Tabs */}
          <div className="flex justify-center mb-10 overflow-x-auto">
            <Tabs value={activeType} onValueChange={setActiveType}>
              <TabsList className="flex-wrap h-auto p-1">
                {TYPE_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab.key}
                    value={tab.key}
                    className="cursor-pointer px-3 py-1.5"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Timeline Content */}
          <div className="relative pl-0">
            {/* Vertical Line */}
            <div className="absolute left-6 sm:left-8 top-4 bottom-4 w-px bg-border" />

            <div className="flex flex-col gap-6">
              {filteredEntries.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  transition={{ delay: idx * 0.03 }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Node Dot */}
                  <div className="absolute left-6 sm:left-8 top-5 -translate-x-1/2 z-10 size-8 rounded-full border border-border bg-background flex items-center justify-center text-muted-foreground">
                    {TYPE_ICON_MAP[entry.type] ?? (
                      <CompassIcon className="size-4" />
                    )}
                  </div>

                  {/* Entry Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base font-semibold leading-snug">
                        {entry.title}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm">
                        {entry.institution}
                      </CardDescription>
                      <CardAction className="flex flex-col items-end gap-1.5">
                        <Badge variant="outline" className="font-mono">
                          {entry.period}
                        </Badge>
                        {entry.is_current && (
                          <Badge variant="secondary">Current</Badge>
                        )}
                      </CardAction>
                    </CardHeader>

                    {(entry.description || entry.image_url) && (
                      <CardContent>
                        {entry.description && (
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {entry.description}
                          </p>
                        )}

                        {entry.image_url && (
                          <div className="pt-1">
                            <div className="inline-flex items-center gap-3 p-2 pr-4 rounded-lg bg-muted/50 border border-border">
                              <div className="relative size-12 rounded-md overflow-hidden shrink-0 border border-border">
                                <img
                                  src={entry.image_url}
                                  alt={entry.title}
                                  className="size-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-xs font-medium text-foreground flex items-center gap-1.5">
                                  <CameraIcon className="size-3.5 text-muted-foreground" />
                                  <span>Dokumentasi Kegiatan</span>
                                </span>
                                <span className="text-[11px] text-muted-foreground mt-0.5">
                                  Dokumentasi saat bertugas di{" "}
                                  {entry.institution}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}

              {/* Future Node */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                className="relative pl-14 sm:pl-20"
              >
                <div className="absolute left-6 sm:left-8 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 size-3 rounded-full border border-border bg-background" />
                <Card
                  size="sm"
                  className="border-dashed ring-0 border border-border bg-background/60 text-center"
                >
                  <CardContent className="text-xs text-muted-foreground font-medium">
                    Next chapter — still writing...
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
