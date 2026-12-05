# CrispyBypass

Next.js 16 / React 19 / Tailwind v4 app with a real server-side link
bypasser.

- `src/app/api/bypass/route.ts` — the resolver endpoint (GET `?url=` or
  POST `{ url }`). Runs on the Node.js serverless runtime on Vercel.
- `src/app/api/free/route.ts` — public alias of the same endpoint
  (`/api/free`, matches what's documented on `/docs`).
- `src/lib/resolvers/` — one file per supported service
  (`linkvertise.ts`, `rekonise.ts`, `lootlabs.ts`, `generic.ts` as the
  fallback for anything else). `src/lib/resolvers/index.ts` maps a
  service id to its resolver.
- `src/lib/supported-sites.ts` — the list of supported services/domains
  shown in the UI and used for detection.
- `src/lib/bypass-client.ts` — client-side wrapper that calls
  `/api/bypass`.
- Contact form opens the visitor's mail app via `mailto:`.

These page gates change their markup over time — if a resolver stops
matching, open the target site, check what changed (new script
variable name, different redirect param, etc.), and update the
matching file in `src/lib/resolvers/`.

```bash
npm install
npm run dev
```

## Deploying on Vercel

No environment variables required. Import the repo on Vercel, framework
preset `Next.js`, and deploy — the API routes are picked up
automatically as serverless functions.
