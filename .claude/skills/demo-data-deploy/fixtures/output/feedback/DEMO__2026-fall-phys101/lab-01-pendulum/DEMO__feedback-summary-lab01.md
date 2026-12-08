---
demo: true
demo_dataset: madprofessor-v1
deliverable_type: feedback
course: PHYS-101
term: 2026-fall
assignment: lab-01-pendulum
tags:
  - demo-data
  - feedback
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Lab 01 Grading Feedback & Class Summary (PHYS-101, Group PH-11)

- **Rubric Used:** [[DEMO__lab-report-rubric-pendulum|Lab 01 Grading Rubric (20 pts)]]
- **Submissions Graded:** `raw/submissions/DEMO__2026-fall-phys101/lab-01-pendulum/`

---

## 1. Olena Ivanenko *(DEMO)* — **18 / 20 pts** *(4.5 / 5.0 course pts)*

- **Protocol & Small-Angle Control (4/4):** Clean 3-trial timing of 10 oscillations at $\theta_0 \approx 8^\circ$, proper cm→m SI conversion.
- **Data & Uncertainties (4/4):** Clear measurements and stated $\delta L = 0.002\,\text{m}$, $\delta T = 0.010\,\text{s}$.
- **Calculation of $g$ (4/4):** Accurate result $g = 9.80\,\text{m/s}^2$.
- **Uncertainty Propagation (2/4):** Omitted the exponent factor of $2$ on $T^2$. Since $g \propto L T^{-2}$, the quadrature formula is:
  $$\frac{\delta g}{g} = \sqrt{\left(\frac{\delta L}{L}\right)^2 + \left(\frac{2\delta T}{T}\right)^2} = \sqrt{0.0025^2 + 0.0111^2} \approx 1.14\% \implies g = 9.80 \pm 0.11\,\text{m/s}^2$$
- **Physical Discussion (4/4):** Solid agreement check against $9.81\,\text{m/s}^2$.

---

## 2. Taras Petrenko *(DEMO)* — **7 / 20 pts** *(1.75 / 5.0 course pts)*

- **Protocol & Small-Angle Control (1/4):** Single trial only and release angle $\theta_0 = 35^\circ$ violates the small-angle regime ($\theta_0 \le 10^\circ$).
- **Data & Uncertainties (1/4):** Recorded $L$ and $T$ without measurement uncertainties $\delta L, \delta T$.
- **Calculation of $g$ (4/4):** Algebra and SI units are correct for the recorded numbers ($9.35\,\text{m/s}^2$).
- **Uncertainty Propagation (0/4):** Missing uncertainty propagation.
- **Physical Discussion (1/4):** Correctly noticed $9.35\,\text{m/s}^2 < 9.81\,\text{m/s}^2$, **but attributed it to bob mass** ("heavier mass would swing faster"). In reality, mass cancels out; the $-4.7\%$ downward bias matches the finite-angle correction at $\theta_0 = 35^\circ$ ($T \approx T_0(1 + \theta_0^2/16) \approx 1.024\,T_0$).

---

## Class-Wide Misconceptions to Address Next Lecture

1. **Power-law error propagation:** Explicitly show $\delta(T^2)/T^2 = 2\,\delta T/T$ before Lab 02.
2. **Large-angle bias vs. mass misconception:** Contrast the $35^\circ$ measurement ($g \approx 9.35\,\text{m/s}^2$) with the exact $T(\theta_0)$ correction formula in [[DEMO__simple-pendulum]].
