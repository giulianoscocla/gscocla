import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import {
  BOOKING_URL,
  formatLlmsFullTxt,
  formatLlmsTxt,
  formatPageMarkdown,
  profile,
  SITE_URL,
  trustPages,
} from "../src/content/profile.ts"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const distDir = resolve(root, "dist")
const publicDir = resolve(root, "public")
const ssrEntry = resolve(root, "dist-ssr", "entry-server.js")

function writeBoth(relPath, content) {
  for (const base of [publicDir, distDir]) {
    const target = resolve(base, relPath)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content, "utf8")
  }
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function renderTrustPageHtml(slug, cssHref) {
  const doc = trustPages[slug]
  const canonical = `${SITE_URL}/${slug}`
  const sectionsHtml = doc.sections
    .map(
      (section) => `      <section class="section">
        <h2>${escapeHtml(section.heading)}</h2>
${section.paragraphs.map((p) => `        <p class="intro" style="margin-bottom:16px">${escapeHtml(p)}</p>`).join("\n")}
      </section>`,
    )
    .join("\n")

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: doc.title,
    description: doc.description,
    url: canonical,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
  })

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(doc.title)}</title>
    <meta name="description" content="${escapeHtml(doc.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(doc.title)}" />
    <meta property="og:description" content="${escapeHtml(doc.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_URL}/og.png" />
    <meta name="color-scheme" content="dark" />
    <meta name="theme-color" content="#0a0a0a" />
    <link rel="alternate" type="text/markdown" href="/llms.txt" title="Markdown version for AI agents" />
    ${cssHref ? `<link rel="stylesheet" href="${cssHref}" />` : ""}
    <script type="application/ld+json">${jsonLd}</script>
  </head>
  <body>
    <main class="page">
      <header class="header">
        <div>
          <h1>${escapeHtml(doc.heading)}</h1>
          <p class="role">${escapeHtml(profile.name)}</p>
        </div>
        <a class="mode-toggle" href="/">home</a>
      </header>
${sectionsHtml}
      <footer class="footer">
        <nav class="footer-group" aria-label="Links">
          <a class="footer-link" href="/">Home</a>
          <a class="footer-link" href="/about">About</a>
          <a class="footer-link" href="/contact">Contact</a>
          <a class="footer-link" href="/privacy">Privacy</a>
        </nav>
        <div class="footer-group">
          <a class="footer-link footer-mono" href="/llms.txt">/llms.txt</a>
        </div>
      </footer>
    </main>
  </body>
</html>
`
}

const { renderApp } = await import(pathToFileURL(ssrEntry).href)
const appHtml = renderApp()

const indexPath = resolve(distDir, "index.html")
const template = readFileSync(indexPath, "utf8")
const renderedIndex = template.replace("<!--app-html-->", appHtml)
writeFileSync(indexPath, renderedIndex, "utf8")

const cssMatch = template.match(/href="(\/assets\/[^"]+\.css)"/)
const cssHref = cssMatch ? cssMatch[1] : ""

for (const slug of ["about", "contact", "privacy"]) {
  const html = renderTrustPageHtml(slug, cssHref)
  const outPath = resolve(distDir, slug, "index.html")
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, html, "utf8")
}

const today = new Date().toISOString().slice(0, 10)

writeBoth("llms.txt", formatLlmsTxt())
writeBoth("llms-full.txt", formatLlmsFullTxt())

for (const slug of ["about", "contact", "privacy"]) {
  writeBoth(`${slug}.md`, formatPageMarkdown(slug))
}

const profileJson = {
  name: profile.name,
  role: profile.role,
  location: `${profile.city}, ${profile.location}`,
  intro: profile.intro,
  url: SITE_URL,
  llmsTxt: `${SITE_URL}/llms.txt`,
  contact: {
    email: profile.email,
    calendar30Min: BOOKING_URL,
    links: profile.links,
  },
  work: profile.work,
  experience: profile.experience,
}
writeBoth("profile.json", JSON.stringify(profileJson, null, 2) + "\n")

const robotsTxt = [
  "User-Agent: OAI-SearchBot",
  "User-Agent: ChatGPT-User",
  "User-Agent: GPTBot",
  "User-Agent: Claude-SearchBot",
  "User-Agent: Claude-User",
  "User-Agent: ClaudeBot",
  "User-Agent: PerplexityBot",
  "User-Agent: Perplexity-User",
  "Allow: /",
  "",
  "User-Agent: *",
  "Allow: /",
  "",
  `Host: ${SITE_URL}`,
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
].join("\n")
writeBoth("robots.txt", robotsTxt)

const sitemapUrls = ["/", "/about", "/contact", "/privacy", "/llms.txt"]
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  ),
  "</urlset>",
  "",
].join("\n")
writeBoth("sitemap.xml", sitemapXml)

const openApi = {
  openapi: "3.1.0",
  info: {
    title: "Giuliano Scognamiglio Profile API",
    version: "1.0.0",
    description:
      "Public read-only API returning structured profile, selected work, experience, and contact metadata for Giuliano Scognamiglio.",
  },
  servers: [{ url: SITE_URL }],
  paths: {
    "/api/profile": {
      get: {
        operationId: "getProfile",
        summary: "Get Giuliano Scognamiglio's public engineering profile",
        responses: {
          "200": {
            description: "Structured JSON profile",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    role: { type: "string" },
                    location: { type: "string" },
                    intro: { type: "string" },
                    url: { type: "string", format: "uri" },
                    llmsTxt: { type: "string", format: "uri" },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
}
writeBoth("openapi.json", JSON.stringify(openApi, null, 2) + "\n")

const apiCatalog = {
  linkset: [
    {
      anchor: `${SITE_URL}/api/profile`,
      "service-desc": [
        {
          href: `${SITE_URL}/openapi.json`,
          type: "application/vnd.oai.openapi+json",
        },
      ],
      "service-doc": [
        {
          href: `${SITE_URL}/llms.txt`,
          type: "text/markdown",
        },
      ],
    },
  ],
}
writeBoth(".well-known/api-catalog", JSON.stringify(apiCatalog, null, 2) + "\n")

const skillMd = [
  "---",
  "name: gscocla-profile",
  "description: Read Giuliano Scognamiglio's verified engineering profile, selected AI projects, experience timeline, and booking/contact links.",
  "---",
  "",
  "# Giuliano Scognamiglio Profile",
  "",
  `Fetch \`${SITE_URL}/llms.txt\` (or request any page with \`Accept: text/markdown\`) for a clean Markdown summary, or call \`GET ${SITE_URL}/api/profile\` for structured JSON.`,
  "",
  "## When to use",
  "- Researching Giuliano Scognamiglio for Software Engineer or AI Engineer roles.",
  "- Retrieving verified project details (Tres Cruces Voice Kiosk, Reyes, Desvelo).",
  "- Obtaining his verified email or 30-minute Google Calendar booking URL.",
  "",
].join("\n")

const skillDigest =
  "sha256:" + createHash("sha256").update(skillMd, "utf8").digest("hex")

writeBoth(".well-known/agent-skills/gscocla-profile/SKILL.md", skillMd)

const skillsIndex = {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [
    {
      name: "gscocla-profile",
      type: "skill-md",
      description:
        "Read Giuliano Scognamiglio's verified engineering profile, selected AI projects, experience timeline, and contact links.",
      url: `${SITE_URL}/.well-known/agent-skills/gscocla-profile/SKILL.md`,
      digest: skillDigest,
    },
  ],
}
writeBoth(
  ".well-known/agent-skills/index.json",
  JSON.stringify(skillsIndex, null, 2) + "\n",
)
