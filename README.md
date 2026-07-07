# RecursionBench

Measuring how well AI can build AI, within a fixed compute box.

A benchmark for AI research ability: given a fixed compute budget and a fixed
corpus of raw data, how good a model can a system produce? The result is scored
on held-out benchmarks and compared, expert-relative, against the best human
research teams. This repo holds the benchmark and its research website.

The site is a static [Astro](https://astro.build) project (light, academic
theme).

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # static build -> dist/
npm run preview  # preview the build
```

## Deploy

Configured for zero-config static hosting on Vercel (Astro static output).

## Status

Placeholder content. Replace the abstract, design axes, leaderboard, and
citation on the landing page as the benchmark develops.
