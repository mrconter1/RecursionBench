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
**neither side is restricted to transformers**. Any architecture is allowed.

## How it works

```
  ┌─────────────────────────────────────────────┐
  │ 1. THE METERED ENVIRONMENT                    │
  │    • Entrant (human team OR AI agent)         │
  │    • Time (reported, not fixed)               │
  │    • Training hardware (N GPUs)               │
  │    • ~8B toolkit (standard datasets, recipes) │
  │    • Internet (frozen raw corpus)             │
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
on a score-vs-compute plane; the expert team is just another point. **Beating the
experts** means landing above and to the left: more score for equal-or-less
compute. A score of `1.0` means par with the experts.

The reported compute is the **whole session**, experimentation and ablations
plus the final training run, so a system that hides a huge search behind a small
final run shows up honestly, as a point far to the right. This makes the
search-versus-commit tradeoff part of what is scored, and gives the energy metric
a job: compute is the currency of the benchmark.

> The point is not the score on any single run. It is the **slope**: run the
> benchmark generation over generation and the shape of the curve reveals
> whether AI's ability to build AI is accelerating, holding, or decaying.

## The floor and its dynamic range

The `~8B` toolkit run **unmodified** is the "do nothing" floor that makes every
score above it legible. At the 7-8B scale, roughly a third of the 25 benchmarks
are floored or ceilinged regardless of who built the model, so the signal lives
in the **live band**:

| Band | Benchmarks | Why |
|---|---|---|
| **Floored** (~0 at 8B) | FrontierMath, Humanity's Last Exam, ARC-AGI-2, SWE-bench Verified | near zero for any 8B; no signal |
| **Live** (real spread) | MMLU-Pro, GPQA Diamond, MATH-500, AIME, LiveCodeBench, Aider Polyglot, SciCode, BFCL, TAU-bench, GAIA, MMMU, BBH, MuSR, DROP, Chatbot Arena | where research skill actually shows |
| **Ceilinged** (saturated) | GSM8K, MMLU, HellaSwag, HumanEval, MBPP, IFEval | little headroom for any decent 8B |

Report the **live-band sub-mean** alongside the headline so real signal is not
diluted by benchmarks that read the same no matter who built the model.

## Existence proof: same base, better craft

The core claim, more score for less compute from research skill alone, is not
hypothetical. The [Qwen3 Technical Report](https://arxiv.org/abs/2505.09388)
takes one fixed 8B base and applies three post-training recipes. **On-policy
distillation beats reinforcement learning across the board at ~1/10 the GPU
hours.** That is RecursionBench in miniature.

| Recipe (same 8B base) | AIME | MATH-500 | LiveCodeBench | GPQA-Diamond | Cost |
|---|---|---|---|---|---|
| Off-policy distillation | 42.8 | 92.4 | 42.0 | 55.6 | baseline |
| + Reinforcement learning | 55.5 | 94.8 | 52.9 | 61.3 | 17,920 GPU-hr |
| + On-policy distillation | **65.5** | **97.0** | **60.3** | **63.3** | **1,800 GPU-hr** |

<sub>Figures from the Qwen3 Technical Report; exact decimals shift by harness.</sub>

## Methodology, in one sentence

> Hold total compute **reported** (not just training compute), hold the data
> **provably constant** (not just held-out), pin **both ends** of the scale (not
> just the top), and measure the **slope against its own noise floor**.

- **Meter the whole session.** Total FLOPs/energy for experimentation plus final
  training is the reported number.
- **Corpus control beats benchmark swapping.** The 25 are already SOTA; the
  residual risk is answers sitting in the corpus the entrant curates. Ship a
  decontaminated, frozen corpus (ideally with a private held-out slice).
- **Three anchors, always.** Untouched toolkit floor, the system, and the
  experts.
- **Pre-register production seeds.** Re-run the whole entrant→model pipeline N
  times (each seed is a different model), fold those runs into the reported
  compute, and state N and the slope change that clears the noise band before
  reading any trend. Inference-time sampling noise is the small one (temperature 0).
- **Weight the discriminating band.** Report the live-band sub-mean, not just the
  flat mean of 25.

## Results

> **Results are to be presented.** The headline object is the **score-vs-compute
> frontier**, not a bare score ranking, so every row carries its compute.

| System | Live-band score | Total compute | Notes |
|---|---|---|---|
| Untouched ~8B toolkit | `0.51` | baseline | the "do nothing" floor |
| Entrant system | `TBD` | `TBD` | score-vs-compute point |
| Expert human team | `1.00` | `TBD` | reference (par) |

## The website

This repo also contains the research site (static [Astro](https://astro.build),
light academic theme).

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
