# Working on the Sparks Academy Enrichment website

The site owner is not a developer. Explain things in plain language and keep steps simple.

## Workflow
- Make the edit, then let the owner preview it locally with `npm run dev` (http://localhost:4321).
- Do not commit or push until the owner says so ("commit", "push", "make it live").
- Always run `npm run build` before committing, and only push if it succeeds.
- A push to GitHub `main` publishes the live site automatically through Cloudflare. No separate deploy step is needed.
- `npx astro check` reports one known error in `src/pages/api/register.ts` ("Cannot find module 'cloudflare:workers'"). It is harmless; ignore it.

## Writing style
- Avoid school-like words such as "class", "co-op", "tuition" and "curriculum". Use "session(s)", "enrichment", "learner" and "enrichment fees" instead.
- The registered business name is **Sparks Academy Enrichment**. Use it across the site. Exceptions: the "Why Sparks?" comparison table's right column heading stays "Sparks Academy", and the logo stays "SPARKS / ACADEMY".
- Hyphenate compound modifiers ("student-led", "hands-on", "project-based"), even when the owner types them without a hyphen.
- In the "Why Sparks?" comparison table, the owner calls the columns **C1** (Conventional learning) and **C2** (Sparks Academy).

## Where things live
- Homepage text, prices, schedule and FAQs: `src/data/site.ts`
- Registration form options and policies: `src/data/registration.ts`
- Registration form page: `src/pages/join/index.astro`. Its browser checks are in `src/scripts/join-form.ts`, and its server checks and emails are in `src/lib/registration.ts`.
- Icons are Lucide icons stored in `src/data/icons.ts`.
