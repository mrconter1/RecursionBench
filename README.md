<h1 align="center">RecursionBench</h1>

<p align="center">
  <strong>Measuring how well AI can build AI, within a fixed compute box.</strong>
</p>

<p align="center">
  <a href="https://recursionbench.vercel.app"><img alt="Website" src="https://img.shields.io/badge/site-recursionbench.vercel.app-7a1f2b"></a>
  <img alt="Status" src="https://img.shields.io/badge/status-work%20in%20progress-b5651d">
  <img alt="Built with Astro" src="https://img.shields.io/badge/built%20with-Astro-1f4e5f">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-3b5323">
</p>

---

## The question

Given a **fixed pile of compute** and a **fixed corpus of raw data**, how good a
model can a system produce, and how does that compare to the best human research
teams working from the same materials?

Most benchmarks measure a model *doing a task*. RecursionBench measures a system
doing the thing that *produces* models: the research and engineering craft of
building AI. Because the compute envelope is held equal for everyone, the score
reflects **skill, not scale**.

## How it works

```
  ┌─────────────────────────────────────────────┐
  │ 1. THE FIXED ENVIRONMENT                      │
  │    • Humans (expert researchers)              │
  │    • Time (fixed wall-clock)                  │
  │    • Training hardware (N GPUs)               │
  │    • 7B toolkit (standard datasets, recipes)  │
  │    • Internet (raw data / corpus)             │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
  ┌─────────────────────────────────────────────┐
  │ 2. PRODUCE A MODEL  (performance N)           │
  │    architecture · training recipe · data      │
  │    curation, all within the same budget       │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
  ┌─────────────────────────────────────────────┐
  │ 3. ANSWER 25 HIDDEN BENCHMARKS                │
  │    → normalized score per benchmark           │
  │    → total inference energy used              │
  └─────────────────────────────────────────────┘
```

Scoring is **expert-relative**: a score of `1.0` means par with the best human
team; above `1.0` means the system did more with the same box than the experts
could.

> The point is not the score on any single run. It is the **slope**: run the
> benchmark generation over generation and the shape of the curve reveals
> whether AI's ability to build AI is accelerating, holding, or decaying.

## Evaluation suite

The produced model is scored on 25 held-out benchmarks reflecting what the field
weighs today, spanning knowledge, reasoning, math, code, tool use, and agents:

| Domain | Benchmarks |
|---|---|
| Knowledge / reasoning | MMLU-Pro, MMLU, GPQA Diamond, Humanity's Last Exam, BBH, MuSR, HellaSwag |
| Math | FrontierMath, AIME 2026, MATH-500, GSM8K |
| Code | SWE-bench Verified, Aider Polyglot, LiveCodeBench, SciCode, HumanEval, MBPP |
| Tools / agents | BFCL, TAU-bench, GAIA |
| Multimodal / other | MMMU, ARC-AGI-2, DROP, IFEval, Chatbot Arena |

## Results

> **Results are to be presented.** The table below is a placeholder and will be
> populated from the evaluation harness.

| System | Mean score (25) | Inference energy | Notes |
|---|---|---|---|
| Expert human team | `1.00` | n/a | reference (par) |
| Frontier LLM (large) | `TBD` | `TBD` | pending eval |
| Frontier LLM (small) | `TBD` | `TBD` | pending eval |

Two quantities are recorded per system: how well the produced model scores on
each benchmark, and the **total energy** it spent answering them.

## Scope, honestly

Sustained gains here would be concrete evidence that AI is becoming a
*practitioner* of AI research, not just a product of it: the measurable
signature of a self-improvement loop. But the benchmark measures one turn of
that loop under controlled conditions at a fixed scale. It does not, by itself,
demonstrate runaway recursion, and it deliberately caps compute so the result
stays honest. It is an instrument for watching the curve bend, not a prophecy
about which way it will.

## The website

This repo also contains the research site (static [Astro](https://astro.build),
light academic theme).

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build -> dist/
npm run preview  # preview the production build
```

**Deploy:** zero-config static hosting on [Vercel](https://vercel.com)
(Astro static output). Live at **[recursionbench.vercel.app](https://recursionbench.vercel.app)**.

## License

MIT
