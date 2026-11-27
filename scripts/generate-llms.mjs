import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { formatLlmsTxt } from "../src/content/profile.ts"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const outPath = resolve(root, "public", "llms.txt")
mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, formatLlmsTxt(), "utf8")
