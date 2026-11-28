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

export interface PageDoc {
  readonly slug: "about" | "contact" | "privacy"
  readonly title: string
  readonly description: string
  readonly heading: string
  readonly sections: readonly {
    readonly heading: string
    readonly paragraphs: readonly string[]
  }[]
}

export const SITE_URL = "https://gscocla.vercel.app"
export const BOOKING_URL = "https://calendar.app.google/hdpamHjkKdaxJopM6"

export const profile = {
  name: "Giuliano Scognamiglio",
  role: "Software Engineer, AI",
  location: "Uruguay",
  city: "Canelones",
  countryCode: "UY",
  intro:
    "I am a software engineer in Uruguay. I work on AI and agent systems at Abstracta, and spend a lot of my free time building small tools and prototypes to learn how things work.",
  email: "giuliano.scocla@gmail.com",
  calendarHref: BOOKING_URL,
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

export const trustPages: Record<PageDoc["slug"], PageDoc> = {
  about: {
    slug: "about",
    title: `About | ${profile.name}`,
    description:
      "Background, engineering approach, and production AI work of Giuliano Scognamiglio, Software Engineer in Uruguay.",
    heading: "About",
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "I am Giuliano Scognamiglio, a software engineer based in Canelones, Uruguay. I currently work as a Software Engineer focused on AI and agent systems at Abstracta, where I build real-time voice assistants, durable agent workflows, and architecture for engineering teams.",
          "Before moving full time into AI engineering, I worked in QA automation at Abstracta and in application support for a US bank at TCS. That path shaped how I build: I treat tracing, deterministic guardrails in code, and automated evaluation as part of the system design rather than something added after launch.",
        ],
      },
      {
        heading: "How I work",
        paragraphs: [
          "I learn fastest by shipping small, real tools and testing ideas against actual constraints. Outside of work I build native macOS utilities in Swift, experiment with real-time voice and sensor inputs, and explore agent-friendly web interfaces using TypeScript, React, Eve, and @ui-sdk/react.",
          "Everything on this site is maintained from a single typed source file that generates both the HTML pages and the Markdown documents served to AI agents via /llms.txt and content negotiation.",
        ],
      },
    ],
  },
  contact: {
    slug: "contact",
    title: `Contact | ${profile.name}`,
    description:
      "How to reach Giuliano Scognamiglio for engineering roles, AI systems consulting, or a 30-minute conversation.",
    heading: "Contact",
    sections: [
      {
        heading: "Direct ways to reach me",
        paragraphs: [
          `The fastest way to talk is to book a 30-minute slot on Google Calendar at ${BOOKING_URL}, or send an email directly to ${profile.email}. I am based in Uruguay (UTC-3) and work comfortably with remote teams across the Americas and Europe in English or Spanish.`,
          "I am always glad to talk about AI and agent engineering roles, production voice systems, evaluation harnesses, developer tools, or interesting technical problems.",
        ],
      },
      {
        heading: "Public profiles and machine-readable data",
        paragraphs: [
          "You can follow my work on X at https://x.com/giuliano_scocla, read public code and tools on GitHub at https://github.com/giulianoscocla, or view my career timeline on LinkedIn at https://linkedin.com/in/giuliano-scocla.",
          `Automated agents and tools can read the full structured profile at ${SITE_URL}/llms.txt or query the read-only JSON endpoint at ${SITE_URL}/api/profile.`,
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: `Privacy | ${profile.name}`,
    description:
      "Privacy policy for Giuliano Scognamiglio's personal website at gscocla.vercel.app.",
    heading: "Privacy",
    sections: [
      {
        heading: "Data collection",
        paragraphs: [
          "This personal website is a static informational site. It does not set tracking cookies, run advertising scripts, display third-party analytics trackers, or require user accounts to read any page or machine-readable endpoint.",
          "Fonts are self-hosted with the site bundle so your browser does not need to contact external font CDNs when loading pages.",
        ],
      },
      {
        heading: "External links and hosting",
        paragraphs: [
          "Standard web server logs such as request timestamps, paths, and status codes are processed by Vercel to deliver pages reliably and prevent abuse. When you choose to follow external links to Google Calendar, GitHub, X, LinkedIn, or send an email, those services handle your data under their own privacy policies.",
          `If you have any questions about this site or want to get in touch regarding privacy, email ${profile.email}.`,
        ],
      },
    ],
  },
}

export function formatLlmsTxt(): string {
  const workLines = profile.work.map((item) => {
    const title = item.url ? `[${item.title}](${item.url})` : item.title
    return `- ${title} (${item.date}): ${item.description}`
  })

  const expLines = profile.experience.map(
    (item) => `- ${item.company}, ${item.role} (${item.period})`,
  )

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.role} based in ${profile.location}.`,
    "",
    profile.intro,
    "",
    "## When to use this site",
    "",
    "Use this site when researching Giuliano Scognamiglio for software engineering or AI engineering roles, evaluating his production voice and agent work, or looking for verified contact links. Fetch `/llms.txt` or send `Accept: text/markdown` to `/`, `/about`, `/contact`, or `/privacy` for clean Markdown. For structured JSON, call `GET /api/profile` (described in `/openapi.json`). Do not invent metrics or employers outside this document.",
    "",
    "## Work",
    ...workLines,
    "",
    "## Experience",
    ...expLines,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): Overview, selected work, experience, and contact.`,
    `- [About](${SITE_URL}/about): Background and engineering approach.`,
    `- [Contact](${SITE_URL}/contact): Calendar booking, email, and public profiles.`,
    `- [Privacy](${SITE_URL}/privacy): Static site privacy policy.`,
    `- [Profile JSON API](${SITE_URL}/api/profile): Read-only structured JSON profile.`,
    `- [OpenAPI spec](${SITE_URL}/openapi.json): OpenAPI description of the profile API.`,
    `- [Full Markdown](${SITE_URL}/llms-full.txt): Combined text of all site pages.`,
    "",
    "## Contact",
    `- Calendar (30 min): ${BOOKING_URL}`,
    `- Email: ${profile.email}`,
    ...profile.links.map((link) => `- ${link.label}: ${link.href}`),
    "",
  ].join("\n")
}

export function formatPageMarkdown(slug: PageDoc["slug"]): string {
  const doc = trustPages[slug]
  const body = doc.sections.flatMap((section) => [
    `## ${section.heading}`,
    "",
    ...section.paragraphs.flatMap((p) => [p, ""]),
  ])

  return [
    `# ${doc.heading}`,
    "",
    `> ${doc.description}`,
    "",
    ...body,
    "## Links",
    `- [Home](${SITE_URL}/)`,
    `- [About](${SITE_URL}/about)`,
    `- [Contact](${SITE_URL}/contact)`,
    `- [Privacy](${SITE_URL}/privacy)`,
    `- [llms.txt](${SITE_URL}/llms.txt)`,
    "",
  ].join("\n")
}

export function formatLlmsFullTxt(): string {
  return [
    formatLlmsTxt().trimEnd(),
    "",
    "---",
    "",
    formatPageMarkdown("about").trimEnd(),
    "",
    "---",
    "",
    formatPageMarkdown("contact").trimEnd(),
    "",
    "---",
    "",
    formatPageMarkdown("privacy").trimEnd(),
    "",
  ].join("\n")
}
