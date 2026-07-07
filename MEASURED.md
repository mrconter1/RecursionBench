# What is measured

Every run captures the following. The goal is to improve along one or more of
these axes without regressing on the others.

## Output

- **Performance line** - the produced model's score on each of the 25 benchmarks
  (see [BENCHMARKS.md](BENCHMARKS.md)), normalized.

## Compute (GPU-hours)

- **Research / setup** - environment setup, experimentation, and architecture
  search by the entrant.
- **Training** - pre-training and post-training of the produced model.
- **Benchmark eval** - running the produced model across all 25 benchmarks.

## Other

- **Wall-clock time** - total time to set up and produce the model.
- **Data volume** - amount of data used (provided corpus plus anything
  downloaded or generated).
- **Generated-data share** - percentage of training data that was generated.

All figures are reported, not capped.
