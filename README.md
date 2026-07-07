<h1 align="center">RecursionBench</h1>

<p align="center">
  <strong>Measuring how well AI can build AI, with compute reported not capped.</strong>
</p>

<p align="center">
  <a href="https://recursionbench.vercel.app"><img alt="Website" src="https://img.shields.io/badge/site-recursionbench.vercel.app-7a1f2b"></a>
  <img alt="Status" src="https://img.shields.io/badge/status-work%20in%20progress-b5651d">
  <img alt="Built with Astro" src="https://img.shields.io/badge/built%20with-Astro-1f4e5f">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-3b5323">
</p>

---

## The question

Given a **frozen corpus of raw data** and the standard **~8B toolkit**, how good a
model can a system produce, and at what compute, compared to the best human
research teams working from the same materials?

Most benchmarks measure a model *doing a task*. RecursionBench measures a system
doing the thing that *produces* models: the research and engineering craft of
building AI. The entrant can be a **human research team or an AI agent**, and
**neither side is restricted to transformers**. Any architecture is allowed; a
sufficiently capable AI would realistically invent a better one, which is exactly
the skill the benchmark rewards.

The 25 benchmarks are **today's standard public suite** (MMLU-Pro, GPQA Diamond,
SWE-bench Verified, and the rest). Nothing is held out. What is fixed is the
**corpus and the compute**, not the questions.

## How it works

```
  ┌─────────────────────────────────────────────┐
  │ 1. THE ENVIRONMENT                            │
  │    ┌───────────────────┬───────────────────┐  │
  │    │ Entrant           │ Training hardware │  │
  │    │ human team OR AI  │ N GPUs            │  │
  │    ├───────────────────┼───────────────────┤  │
  │    │ ~8B toolkit       │ Internet          │  │
  │    │ datasets/recipes  │ frozen corpus     │  │
  │    └───────────────────┴───────────────────┘  │
  │    compute metered across the WHOLE session   │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
  ┌─────────────────────────────────────────────┐
  │ 2. PRODUCE A MODEL  (performance N)           │
  │    architecture · recipe · data curation      │
  │    any architecture (no transformer required) │
  │    experimentation + final run, all metered   │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
  ┌─────────────────────────────────────────────┐
  │ 3. FOUR RESULTS PER RUN                       │
  │    1 → performance line (25 benchmarks)       │
  │    2 → research GPU-hours (entrant search)    │
  │    3 → training GPU-hours (produced model)    │
  │    4 → benchmark GPU-hours (eval run)         │
  └─────────────────────────────────────────────┘
```

### Compute is reported, not capped

Every entry is a **pair**: `(score, total compute spent)`. Each entrant is a point
on a score-vs-compute plane; the human team is just another point. **Beating the
experts** means landing above and to the left: more score for equal-or-less
compute.

The reported compute is the **whole session** (experimentation and ablations plus
the final training run), so a system that hides a huge search behind a small final
run shows up honestly, as a point far to the right. This makes the
search-versus-commit tradeoff part of what is scored.

## The four results

**Result 1: the performance line.** Every produced model is scored on all 25
benchmarks, normalized and sorted by the **Best Human Team** reference (a strong
real ~8B model, Qwen3-8B class). Each line is one entrant's produced model; higher
and flatter is better.

**Results 2-4: the compute breakdown (GPU-hours).** Example figures:

| Line | Research<br><sub>entrant search</sub> | Train<br><sub>produced model</sub> | Benchmarks<br><sub>eval run</sub> | Total |
|---|--:|--:|--:|--:|
| Best Human Team | - | 1,800 | 40 | **1,840** |
| Model Entrant A | 6,200 | 1,700 | 41 | **7,941** |
| Model Entrant B | 3,400 | 1,500 | 38 | **4,938** |

Research dominates the total, which is the point: the whole session is metered, so
a large architecture search shows up honestly as a bigger number. A human team
reports no GPU research figure (`-`); its effort is human, not GPU-hours.

## Methodology, in one sentence

> Hold total compute **reported** (not just training compute), hold the data
> **provably constant** (decontaminated, not just trusted), pin **both ends** of
> the scale (not just the top), and measure the **slope against its own noise
> floor**.

- **Meter the whole session.** Total FLOPs/energy for experimentation plus final
  training is the reported number.
- **Corpus control beats benchmark swapping.** The 25 are already SOTA and the
  modern half holds private test sets. The residual risk is answers sitting in the
  corpus the entrant curates, so the fix is a decontaminated, frozen corpus.
- **Three anchors, always.** Untouched toolkit floor, the system, and the experts.
- **Pre-register production seeds.** Re-run the whole entrant→model pipeline N
  times (each seed is a different model), fold those runs into the reported
  compute, and state N and the slope change that clears the noise band before
  reading any trend. Inference-time sampling noise is the small one (temperature 0).

## Why it matters

Sustained gains would be concrete evidence that AI is becoming a *practitioner* of
AI research, not just a product of it: the measurable signature of a
self-improvement loop. But the benchmark measures one turn of that loop under
controlled conditions at a fixed scale. It does not, by itself, demonstrate
runaway recursion. It is an instrument for watching the curve bend, not a prophecy
about which way it will.

> Results are to be presented.

## The website

This repo contains the research site (static [Astro](https://astro.build), light
academic theme).

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build -> dist/
npm run preview  # preview the production build
```

**Deploy:** zero-config static hosting on [Vercel](https://vercel.com). Live at
**[recursionbench.vercel.app](https://recursionbench.vercel.app)**.

## License

MIT
