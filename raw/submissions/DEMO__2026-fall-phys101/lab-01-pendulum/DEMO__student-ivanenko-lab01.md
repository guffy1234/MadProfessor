---
demo: true
demo_dataset: madprofessor-v1
source_type: student-submission
course: PHYS-101
assignment: lab-01-pendulum
student: Olena Ivanenko (DEMO)
tags:
  - demo-data
  - submission
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Lab 01 Report: Measuring Gravitational Acceleration $g$ with a Simple Pendulum

- **Student:** Olena Ivanenko *(fictional demo student)*
- **Group:** PH-11
- **Date:** 2026-10-12

## 1. Setup & Measurements

We suspended a small steel bob from a light inextensible thread and measured length from pivot to center of mass:
- $L = 80.0 \pm 0.2\,\text{cm} = 0.800 \pm 0.002\,\text{m}$
- Initial release angle: $\theta_0 \approx 8^\circ$ (kept small so $\sin\theta \approx \theta$).

Time for $N = 10$ full oscillations (3 trials):
1. $t_1 = 17.92\,\text{s}$
2. $t_2 = 18.01\,\text{s}$
3. $t_3 = 17.92\,\text{s}$

Mean time for 10 periods: $\bar{t}_{10} = 17.95\,\text{s}$, giving single period $T = 1.795 \pm 0.010\,\text{s}$.

## 2. Calculation of $g$

Using $T = 2\pi\sqrt{L/g}$:

$$g = \frac{4\pi^2 L}{T^2} = \frac{4\pi^2 (0.800)}{(1.795)^2} = \frac{31.58}{3.222} = 9.80\,\text{m/s}^2$$

## 3. Uncertainty Estimate

I estimated the uncertainty as:

$$\frac{\delta g}{g} = \frac{\delta L}{L} + \frac{\delta T}{T} = \frac{0.002}{0.800} + \frac{0.010}{1.795} = 0.0025 + 0.0056 = 0.0081 \implies \delta g \approx 0.08\,\text{m/s}^2$$

Final result: $g = 9.80 \pm 0.08\,\text{m/s}^2$, consistent with $9.81\,\text{m/s}^2$.
