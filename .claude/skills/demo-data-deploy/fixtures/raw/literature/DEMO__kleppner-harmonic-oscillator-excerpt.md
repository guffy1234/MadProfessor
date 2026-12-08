---
demo: true
demo_dataset: madprofessor-v1
source_type: literature
course: PHYS-101
tags:
  - demo-data
  - physics
  - oscillations
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Reference Excerpt: Simple & Damped Harmonic Oscillators

*Sample textbook excerpt placed in `raw/literature/` (read-only source material).*

## 1. Simple Harmonic Oscillator (SHO)

For a mass $m$ attached to an ideal Hookean spring of stiffness $k$ on a frictionless surface, Newton's second law yields:

$$m \frac{d^2 x}{dt^2} = -kx \implies \ddot{x} + \omega_0^2 x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}$$

The general solution is:

$$x(t) = A \cos(\omega_0 t + \varphi)$$

where $A$ is the amplitude and $\varphi$ is the initial phase. The oscillation period is $T = \frac{2\pi}{\omega_0} = 2\pi\sqrt{\frac{m}{k}}$.

## 2. Linear Damping Regimes

Adding a viscous drag force $F_d = -b\dot{x}$ gives:

$$\ddot{x} + 2\gamma \dot{x} + \omega_0^2 x = 0, \qquad \gamma = \frac{b}{2m}$$

- **Underdamped ($\gamma < \omega_0$):** oscillatory decay with $\omega = \sqrt{\omega_0^2 - \gamma^2}$.
- **Critically damped ($\gamma = \omega_0$):** fastest non-oscillatory return to equilibrium.
- **Overdamped ($\gamma > \omega_0$):** slow exponential return with two real negative roots.
