import { MotionConfig, motion } from "motion/react"
import {
  Code2Icon,
  DatabaseIcon,
  PenToolIcon,
  ServerIcon,
  WrenchIcon,
  ZapIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export interface SkillItem {
  name: string
  category: string
  level: string
  level_label: string
  level_percent: number
  icon_class: string | null
  icon_url: string | null
  color: string | null
}

export interface SkillCategoryGroup {
  label: string
  items: SkillItem[]
}

export interface SkillsProps {
  skills: Record<string, SkillCategoryGroup>
}

const CATEGORY_META: Record<
  string,
  { icon: React.ReactNode; label: string; desc: string }
> = {
  frontend: {
    icon: <Code2Icon className="size-4" />,
    label: "Frontend Development",
    desc: "Responsive web interfaces, styling, and interactions",
  },
  backend: {
    icon: <ServerIcon className="size-4" />,
    label: "Backend Engineering",
    desc: "API architectures, server logic, and business workflows",
  },
  database: {
    icon: <DatabaseIcon className="size-4" />,
    label: "Database & Storage",
    desc: "Relational schemas, query optimization, and data modeling",
  },
  design: {
    icon: <PenToolIcon className="size-4" />,
    label: "UI/UX & Creative",
    desc: "Wireframing, design systems, and rapid prototyping",
  },
  tools: {
    icon: <WrenchIcon className="size-4" />,
    label: "Workflow & Automation",
    desc: "Version control, development tools, and scripting",
  },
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

export function SkillsSection({ skills }: SkillsProps) {
  const categories = Object.entries(skills)

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        className="relative z-10 border-y border-border bg-muted/30"
      >
        <div className="section-inner">
          {/* Section Header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="text-center mb-12"
          >
            <div className="mb-3 flex justify-center">
              <Badge variant="outline" size="lg">
                Tech Stack
              </Badge>
            </div>
            <h2 className="section-title">Skills &amp; Technologies</h2>
            <p className="section-desc mx-auto">
              Tools and languages I utilize across modern web development,
              backend engineering, data modeling, and user experience design.
            </p>
          </motion.div>

          {/* Skills Category Stack */}
          <div className="flex flex-col gap-6">
            {categories.map(([categoryKey, categoryData], idx) => {
              const meta = CATEGORY_META[categoryKey] ?? {
                icon: <Code2Icon className="size-4" />,
                label: categoryData.label,
                desc: "Core competencies",
              }

              return (
                <motion.div
                  key={categoryKey}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: "some" }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Card>
                    <CardHeader className="border-b border-border">
                      <div className="flex items-center gap-3">
                        <span className="size-9 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                          {meta.icon}
                        </span>
                        <div>
                          <CardTitle className="text-sm sm:text-base uppercase tracking-wider">
                            {meta.label}
                          </CardTitle>
                          <CardDescription className="text-xs hidden sm:block">
                            {meta.desc}
                          </CardDescription>
                        </div>
                      </div>
                      <CardAction>
                        <Badge variant="secondary" className="font-mono">
                          {categoryData.items.length} SKILLS
                        </Badge>
                      </CardAction>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {categoryData.items.map((skill) => (
                          <Badge
                            key={skill.name}
                            variant="outline"
                            size="md"
                            title={`${skill.name} — ${skill.level_label} (${skill.level_percent}%)`}
                            className="skill-badge-pill"
                          >
                            {skill.icon_class ? (
                              <i
                                className={`${skill.icon_class} text-sm leading-none`}
                                aria-hidden="true"
                              />
                            ) : skill.icon_url ? (
                              <img
                                src={skill.icon_url}
                                alt={skill.name}
                                className="size-4 object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <span className="size-4 rounded-sm bg-muted flex items-center justify-center text-[10px] font-bold text-foreground">
                                {skill.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                            <span className="font-medium text-foreground">
                              {skill.name}
                            </span>
                            <span className="text-muted-foreground font-normal">
                              · {skill.level_label}
                            </span>
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Always Building Banner */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="mt-8 flex justify-center"
          >
            <Card size="sm" className="max-w-xl w-full text-center">
              <CardContent className="flex flex-row items-center justify-center gap-2 text-xs text-muted-foreground">
                <ZapIcon className="size-3.5 text-foreground shrink-0" />
                <span>
                  Active Continuous Learning:{" "}
                  <strong className="text-foreground font-mono font-medium">
                    FastAPI · OpenCV Pipelines · Docker Containerization
                  </strong>
                </span>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
