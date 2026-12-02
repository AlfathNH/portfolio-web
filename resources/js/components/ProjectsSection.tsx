import { useMemo, useState } from "react"
import { MotionConfig, motion } from "motion/react"
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  FolderCodeIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface ProjectItem {
  slug: string
  title: string
  description: string
  category: string
  tech_stack: string[]
  highlights: string[]
  github_url: string | null
  image_url: string | null
  status: string
}

export interface ProjectsProps {
  projects: ProjectItem[]
  github: string
  assets: {
    memecamTelemetry: string
    vertexFigma: string
  }
}

const FILTER_TABS = [
  { key: "all", label: "All Projects" },
  { key: "ai-python", label: "AI & Vision" },
  { key: "web", label: "Web Apps" },
  { key: "uiux", label: "UI/UX Design" },
  { key: "automation", label: "Automation" },
] as const

const CATEGORY_BADGE_MAP: Record<string, string> = {
  "ai-python": "AI & Vision",
  web: "Web App",
  uiux: "UI/UX Design",
  automation: "Automation",
}

const CATEGORY_SUBHEADING_MAP: Record<string, string> = {
  "ai-python": "Python & Computer Vision",
  web: "Full-Stack Web App (Laravel)",
  uiux: "UI/UX Design System (Figma)",
  automation: "Desktop Automation (Excel VBA)",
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

const cardHoverSpring = {
  type: "spring",
  stiffness: 360,
  damping: 28,
} as const

function GitHubGlyph() {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export function ProjectsSection({ projects, github, assets }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [viewMode, setViewMode] = useState<string>("real")

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [projects, activeFilter])

  const openModal = (project: ProjectItem) => {
    setViewMode("real")
    setActiveProject(project)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="relative z-10">
        <div className="section-inner">
          {/* Section Header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="text-center mb-10"
          >
            <div className="mb-3 flex justify-center">
              <Badge variant="outline" size="lg">
                Showcase
              </Badge>
            </div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc mx-auto">
              Real-world software systems, computer vision AI pipelines, and
              interactive digital products built with practical impact.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-10 overflow-x-auto">
            <Tabs value={activeFilter} onValueChange={setActiveFilter}>
              <TabsList className="flex-wrap h-auto p-1">
                {FILTER_TABS.map((tab) => (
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

          {/* Uniform Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                whileHover={{ scale: 1.02 }}
                transition={{
                  ...cardHoverSpring,
                  opacity: { duration: 0.35, delay: idx * 0.04 },
                  y: { duration: 0.35, delay: idx * 0.04 },
                }}
                className="h-full"
              >
                <Card
                  className="h-full justify-between pt-0 cursor-pointer transition-colors hover:ring-foreground/20"
                  onClick={() => openModal(project)}
                >
                  <div className="flex flex-col gap-5">
                    {/* Project Preview Media */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                      {project.image_url ? (
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="size-full object-cover object-top"
                          loading="lazy"
                        />
                      ) : (
                        <div className="size-full flex items-center justify-center text-muted-foreground">
                          <FolderCodeIcon className="size-10" />
                        </div>
                      )}
                    </div>

                    <CardHeader>
                      <div className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground mb-1">
                        {CATEGORY_SUBHEADING_MAP[project.category] ??
                          project.category}
                      </div>
                      <CardAction>
                        <Badge variant="secondary">
                          {CATEGORY_BADGE_MAP[project.category] ??
                            project.category}
                        </Badge>
                      </CardAction>
                      <CardTitle className="text-lg sm:text-xl font-semibold tracking-tight">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3 leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      {project.highlights && project.highlights.length > 0 && (
                        <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                          {project.highlights.slice(0, 2).map((hl) => (
                            <div key={hl} className="flex items-start gap-2">
                              <CheckIcon className="size-3.5 text-foreground shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech_stack.slice(0, 4).map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="font-mono"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.tech_stack.length > 4 && (
                          <Badge variant="secondary" className="font-mono">
                            +{project.tech_stack.length - 4}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </div>

                  <div className="flex flex-col gap-4">
                    <Separator />
                    <CardFooter className="justify-between gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          openModal(project)
                        }}
                      >
                        <span>Lihat Detail &amp; Preview</span>
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>

                      {project.github_url ? (
                        <Button
                          variant="link"
                          size="sm"
                          render={
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener"
                              onClick={(e) => e.stopPropagation()}
                              id={`link-${project.slug}`}
                            />
                          }
                          nativeButton={false}
                        >
                          <GitHubGlyph />
                          <span>GitHub</span>
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Internal System
                        </span>
                      )}
                    </CardFooter>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* GitHub Profile Direct CTA */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              render={
                <a
                  href={`https://github.com/${github}`}
                  target="_blank"
                  rel="noopener"
                  className="no-underline"
                />
              }
              nativeButton={false}
            >
              <GitHubGlyph />
              <span>View All Repositories on GitHub (@{github})</span>
              <ExternalLinkIcon data-icon="inline-end" />
            </Button>
          </motion.div>
        </div>

        {/* Project Details Dialog */}
        <Dialog
          open={Boolean(activeProject)}
          onOpenChange={(open) => {
            if (!open) setActiveProject(null)
          }}
        >
          <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
            {activeProject && (
              <>
                {/* Visual Preview Banner */}
                <div className="relative h-64 sm:h-80 md:h-[420px] bg-muted border-b border-border overflow-hidden flex items-center justify-center">
                  {activeProject.slug === "memecam-virtual-camera" ? (
                    <>
                      <img
                        src={
                          viewMode === "real"
                            ? (activeProject.image_url ?? "")
                            : assets.memecamTelemetry
                        }
                        alt={
                          viewMode === "real"
                            ? "Real Webcam Capture - Meme Reaction Virtual Camera"
                            : "AI Meme Reaction Virtual Camera Telemetry Architecture"
                        }
                        className="size-full object-cover object-top"
                      />
                      <div className="absolute top-3.5 left-4 z-10">
                        <Tabs value={viewMode} onValueChange={setViewMode}>
                          <TabsList className="bg-background/90 backdrop-blur-md border border-border">
                            <TabsTrigger
                              value="real"
                              className="cursor-pointer text-xs"
                            >
                              Real Camera
                            </TabsTrigger>
                            <TabsTrigger
                              value="telemetry"
                              className="cursor-pointer text-xs"
                            >
                              Architecture
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                      </div>
                      <div className="absolute bottom-3.5 left-4">
                        <Badge
                          variant="secondary"
                          className="bg-background/90 backdrop-blur-md border border-border font-mono"
                        >
                          {viewMode === "real"
                            ? "LIVE GESTURE: Thumbs Up → Cat Thumbs-Up Meme Overlay"
                            : "ARCHITECTURE: OpenCV Pipeline & OBS Virtual Camera Nodes"}
                        </Badge>
                      </div>
                    </>
                  ) : activeProject.slug === "vertex-logistics-concept" ? (
                    <>
                      <img
                        src={
                          viewMode === "real"
                            ? (activeProject.image_url ?? "")
                            : assets.vertexFigma
                        }
                        alt={
                          viewMode === "real"
                            ? "Vertex Logistics Dashboard UI"
                            : "Vertex Logistics Figma Design System"
                        }
                        className="size-full object-contain sm:object-cover object-top"
                      />
                      <div className="absolute top-3.5 left-4 z-10">
                        <Tabs value={viewMode} onValueChange={setViewMode}>
                          <TabsList className="bg-background/90 backdrop-blur-md border border-border">
                            <TabsTrigger
                              value="real"
                              className="cursor-pointer text-xs"
                            >
                              Dashboard UI
                            </TabsTrigger>
                            <TabsTrigger
                              value="figma"
                              className="cursor-pointer text-xs"
                            >
                              Figma Canvas
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                      </div>
                      <div className="absolute bottom-3.5 left-4">
                        <Badge
                          variant="secondary"
                          className="bg-background/90 backdrop-blur-md border border-border font-mono"
                        >
                          {viewMode === "real"
                            ? "REAL UI: GatePass & Live Tracking Dashboard"
                            : "DESIGN SYSTEM: Figma Workspace & Prototyping"}
                        </Badge>
                      </div>
                    </>
                  ) : activeProject.image_url ? (
                    <>
                      <img
                        src={activeProject.image_url}
                        alt={activeProject.title}
                        className="size-full object-contain sm:object-cover object-top"
                      />
                      <div className="absolute bottom-3.5 left-4">
                        <Badge
                          variant="secondary"
                          className="bg-background/90 backdrop-blur-md border border-border font-mono"
                        >
                          Real Project UI &amp; Production Preview
                        </Badge>
                      </div>
                    </>
                  ) : (
                    <FolderCodeIcon className="size-12 text-muted-foreground" />
                  )}
                </div>

                {/* Modal Content */}
                <div className="p-6 sm:p-8 flex flex-col gap-6">
                  <DialogHeader>
                    <div className="flex items-start justify-between gap-4 pr-6">
                      <div>
                        <div className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                          {CATEGORY_SUBHEADING_MAP[activeProject.category] ??
                            activeProject.category}
                        </div>
                        <DialogTitle className="text-2xl font-bold tracking-tight">
                          {activeProject.title}
                        </DialogTitle>
                      </div>
                      <Badge variant="outline" className="uppercase shrink-0">
                        {activeProject.status}
                      </Badge>
                    </div>
                    <DialogDescription className="text-sm sm:text-base leading-relaxed pt-1">
                      {activeProject.description}
                    </DialogDescription>
                  </DialogHeader>

                  {activeProject.highlights &&
                    activeProject.highlights.length > 0 && (
                      <div className="rounded-lg border border-border bg-muted/40 p-4 flex flex-col gap-3">
                        <div className="text-xs font-semibold text-foreground uppercase tracking-wider">
                          Fitur Utama &amp; Engineering Highlights
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {activeProject.highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                            >
                              <CheckIcon className="size-4 text-foreground shrink-0 mt-0.5" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  <div className="flex flex-col gap-2">
                    <div className="text-xs font-medium text-muted-foreground">
                      Technologies Used:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech_stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="font-mono"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <DialogFooter className="sm:justify-between gap-2">
                    {activeProject.github_url ? (
                      <Button
                        size="lg"
                        render={
                          <a
                            href={activeProject.github_url}
                            target="_blank"
                            rel="noopener"
                            className="no-underline"
                          />
                        }
                        nativeButton={false}
                      >
                        <GitHubGlyph />
                        <span>View Repository on GitHub</span>
                      </Button>
                    ) : (
                      <span />
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setActiveProject(null)}
                    >
                      Tutup (Close)
                    </Button>
                  </DialogFooter>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </section>
    </MotionConfig>
  )
}
