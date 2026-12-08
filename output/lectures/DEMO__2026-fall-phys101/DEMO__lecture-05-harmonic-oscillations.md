---
demo: true
demo_dataset: madprofessor-v1
deliverable_type: lecture
course: PHYS-101
term: 2026-fall
lecture_number: 5
tags:
  - demo-data
  - lecture
  - oscillations
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Lecture 05: Harmonic Oscillations & the Simple Pendulum

- **Course:** [[DEMO__phys101-classical-mechanics|PHYS-101 Classical Mechanics]] (90 minutes)
- **Sources:** [[DEMO__simple-harmonic-oscillator]], [[DEMO__simple-pendulum]]

## Learning Objectives

By the end of this lecture, students can:
1. Derive $\ddot{x} + \omega_0^2 x = 0$ and interpret $\omega_0$, $T$, $A$, and $\varphi$ physically.
2. Compute instantaneous speed using mechanical energy conservation $E = \frac{1}{2}kA^2$.
3. Linearize the simple pendulum equation and state when the small-angle approximation holds.

## 1. Hooke's Law & the Canonical SHO (30 min)

$$\ddot{x} + \omega_0^2 x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}, \qquad x(t) = A\cos(\omega_0 t + \varphi)$$

- Emphasize **isochronism**: $T = 2\pi\sqrt{m/k}$ does not depend on amplitude $A$.
- Energy exchange between kinetic ($K = \frac{1}{2}mv^2$) and potential ($U = \frac{1}{2}kx^2$):
  $$|v(x)| = \omega_0 \sqrt{A^2 - x^2}$$

## 2. In-Class Concept Check (10 min)

> **Clicker Question:** A brass pendulum bob is replaced with an aluminum bob of half the mass on the same string length $L$. Ignoring air drag, what happens to the small-angle period $T$?
> - A) Increases by $\sqrt{2}$ · B) Decreases by $\sqrt{2}$ · **C) Stays the same** · D) Halves

## 3. Simple Pendulum & Lab 01 Briefing (35 min)

$$\ddot{\theta} + \frac{g}{L}\sin\theta = 0 \xrightarrow{\theta \ll 1\,\text{rad}} \ddot{\theta} + \frac{g}{L}\theta = 0 \implies T_0 = 2\pi\sqrt{\frac{L}{g}}$$

- **Lab 01 Warning:** Keep release angle $\theta_0 \le 10^\circ$ ($\approx 0.17\,\text{rad}$) so the finite-angle bias $\frac{\theta_0^2}{16}$ stays below $0.2\%$.

## 4. Worked Example & Q&A (15 min)

Walk through [[DEMO__prob-spring-block-energy|Spring-Block Energy & Instantaneous Speed]] on the board.
