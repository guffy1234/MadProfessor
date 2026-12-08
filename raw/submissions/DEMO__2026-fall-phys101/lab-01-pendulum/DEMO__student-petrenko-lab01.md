---
demo: true
demo_dataset: madprofessor-v1
source_type: student-submission
course: PHYS-101
assignment: lab-01-pendulum
student: Taras Petrenko (DEMO)
tags:
  - demo-data
  - submission
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Lab 01 Report: Measuring Gravitational Acceleration $g$ with a Simple Pendulum

- **Student:** Taras Petrenko *(fictional demo student)*
- **Group:** PH-11
- **Date:** 2026-10-12

## 1. Setup & Measurements

- Thread length: $L = 0.80\,\text{m}$ (no uncertainty recorded)
- Release angle: $\theta_0 = 35^\circ$ (chosen large so oscillations are easier to see)
- Measured time for 10 oscillations: $t_{10} = 18.38\,\text{s} \implies T = 1.838\,\text{s}$

## 2. Calculation of $g$

$$g = \frac{4\pi^2 L}{T^2} = \frac{4\pi^2 (0.80)}{(1.838)^2} = \frac{31.58}{3.378} = 9.35\,\text{m/s}^2$$

## 3. Conclusion

Our measured value $g = 9.35\,\text{m/s}^2$ is lower than $9.81\,\text{m/s}^2$. I think this happened because we used a light aluminum bob instead of a heavy steel bob, and a heavier mass would swing faster.
