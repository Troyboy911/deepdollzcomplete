# DeepDollz Scene Compiler (SFW Template)

A small TypeScript service that turns a **scene idea** into a structured **SceneSpec**, runs basic **compliance checks**, plans a **shotlist**, and stubs out **render** and **upload** steps. 
This repo **does not generate or display explicit sexual content**. It is designed to be adult‑platform friendly while keeping the code SFW. You provide any model prompts/assets off‑box.

## What it does
- `/api/scene/plan` — Converts a concept into a structured **SceneSpec** (SFW). 
- `/api/scene/render` — Stub that returns a list of render jobs (you can connect SD/Video models elsewhere).
- `/api/scene/package` — Produces a zip‑like manifest listing thumbnails, captions, tags, and artifacts to upload.
- Optional bridge to an **MCP Playwright** worker so a browser agent can upload final assets to your admin.

## Quick start
```bash
cp .env.example .env
npm install
npm run dev
# -> http://localhost:8080/health
```

## Endpoints
- `POST /api/scene/plan`  
  Body: `{ "concept": "neon noir studio look", "durationSec": 60 }`  
  Returns: JSON SceneSpec + shotlist (no explicit details).

- `POST /api/scene/render`  
  Body: `{ "spec": <SceneSpec> }`  
  Returns: placeholder render job descriptions you can wire to your own generator.

- `POST /api/scene/package`  
  Body: `{ "spec": <SceneSpec>, "renders": [...] }`  
  Returns: a packaging manifest for upload; you can attach MCP/Playwright or S3/Spaces here.

## Notes
- **SFW by design**: This code filters explicit terms and refuses to emit sexual content. It is a **workflow template** only.
- For adult use‑cases, do your prompting/generation off‑box on compliant infrastructure and pass back only filenames/URLs.
- Respect provider ToS and local law. Add your own KYC/age‑gate checks around any upload endpoints.

## Wiring MCP Playwright (optional)
If you run a Playwright worker exposing MCP tools (navigate/click/fill/screenshot/upload), point
`MCP_PLAYWRIGHT_URL` at it and implement `playwrightClient.ts` to call those tools from `/api/scene/package`.

## License
MIT
