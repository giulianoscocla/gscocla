import { createAgent, registerTools } from "@ui-sdk/react/agent"

let registered = false

export function connectBrowserAgent() {
  if (registered || typeof window === "undefined") {
    return
  }
  registered = true
  const agent = createAgent({ allow: () => true })
  registerTools(agent, { allow: () => true })
}
