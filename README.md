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

## Deploy

Production target is **Vercel** (Nitro `vercel` preset). Point a custom domain at the project:

1. Import this repo in Vercel
2. Framework: Vite / Nitro (build: `npm run build`)
3. Add domain **yeet.grok.me** (or your alias) under Project → Domains

## Brand

Canonical URL: [https://yeet.grok.me](https://yeet.grok.me)

Product version: **1.0.1** (keep `package.json` and `src/lib/yeet/version.ts` in lockstep).
