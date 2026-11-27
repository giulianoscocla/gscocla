import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent, registerTools } from "@ui-sdk/react/agent"
import { describe, expect, test, vi } from "vitest"
import { App } from "./app"
import { formatLlmsTxt, profile } from "./content/profile"

const agent = createAgent()

describe("App", () => {
  test("renders profile, work, experience, and contact links", () => {
    render(<App />)

    expect(
      screen.getByRole("heading", { level: 1, name: profile.name }),
    ).toBeTruthy()
    expect(screen.getAllByText(profile.role).length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText(profile.intro)).toBeTruthy()

    for (const item of profile.work) {
      expect(screen.getByText(item.title)).toBeTruthy()
      expect(screen.getByText(item.date)).toBeTruthy()
    }

    expect(screen.getByText("TCS")).toBeTruthy()
    expect(screen.getByText("Jan 2026 to now")).toBeTruthy()
    expect(screen.getByText("Oct 2024 to Dec 2025")).toBeTruthy()
    expect(screen.getByText("Apr 2022 to Jun 2024")).toBeTruthy()
    expect(
      screen
        .getByRole("link", { name: "book 30 minutes" })
        .getAttribute("href"),
    ).toBe("https://calendar.app.google/hdpamHjkKdaxJopM6")
    expect(formatLlmsTxt()).toContain(
      "https://calendar.app.google/hdpamHjkKdaxJopM6",
    )
    expect(screen.getByRole("link", { name: "/llms.txt" })).toBeTruthy()
  })

  test("toggles raw llms.txt view with keyboard and copies email", async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(<App />)

    const emailButton = screen.getByRole("button", { name: profile.email })
    await user.click(emailButton)
    expect(writeText).toHaveBeenCalledWith(profile.email)
    expect(screen.getByText("copied")).toBeTruthy()

    const rawToggle = screen.getByRole("button", { name: "Raw markdown view" })
    expect(rawToggle.getAttribute("aria-pressed")).toBe("false")
    rawToggle.focus()
    await user.keyboard(" ")
    expect(rawToggle.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/# Giuliano Scognamiglio/)).toBeTruthy()

    await user.click(screen.getByRole("button", { name: "Copy markdown" }))
    expect(writeText).toHaveBeenCalledWith(formatLlmsTxt())
  })

  test("opens command menu and runs actions via keyboard", async () => {
    const user = userEvent.setup()
    render(<App />)

    const trigger = screen.getByRole("button", { name: "Quick actions" })
    await user.click(trigger)

    const input = await screen.findByRole("combobox", {
      name: "Filter actions",
    })
    await user.type(input, "raw")
    await user.keyboard("{Enter}")

    expect(
      screen
        .getByRole("button", { name: "Raw markdown view" })
        .getAttribute("aria-pressed"),
    ).toBe("true")
  })

  test("an agent can inspect every control, operate them, and register WebMCP tools", async () => {
    render(<App />)

    const components = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== "more")

    for (const entry of components) {
      expect(
        entry.label,
        `${entry.component} ${entry.ref} has no name`,
      ).toBeTruthy()
    }

    const labels = components.map((entry) => entry.label)
    for (const label of [
      "Raw markdown view",
      profile.email,
      "Quick actions",
    ]) {
      expect(labels, `${label} is missing from snapshot`).toContain(label)
    }

    const toggleResult = await agent.act({
      steps: [{ ref: "Raw markdown view", action: "toggle", args: [] }],
    })
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true)
    expect(
      screen
        .getByRole("button", { name: "Raw markdown view" })
        .getAttribute("aria-pressed"),
    ).toBe("true")

    const tools = new Map<string, { execute: (input: object) => unknown }>()
    Object.assign(document, {
      modelContext: {
        registerTool: async (tool: {
          name: string
          execute: (input: object) => unknown
        }) => {
          tools.set(tool.name, tool)
        },
      },
    })

    const unregister = registerTools(agent, { allow: () => true })
    expect(await tools.get("snapshot")!.execute({})).toBeInstanceOf(Array)
    unregister()
  })
})
