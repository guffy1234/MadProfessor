---
demo: true
demo_dataset: madprofessor-v1
note_type: rubric
course: PHYS-101
assignment: lab-01-pendulum
max_points: 20
tags:
  - demo-data
  - rubric
  - pendulum
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Lab 01 Grading Rubric: Simple Pendulum ($g$ Measurement)

*Linked to [[DEMO__phys101-classical-mechanics|PHYS-101]] and [[DEMO__simple-pendulum|Simple Pendulum]]. Scaled to 5 course points (raw rubric: 20 pts).*

## Scoring Breakdown (20 pts)

| Criterion | Points | Full-Credit Standard |
|---|---:|---|
| 1. Experimental protocol & small-angle control | 4 | Multiple trials ($N \ge 10$ swings), explicit release angle $\theta_0 \le 10^\circ$, SI units throughout. |
| 2. Data recording & instrument uncertainties | 4 | Clear measurement table with $\delta L$ and $\delta T$ stated and justified. |
| 3. Calculation of $g$ | 4 | Correct use of $g = 4\pi^2 L / T^2$, consistent significant figures, SI units ($\text{m/s}^2$). |
| 4. Uncertainty propagation | 4 | Correct factor of $2$ on $T^2$: $\frac{\delta g}{g} = \sqrt{\left(\frac{\delta L}{L}\right)^2 + \left(\frac{2\delta T}{T}\right)^2}$ (or conservative linear sum with factor $2$). |
| 5. Physical discussion & error sources | 4 | Compares $g \pm \delta g$ to $9.81\,\text{m/s}^2$ and identifies physically valid error sources (finite angle, timing reaction, air drag, pivot friction). |

## Recurring Student Misconceptions Log

- **Missing factor of $2$ in $T^2$ uncertainty propagation:** Students often write $\delta g / g = \delta L / L + \delta T / T$ instead of including the exponent $2$ on $T^{-2}$.
- **Large release angle bias:** Releasing at $\theta_0 \ge 25^\circ$ lengthens $T$ and biases $g$ noticeably low ($\sim 5\%$ at $35^\circ$).
- **Mass-dependent period fallacy:** Attributing low $g$ to using a lighter bob, forgetting that $m$ cancels in $\ddot{\theta} + (g/L)\sin\theta = 0$.
