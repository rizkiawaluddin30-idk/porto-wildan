# Wildan Musyafa Hadzami — Editorial Assurance Dossier

A refined, single-page professional digital CV built with **Rust + WebAssembly (Wasm) + TypeScript (Vite)**.

## Structure
- `src/data/profile.ts` — Single source of truth for bio, experience, competencies, certifications, and publications.
- `wasm-engine/` — Rust crate (`wasm-bindgen`) providing lightweight client-side utilities (`compute_scroll_progress`).
- `src/wasm/engine.ts` — Loads the compiled Wasm module (`src/wasm/pkg`) when available, or transparently falls back to `src/wasm/fallback.ts`.
- `src/utils/motion.ts` — Intersection Observer scroll reveals, staggered entrances, scroll progress indicator, and `prefers-reduced-motion` handling.

## Running Locally
```bash
npm.cmd install
npm.cmd run dev
```

## Building for Production
```bash
npm.cmd run build
```

## Compiling the Rust + Wasm Engine (Optional)
Once Rust (`rustup`, `cargo`) and `wasm-pack` are installed:
```bash
npm.cmd run build:wasm
```
`src/wasm/engine.ts` will automatically detect `src/wasm/pkg/wildan_wasm_engine.js` and run the native Rust + Wasm module.
