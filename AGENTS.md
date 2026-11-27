# AGENTS.md

Before using ui-sdk, follow the `ui-sdk` skill if it is installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component from behaviors, also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

## Content single source of truth

`src/content/profile.ts` drives both the rendered page and `public/llms.txt` (generated via `pnpm llms` / `pnpm build`). Edit `profile.ts` rather than editing `public/llms.txt` directly.

## Verification

```sh
pnpm typecheck
pnpm test
pnpm build
```
