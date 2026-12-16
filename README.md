# nato-alphabet-wiki

Standalone site for the NATO phonetic alphabet (ICAO radiotelephony spelling alphabet):
A–Z chart with pronunciations, radio digits, a two-way translator, audio playback, a practice
quiz, and military / aviation variants.

Next.js 16 (App Router) + Tailwind CSS 4, static pages only.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Build (note: when WorkBuddy's shell shim is active, prefix with `NODE_OPTIONS=`):

```bash
NODE_OPTIONS= npm run build
npm run start
```

## Site identity

`src/lib/site.ts` holds `BASE_URL` (currently the placeholder
`https://nato-phonetic-alphabet.example`) and `SITE_NAME`. Every canonical URL, Open Graph
URL, sitemap entry and robots.txt reads from it. Set `NEXT_PUBLIC_BASE_URL` or edit the file
once a domain is registered.

## Routes

| Route | Page |
|---|---|
| `/` | Overview: A–Z chart, digits, translator, history, FAQ |
| `/nato-phonetic-alphabet-chart` | Printable chart (plus `/nato-phonetic-alphabet` → `/`) |
| `/nato-phonetic-alphabet-translator` | Text ↔ code words, copy, speech |
| `/nato-phonetic-alphabet-quiz` | Three quiz modes |
| `/nato-phonetic-alphabet-numbers` | Digits 0–9 radio pronunciations |
| `/military-alphabet` | Military usage and Able Baker history |
| `/aviation-alphabet` | ICAO usage for pilots and ATC |

## Data sources

- NATO, "The NATO phonetic alphabet" (nato.int): 26 code words, effective 1 March 1956
- ICAO Annex 10 / FAA AIM: pronunciations and digit forms (Wun, Too, Tree, Fower, Fife, Niner)
