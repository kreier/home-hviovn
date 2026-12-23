# nbench

- **Repository**: [github.com/hviovn/nbench](https://github.com/hviovn/nbench) (fork of [`kreier/nbench`](https://github.com/kreier/nbench))
- **GitHub Pages**: [hviovn.github.io/nbench](https://hviovn.github.io/nbench/)
- **Type**: Forked repository

## Overview

Linux/Unix port of BYTE Magazine's **BYTEmark** benchmark suite (formerly BYTE's Native Mode Benchmarks), ported by Uwe F. Mayer with index-splitting by Andrew D. Balsa.

## Characteristics

- **10 single-threaded tests** covering CPU, FPU, and memory subsystems.
- **Baseline comparisons**: Dell Pentium 90 (MSDOS, Watcom 10.0) and, with `-DLINUX` (default), AMD K6/233 (Linux 2.0.32, gcc 2.7.2.3).
- **Index breakdown**:
  - *Integer index*: Numeric Sort, FP Emulation, IDEA, Huffman
  - *Memory index*: String Sort, Bitfield, Assignment
- **64-bit adjustments**: Updated random number generator to consistently operate at 32 bits across architectures.

## Build & Run

```bash
make
./nbench -v
```
