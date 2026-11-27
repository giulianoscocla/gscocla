export interface WorkItem {
  readonly id: string
  readonly title: string
  readonly date: string
  readonly url?: string
  readonly description: string
}

export interface ExperienceItem {
  readonly id: string
  readonly company: string
  readonly role: string
  readonly period: string
}

export interface SocialLink {
  readonly id: string
  readonly label: string
  readonly href: string
}

export const BOOKING_URL = "https://calendar.app.google/hdpamHjkKdaxJopM6"

export const profile = {
  name: "Giuliano Scognamiglio",
  role: "Software Engineer, AI",
  location: "Uruguay",
  intro:
    "I am a software engineer in Uruguay. I work on AI and agent systems at Abstracta, and spend a lot of my free time building small tools and prototypes to learn how things work.",
  email: "giuliano.scocla@gmail.com",
  calendarHref:
    BOOKING_URL || "mailto:giuliano.scocla@gmail.com?subject=30%20minute%20chat",
  work: [
    {
      id: "tres-cruces",
      title: "Tres Cruces Voice Kiosk",
      date: "Aug 2026",
      description:
        "Real-time voice kiosk in production at Uruguay's main bus terminal and shopping mall. Built with Eve and Gemini Live, handling around 200 conversations a day connected to live bus schedules, routes, and mall services.",
    },
    {
      id: "reyes",
      title: "Reyes",
      date: "Oct 2026",
      url: "https://reyesrefrigeracion.com.uy",
      description:
        "Voice and chat dispatch agent for a local refrigeration company, built on Eve and GPT-Live. Customers book technicians in conversation, with live order updates and code guardrails on prices and arrival times.",
    },
    {
      id: "desvelo",
      title: "Desvelo",
      date: "Nov 2026",
      url: "https://github.com/giulianoscocla/desvelo",
      description:
        "Native Swift macOS menu bar app and CLI that keeps your Mac awake even with the lid closed, with a crash-safe sleep watcher and a JSON interface for scripts and agents.",
    },
  ] satisfies readonly WorkItem[],
  experience: [
    {
      id: "abstracta-ai",
      company: "Abstracta",
      role: "Software Engineer, AI",
      period: "Jan 2026 to now",
    },
    {
      id: "abstracta-qa",
      company: "Abstracta",
      role: "QA Automation Engineer",
      period: "Oct 2024 to Dec 2025",
    },
    {
      id: "tcs",
      company: "TCS",
      role: "Application Support Engineer",
      period: "Apr 2022 to Jun 2024",
    },
  ] satisfies readonly ExperienceItem[],
  links: [
    { id: "x", label: "X", href: "https://x.com/giuliano_scocla" },
    { id: "github", label: "GitHub", href: "https://github.com/giulianoscocla" },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/giuliano-scocla",
    },
  ] satisfies readonly SocialLink[],
} as const

export function formatLlmsTxt(): string {
  const workLines = profile.work.map((item) => {
    const title = item.url ? `[${item.title}](${item.url})` : item.title
    return `- ${title} (${item.date}): ${item.description}`
  })

  const expLines = profile.experience.map(
    (item) => `- ${item.company}, ${item.role} (${item.period})`,
  )

  const contactLines = [
    ...(BOOKING_URL ? [`- Calendar (30 min): ${BOOKING_URL}`] : []),
    `- Email: ${profile.email}`,
    ...profile.links.map((link) => `- ${link.label}: ${link.href}`),
  ]

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.role} based in ${profile.location}.`,
    "",
    profile.intro,
    "",
    "## Work",
    ...workLines,
    "",
    "## Experience",
    ...expLines,
    "",
    "## Contact",
    ...contactLines,
    "",
  ].join("\n")
}
