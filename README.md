# ⚡ Power Engineering Learn

**Free, interactive learning platform for Canadian Power Engineering certification.**

Complete 3rd and 4th Class curriculum — rebuilt from PanGlobal materials as an open educational resource. Education should be free for all.

## Features

- 🔊 **Voice Narration** — Web Speech API reads every chapter aloud
- ⚙️ **Animated Equipment Diagrams** — Interactive boiler, turbine, pump, compressor, refrigeration visualizations
- 📝 **Practice Quizzes** — Multiple choice with instant feedback and explanations
- 📊 **Progress Tracking** — Tracks completed chapters and quiz scores (localStorage)
- 🌙 **Dark Theme** — Low-eye-strain study sessions
- 📱 **Mobile Responsive** — Study on any device
- 🆓 **100% Free** — Static site, deployable anywhere

## Architecture

```
power-engineering-learn/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx     # Root layout (sidebar + content)
│   │   ├── page.tsx       # Homepage w/ course overview
│   │   └── learn/[slug]/  # Dynamic chapter pages (SSG)
│   ├── components/
│   │   ├── diagrams/      # Interactive SVG equipment diagrams
│   │   ├── quiz/          # Quiz engine
│   │   ├── voice/         # Voice narration controls
│   │   ├── navigation/    # Sidebar + mobile nav
│   │   └── ui/            # Chapter content renderer
│   ├── hooks/             # useVoice, useProgress
│   ├── lib/               # Shared types
│   └── data/              # Course structure (200+ chapters)
├── content-extracted/     # PDF→text extraction output
└── scripts/               # PDF extraction pipeline
```

## Tech Stack

- **Next.js 16** — Static site generation (output: export)
- **Tailwind CSS 4** — Styling
- **Framer Motion** — Animations
- **Web Speech API** — Text-to-speech (no API keys needed)
- **Cloudflare Pages** — Free hosting target

## Getting Started

```bash
# Install
npm install

# Dev server
npm run dev

# Build static site
npm run build
# Output: out/

# Extract PDF content (optional — requires pdftotext)
bash scripts/extract-pdfs.sh
```

## Curriculum Coverage

| Class | Module | Chapters | Status |
|-------|--------|----------|--------|
| 4th | 4A — Math, Mechanics, Thermo, Safety | 36 | 🟡 Partial interactive |
| 4th | 4B — Prime Movers, Electrical, HVAC/R | 16 | 🟡 Partial interactive |
| 3rd | 3A1 — Applied Science | 11 | 🟡 Partial interactive |
| 3rd | 3A2 — Legislation, Electrical, Controls | 8 | 🟡 Partial interactive |
| 3rd | 3B1 — Boilers, Pumps, Pressure Vessels | 11 | 🟢 Rich interactive |
| 3rd | 3B2 — Turbines, Compressors, Plant | 12 | 🟢 Rich interactive |

🟢 = Full interactive content with diagrams, quizzes, and voice
🟡 = Generic template — rich content in progress
⚪ = Not yet migrated

## Contributing

This is a community project. Help by:
1. Writing interactive chapter content (edit `src/components/ui/InteractiveChapter.tsx`)
2. Creating quiz questions
3. Building more animated equipment diagrams
4. Improving the voice narration

## License

Content originally from PanGlobal (now defunct). Rebuilt as a free educational resource for the Power Engineering community.

Code: MIT
