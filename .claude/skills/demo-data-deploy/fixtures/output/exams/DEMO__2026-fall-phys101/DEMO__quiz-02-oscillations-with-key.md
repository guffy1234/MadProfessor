---
demo: true
demo_dataset: madprofessor-v1
deliverable_type: exam
course: PHYS-101
term: 2026-fall
tags:
  - demo-data
  - exam
  - quiz
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Quiz 02 — Harmonic Oscillations (Variant A + Instructor Key)

- **Course:** [[DEMO__phys101-classical-mechanics|PHYS-101]] · **Duration:** 30 minutes · **Total:** 15 points
- **Allowed:** Non-programmable calculator, SI constants sheet ($g_\oplus = 9.81\,\text{m/s}^2$)

---

## Student Questions

### Problem 1 *(10 pts — from [[DEMO__prob-spring-block-energy]])*

A block of mass $m = 0.50\,\text{kg}$ oscillates without friction on a horizontal spring ($k = 200\,\text{N/m}$) with amplitude $A = 0.10\,\text{m}$.
1. Find $\omega_0$ and period $T$. *(3 pts)*
2. Find total mechanical energy $E$ and maximum speed $v_{\max}$. *(3 pts)*
3. Find the speed $|v|$ at displacement $x = 0.06\,\text{m}$. *(4 pts)*

### Problem 2 *(5 pts — from [[DEMO__prob-pendulum-planet-g]])*

A simple pendulum of length $L = 1.00\,\text{m}$ has a small-angle period $T_M = 3.26\,\text{s}$ on Mars.
1. Calculate surface gravity $g_M$ on Mars. *(3 pts)*
2. Does doubling the bob mass change $T_M$? Explain in 1–2 sentences. *(2 pts)*

---

## Instructor Answer Key

- **Problem 1:**
  1. $\omega_0 = \sqrt{200/0.50} = 20\,\text{rad/s}$ *(1.5 pts)*; $T = 2\pi/20 = 0.314\,\text{s}$ *(1.5 pts)*.
  2. $E = \frac{1}{2}(200)(0.10)^2 = 1.00\,\text{J}$ *(1.5 pts)*; $v_{\max} = \omega_0 A = 2.0\,\text{m/s}$ *(1.5 pts)*.
  3. $|v| = 20\sqrt{0.10^2 - 0.06^2} = 1.6\,\text{m/s}$ *(4 pts; deduct 1 pt for missing/wrong SI units)*.
- **Problem 2:**
  1. $g_M = 4\pi^2(1.00)/(3.26)^2 = 3.72\,\text{m/s}^2$ *(3 pts)*.
  2. No — mass cancels between gravitational torque ($-mg_M L\sin\theta$) and inertia ($mL^2$) *(2 pts)*.
