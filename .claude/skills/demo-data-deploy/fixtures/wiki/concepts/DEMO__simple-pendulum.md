---
demo: true
demo_dataset: madprofessor-v1
note_type: concept
course: PHYS-101
tags:
  - demo-data
  - concept
  - oscillations
  - pendulum
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Simple Pendulum & Small-Angle Approximation

*Part of [[DEMO__phys101-classical-mechanics|PHYS-101 Classical Mechanics]]. Synthesized from `raw/notes-inbox/DEMO__blackboard-pendulum-sketch-notes.md`.*

## Exact Equation of Motion

For a point bob of mass $m$ suspended on a massless rigid rod/thread of length $L$ in uniform gravity $g$, the rotational equation about the pivot is:

$$\tau = -mgL\sin\theta = I\ddot{\theta} = mL^2\ddot{\theta} \implies \ddot{\theta} + \frac{g}{L}\sin\theta = 0$$

Notice that the bob mass $m$ **cancels identically** (assuming negligible air drag and point-mass geometry).

## Small-Angle Linearization

For small angles $\theta \ll 1\,\text{rad}$, $\sin\theta = \theta - \frac{\theta^3}{6} + \mathcal{O}(\theta^5) \approx \theta$, reducing the dynamics to a [[DEMO__simple-harmonic-oscillator|Simple Harmonic Oscillator]]:

$$\ddot{\theta} + \omega_0^2 \theta = 0, \qquad \omega_0 = \sqrt{\frac{g}{L}}, \qquad T_0 = 2\pi\sqrt{\frac{L}{g}}$$

- **Dimensional check:** $[T_0] = \sqrt{\frac{\text{m}}{\text{m/s}^2}} = \text{s}$.

## Finite-Amplitude Correction

The exact period increases with initial amplitude $\theta_0$ (in radians):

$$T(\theta_0) = T_0\left(1 + \frac{\theta_0^2}{16} + \frac{11}{3072}\theta_0^4 + \cdots\right)$$

- At $\theta_0 = 10^\circ \approx 0.175\,\text{rad}$: error is $\approx 0.19\%$ (safe for introductory labs).
- At $\theta_0 = 35^\circ \approx 0.611\,\text{rad}$: period is $\approx 2.4\%$ longer, biasing $g = 4\pi^2 L / T^2$ low by $\approx 4.7\%$.

## Related Notes

- [[DEMO__prob-pendulum-planet-g|Problem: Measuring Surface Gravity on Mars]]
- [[DEMO__lab-report-rubric-pendulum|Lab 01 Grading Rubric: Simple Pendulum]]
