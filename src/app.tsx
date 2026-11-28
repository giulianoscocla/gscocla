import { announce } from "@ui-sdk/core"
import { Button } from "@ui-sdk/react/button"
import { Toggle } from "@ui-sdk/react/toggle"
import { useEffect, useRef, useState } from "react"
import { CommandMenu } from "./command-menu"
import { formatLlmsTxt, profile } from "./content/profile"

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback below handles insecure or restricted clipboard contexts.
  }
  return false
}

export function App() {
  const [showRaw, setShowRaw] = useState(false)
  const [copiedTarget, setCopiedTarget] = useState<"email" | "llms" | null>(
    null,
  )
  const timerRef = useRef<number | null>(null)
  const llmsText = formatLlmsTxt()

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  function markCopied(target: "email" | "llms", message: string) {
    setCopiedTarget(target)
    announce(message)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedTarget(null)
    }, 1600)
  }

  async function handleCopyEmail() {
    await copyText(profile.email)
    markCopied("email", "Email copied to clipboard")
  }

  async function handleCopyMarkdown() {
    await copyText(llmsText)
    markCopied("llms", "llms.txt copied to clipboard")
  }

  return (
    <main className="page">
      <header className="header">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
        </div>
        <Toggle
          pressed={showRaw}
          onPressedChange={(next) => {
            setShowRaw(next)
            announce(next ? "Showing raw llms.txt" : "Showing rendered page")
          }}
          aria-label="Raw markdown view"
          className="mode-toggle"
        >
          {showRaw ? "rendered" : "llms.txt"}
        </Toggle>
      </header>

      {showRaw ? (
        <section className="raw-panel" aria-label="Raw llms.txt">
          <div className="raw-bar">
            <span>/llms.txt</span>
            <div className="raw-bar-actions">
              <Button className="inline-action" onClick={handleCopyMarkdown}>
                Copy markdown
              </Button>
              {copiedTarget === "llms" && (
                <span className="copied-note" aria-hidden="true">
                  copied
                </span>
              )}
              <a className="footer-link" href="/llms.txt">
                open file
              </a>
            </div>
          </div>
          <pre className="raw-code">{llmsText}</pre>
        </section>
      ) : (
        <>
          <p className="intro">{profile.intro}</p>

          <section className="section" aria-labelledby="work-heading">
            <h2 id="work-heading">Work</h2>
            <ul className="work-list">
              {profile.work.map((item) => (
                <li key={item.id}>
                  <div className="work-head">
                    {item.url ? (
                      <a
                        className="work-title work-link"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <span className="work-title">{item.title}</span>
                    )}
                    <span className="date">{item.date}</span>
                  </div>
                  <p className="work-desc">{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="section" aria-labelledby="experience-heading">
            <h2 id="experience-heading">Experience</h2>
            <ul className="exp-list">
              {profile.experience.map((item) => (
                <li className="exp-row" key={item.id}>
                  <span className="exp-company">{item.company}</span>
                  <span className="exp-role">{item.role}</span>
                  <span className="date">{item.period}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="section contact" aria-label="Contact">
            <p className="contact-copy">
              If you want to talk,{" "}
              <a
                className="inline-action"
                href={profile.calendarHref}
                target="_blank"
                rel="noreferrer"
              >
                book 30 minutes
              </a>{" "}
              or email{" "}
              <Button className="inline-action" onClick={handleCopyEmail}>
                {profile.email}
              </Button>
              {copiedTarget === "email" && (
                <span className="copied-note" aria-hidden="true">
                  copied
                </span>
              )}
              .
            </p>
          </section>
        </>
      )}

      <footer className="footer">
        <nav className="footer-group" aria-label="Links">
          {profile.links.map((link) => (
            <a
              key={link.id}
              className="footer-link"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
          <a className="footer-link" href="/about">
            About
          </a>
          <a className="footer-link" href="/contact">
            Contact
          </a>
          <a className="footer-link" href="/privacy">
            Privacy
          </a>
        </nav>
        <div className="footer-group">
          <CommandMenu
            showRaw={showRaw}
            onToggleRaw={() => setShowRaw((prev) => !prev)}
            onCopyEmail={handleCopyEmail}
            onCopyMarkdown={handleCopyMarkdown}
          />
          <a className="footer-link footer-mono" href="/llms.txt">
            /llms.txt
          </a>
        </div>
      </footer>
    </main>
  )
}
