import { renderToString } from "react-dom/server"
import { App } from "./app"

export function renderApp(): string {
  return renderToString(<App />)
}
