import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { connectBrowserAgent } from "./agent"
import { App } from "./app"
import "./styles.css"

connectBrowserAgent()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
