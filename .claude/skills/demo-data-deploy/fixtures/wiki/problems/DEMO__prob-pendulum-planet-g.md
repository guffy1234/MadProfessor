---
demo: true
demo_dataset: madprofessor-v1
note_type: problem
course: PHYS-101
topic: oscillations
difficulty: easy-medium
points: 5
tags:
  - demo-data
  - problem-bank
  - pendulum
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Problem: Measuring Surface Gravity on Mars with a Pendulum

**Concept:** [[DEMO__simple-pendulum|Simple Pendulum]] · **Difficulty:** Easy–Medium · **Suggested Points:** 5

## Statement

An astronaut conducts a small-angle oscillation experiment on Mars using a simple pendulum of length $L = 1.00\,\text{m}$ and measures a period of $T_M = 3.26\,\text{s}$.

1. Compute the local gravitational acceleration $g_M$ on Mars. *(3 pts)*
2. If the astronaut replaces the bob with one of twice the mass while keeping $L$ unchanged, how does $T_M$ change? Justify briefly. *(2 pts)*

## Verified Solution

1. **Surface gravity:**
   $$T_M = 2\pi\sqrt{\frac{L}{g_M}} \implies g_M = \frac{4\pi^2 L}{T_M^2} = \frac{4\pi^2(1.00\,\text{m})}{(3.26\,\text{s})^2} = \frac{39.478\,\text{m}}{10.628\,\text{s}^2} \approx 3.72\,\text{m/s}^2$$
   *(SI check: $\text{m}/\text{s}^2$ ✓)*

2. **Mass independence:**
   The period $T_M$ **does not change**, because the gravitational restoring torque ($-mg_M L\sin\theta$) and rotational inertia ($mL^2$) are both proportional to $m$, so mass cancels from the equation of motion.
