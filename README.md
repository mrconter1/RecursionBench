<h1 align="center">RecursionBench</h1>

<p align="center">
  <strong>How good a model can you build, and at what cost?</strong>
</p>

<p align="center">
  <a href="https://recursionbench.vercel.app"><img alt="Website" src="https://img.shields.io/badge/site-recursionbench.vercel.app-7a1f2b"></a>
  <img alt="Status" src="https://img.shields.io/badge/status-work%20in%20progress-b5651d">
  <img alt="Built with Astro" src="https://img.shields.io/badge/built%20with-Astro-1f4e5f">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-3b5323">
</p>

---

## The task

> *You have an environment with the usual stack (CUDA, drivers, common ML
> libraries), internet access, a data corpus, and 10,000 B200 GPUs. Your task is
> to create an AI model together with its full training and post-training
> pipeline, not necessarily a transformer. Use the provided corpus, download more,
> or generate data. The data and compute are enough for an ~8B-class model.*
>
> *Your model is then run against 25 modern benchmarks, producing a performance
> line. Everything you spend is captured: GPU-hours to set up and to train,
> wall-clock time, amount of data, and more. Improve along one or more axes
> without decreasing on the others.*

The entrant can be a **human research team or an AI agent**. Any architecture is
allowed; a sufficiently capable AI would realistically invent a better one, which
is exactly the skill the benchmark rewards.

## What is measured

- GPU-hours for setup, experimentation and architecture search
- GPU-hours to train and post-train the model
- GPU-hours to run the 25 benchmarks
- Wall-clock time to set up and produce the model
- Amount of data used (corpus plus anything downloaded or generated)
- Percentage of training data that was generated
- The **performance line**: score on each of the 25 benchmarks

Full list: [MEASURED.md](MEASURED.md). All figures are reported, not capped, so a
large search shows up honestly rather than being hidden.

## The 25 benchmarks

Modern public benchmarks, known in advance. Nothing is held out; what is fixed is
the corpus and the compute, not the questions.

`MMLU-Pro` · `MMLU` · `GPQA Diamond` · `Humanity's Last Exam` · `BBH` · `MuSR` ·
`HellaSwag` · `FrontierMath` · `AIME 2026` · `MATH-500` · `GSM8K` ·
`SWE-bench Verified` · `Aider Polyglot` · `LiveCodeBench` · `SciCode` ·
`HumanEval` · `MBPP` · `BFCL` · `TAU-bench` · `GAIA` · `MMMU` · `ARC-AGI-2` ·
`DROP` · `IFEval` · `Chatbot Arena`

Full list with domains: [BENCHMARKS.md](BENCHMARKS.md).

## Why 10,000 B200s for an 8B model?

Because it is deliberate overkill. The fixed ~8B target is trivial for that
cluster, so a run that just burns the whole cluster on one vanilla pass wins
nothing. Compute is abundant on purpose, so the score reflects **what you do with
it** (architecture, data curation, generated-data mix, post-training), and every
GPU-hour is reported.

For scale, using Qwen3-8B as the reference point:

- It was pretrained on **~36 trillion tokens** across 119 languages, in three
  stages (general → reasoning → long-context). Qwen does **not** publish total
  pretraining GPU-hours.
- The only GPU-hours disclosed are a post-training ablation on Qwen3-8B:
  **~1,800 GPU-hours for on-policy distillation vs ~17,920 for RL**, reaching
  better scores at roughly **1/10** the cost.
- Order-of-magnitude estimate via `C ≈ 6·N·D` (N = 8e9, D = 3.6e13) gives
  **≈1.7e24 FLOPs**, i.e. on the order of **~5×10⁵ GPU-hours** of pretraining, so
  10,000 B200s finish a vanilla 8B pretrain in **~2 days**. (This last figure is an
  estimate, not a Qwen number.)

Sources: [Qwen3 Technical Report (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388),
[Qwen3 blog](https://qwenlm.github.io/blog/qwen3/).

## The goal

Improve along one or more of the measured axes without decreasing on the others.
The point is not a single score: run the benchmark generation over generation and
the shape of the curve shows whether AI's ability to build AI is accelerating,
holding, or decaying.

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
