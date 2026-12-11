# YEET - yeet.grok.me

**v1.0.1** - In-Timeline **stress reliever**: slingshot memes, worries, slime, and glass around a 2D physics sandbox.

Play is local-first. Scores and settings stay in the browser.

Homepage: [https://yeet.grok.me](https://yeet.grok.me)

## Play

- **Soft / Zen / Chaos / Freeplay** modes
- Rotating challenges + daily release
- Worry labels, Flush button, share cards
- ASMR SFX, ambient drone, themes, keyboard controls

Drag an object to sling it. The YEET button and the Space key launch the leftmost object when you are not dragging. F flushes the board. Arrow keys aim that launch. Those shortcuts stay quiet while a menu is open or while you are typing a stamp.

## Dev

```bash
npm install
npm test         # local journal checks
npm run dev      # open http://127.0.0.1:8080
npm run build    # Vercel / Nitro output (skips SQL migrate if DATABASE_URL is unset)
npm run typecheck
```

## Sign-in

Sign-in is optional. This app runs its own auth API at `/api/auth/*` and federates to the shared broker.

Register these redirect URLs with the identity provider. Nothing needs to change there:

- Google: `/api/auth/oauth2/callback/grok-google`
- X: `/api/auth/oauth2/callback/grok-x`

On the public site those are `https://yeet.grok.me/api/auth/oauth2/callback/grok-google` and `https://yeet.grok.me/api/auth/oauth2/callback/grok-x`. Live preview uses the same path on the preview host (`https://*.grok-sandbox.com/api/auth/oauth2/callback/...`). Localhost uses the same path.

Better Auth 1.7 completes login at `/api/auth/callback/<providerId>`. This app still sends the older redirect URL above and forwards that request to the new handler.

Accounts are stored by provider id plus the broker subject (`sub`). The existing auth tables do not need a new column for this upgrade.

## Deploy

Production target is **Vercel** (Nitro `vercel` preset). Point a custom domain at the project:

1. Import this repo in Vercel
2. Framework: Vite / Nitro (build: `npm run build`)
3. Add domain **yeet.grok.me** (or your alias) under Project → Domains

## Brand

Canonical URL: [https://yeet.grok.me](https://yeet.grok.me)

Product version: **1.0.1** (keep `package.json` and `src/lib/yeet/version.ts` in lockstep).
