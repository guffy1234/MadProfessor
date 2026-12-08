---
demo: true
demo_dataset: madprofessor-v1
note_type: problem
course: PHYS-101
topic: oscillations
difficulty: medium
points: 10
tags:
  - demo-data
  - problem-bank
  - oscillations
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Problem: Spring-Block Energy & Instantaneous Speed

**Concept:** [[DEMO__simple-harmonic-oscillator|Simple Harmonic Oscillator]] · **Difficulty:** Medium · **Suggested Points:** 10

## Statement

A block of mass $m = 0.50\,\text{kg}$ oscillates without friction on a horizontal spring with stiffness $k = 200\,\text{N/m}$ and amplitude $A = 0.10\,\text{m}$.

1. Find the angular frequency $\omega_0$ and oscillation period $T$. *(3 pts)*
2. Calculate the total mechanical energy $E$ and maximum speed $v_{\max}$. *(3 pts)*
3. Determine the speed $|v|$ of the block when its displacement from equilibrium is $x = 0.06\,\text{m}$. *(4 pts)*

## Verified Solution

1. **Angular frequency and period:**
   $$\omega_0 = \sqrt{\frac{k}{m}} = \sqrt{\frac{200\,\text{N/m}}{0.50\,\text{kg}}} = \sqrt{400\,\text{s}^{-2}} = 20\,\text{rad/s}$$
   $$T = \frac{2\pi}{\omega_0} = \frac{2\pi}{20\,\text{s}^{-1}} = \frac{\pi}{10}\,\text{s} \approx 0.314\,\text{s}$$

2. **Total energy and maximum speed:**
   $$E = \frac{1}{2}kA^2 = \frac{1}{2}(200\,\text{N/m})(0.10\,\text{m})^2 = 1.00\,\text{J}$$
   $$v_{\max} = \omega_0 A = (20\,\text{s}^{-1})(0.10\,\text{m}) = 2.0\,\text{m/s}$$
   *(Cross-check: $\frac{1}{2}mv_{\max}^2 = \frac{1}{2}(0.50)(2.0)^2 = 1.00\,\text{J} = E$ ✓)*

3. **Speed at $x = 0.06\,\text{m}$:**
   $$|v| = \omega_0\sqrt{A^2 - x^2} = 20\sqrt{(0.10)^2 - (0.06)^2} = 20\sqrt{0.0064} = 20 \times 0.08 = 1.6\,\text{m/s}$$
