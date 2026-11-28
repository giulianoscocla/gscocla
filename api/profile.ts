import { BOOKING_URL, profile, SITE_URL } from "../src/content/profile"

export function GET(): Response {
  const payload = {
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

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  })
}
