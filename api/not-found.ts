import { SITE_URL } from "../src/content/profile"

export function GET(request: Request): Response {
  const url = new URL(request.url)
  const requestedPath = url.searchParams.get("path") ?? url.pathname
  const accept = request.headers.get("accept") ?? ""

  if (accept.includes("text/markdown")) {
    const md = [
      "# 404 Not Found",
      "",
      `The path \`/${requestedPath.replace(/^\/+/, "")}\` does not exist on ${SITE_URL}.`,
      "",
      "Available pages and machine-readable entry points:",
      `- [Home](${SITE_URL}/)`,
      `- [About](${SITE_URL}/about)`,
      `- [Contact](${SITE_URL}/contact)`,
      `- [Privacy](${SITE_URL}/privacy)`,
      `- [llms.txt](${SITE_URL}/llms.txt)`,
      `- [Sitemap](${SITE_URL}/sitemap.xml)`,
      `- [Profile JSON API](${SITE_URL}/api/profile)`,
      "",
    ].join("\n")

    return new Response(md, {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        "Cache-Control": "no-store",
      },
    })
  }

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404 Not Found | Giuliano Scognamiglio</title>
  <meta name="color-scheme" content="dark" />
  <style>
    body{margin:0;background:#0a0a0a;color:#ededed;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
    main{max-width:604px;margin:0 auto;padding:72px 32px}
    h1{margin:0 0 12px;font-size:20px;font-weight:500}
    p{margin:0 0 24px;font-size:15px;line-height:1.65;color:#969696}
    nav{display:flex;gap:18px;font-size:14px}
    a{color:#ededed;text-decoration:underline;text-decoration-color:#404040;text-underline-offset:4px}
  </style>
</head>
<body>
  <main>
    <h1>404 Not Found</h1>
    <p>That page does not exist on gscocla.vercel.app. Try the homepage or read /llms.txt directly.</p>
    <nav aria-label="Recovery links">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/llms.txt">/llms.txt</a>
    </nav>
  </main>
</body>
</html>`

  return new Response(html, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "no-store",
    },
  })
}
