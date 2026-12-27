# ASHU.DEV — AI Educator & Full Stack Developer Portfolio

Redesigned futuristic portfolio for **Ashutosh Kumar Singh** — AI Educator, Full Stack Developer, Google Certified Educator, and ERP Coordinator.

Built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Motion** (`motion/react`), **Anime.js v5** (`animejs`), **Lenis** (`lenis/react`), **Three.js / React Three Fiber**, and **Rive** (`@rive-app/react-canvas`, lazy-loaded adapter).

## Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Key Features & Architecture

- **Design System (`src/index.css`, `src/components/ui/`)**: Deep obsidian `#080B14` canvas, `#101625` elevated cards, electric blue (`#3B82F6`), violet (`#8B5CF6`), and cyan (`#22D3EE`) accents, `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Separated Animation Engines**:
  - **Anime.js v5**: Brief monogram loader (`Loader.jsx`), Hero editorial headline timeline, and floating orbital tech chips.
  - **Motion**: Scroll reveals, active navbar/tab `layoutId` indicators, modal transitions, scroll progress ring, magnetic buttons, and scroll-linked Experience timeline spine.
  - **Lenis**: Smooth wheel scrolling driven inside Motion's `frame.update` loop (`autoRaf: false`).
  - **Three.js / R3F**: Lazy-loaded wireframe AI lattice and particle field behind the portrait cutout, protected by a WebGL ErrorBoundary.
  - **Rive Adapter (`AIAssistantRive.jsx`)**: Built-in gaze-tracking interactive AI guide ("NOVA") with zero external asset dependencies, plus lazy-loaded `RiveRuntimeCanvas` support. To activate a custom Rive character, place your `.riv` file at `public/assets/ai-assistant.riv` (with `State Machine 1` and optional `LookX`, `LookY`, `Hovered` inputs) and pass `riveSrc="/assets/ai-assistant.riv"` to `<AIAssistantRive />` in `src/App.jsx`.
- **Accessible & Honest Content**:
  - All content centralized in `src/data/portfolioData.js`.
  - No fabricated proficiency percentages, fake project demo links, or fake backend submissions.
  - Contact form validates inputs client-side and opens a pre-filled `mailto:` draft (with a one-click Copy Draft fallback).
  - Full `prefers-reduced-motion` support and desktop-only custom cursor.

## Optional: Connecting a Backend Contact Endpoint

To submit the contact form via a server endpoint instead of `mailto:`, replace `handleSubmit` in `src/components/Contact.jsx` with a `fetch()` call to your Vercel Serverless Function, Formspree, or Web3Forms endpoint and store any API keys in Vercel environment variables.
