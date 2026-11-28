import { formatLlmsTxt, formatPageMarkdown } from "../src/content/profile"

export function GET(request: Request): Response {
  const url = new URL(request.url)
  const page = url.searchParams.get("page") ?? "index"

  let body: string
  if (page === "about" || page === "contact" || page === "privacy") {
    body = formatPageMarkdown(page)
  } else {
    body = formatLlmsTxt()
  }

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}
