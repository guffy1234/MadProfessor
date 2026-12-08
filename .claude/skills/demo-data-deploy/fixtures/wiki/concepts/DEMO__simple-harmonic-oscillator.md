---
demo: true
demo_dataset: madprofessor-v1
note_type: concept
course: PHYS-101
tags:
  - demo-data
  - concept
  - oscillations
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Simple Harmonic Oscillator (SHO)

*Part of [[DEMO__phys101-classical-mechanics|PHYS-101 Classical Mechanics]]. Synthesized from `raw/literature/DEMO__kleppner-harmonic-oscillator-excerpt.md`.*

## Governing Equation

A particle of mass $m$ subject to a linear restoring force $F = -kx$ (with stiffness $k > 0$) obeys:

$$\ddot{x} + \omega_0^2 x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}$$

- **Dimensional check:** $[\omega_0] = \sqrt{\frac{\text{N}/\text{m}}{\text{kg}}} = \sqrt{\frac{\text{kg}\cdot\text{m}\cdot\text{s}^{-2}/\text{m}}{\text{kg}}} = \text{s}^{-1}$ ($\text{rad/s}$).

## Kinematics & Period

$$x(t) = A\cos(\omega_0 t + \varphi), \qquad v(t) = -\omega_0 A\sin(\omega_0 t + \varphi), \qquad a(t) = -\omega_0^2 x(t)$$

$$T = \frac{2\pi}{\omega_0} = 2\pi\sqrt{\frac{m}{k}}, \qquad f = \frac{1}{T} = \frac{\omega_0}{2\pi}$$

Note that for an ideal SHO, the period $T$ is **independent of amplitude $A$** (isochronism).

## Energy Conservation

$$E = K + U = \frac{1}{2}mv^2 + \frac{1}{2}kx^2 = \frac{1}{2}kA^2 = \frac{1}{2}m\omega_0^2 A^2 = \text{const}$$

Solving for speed at any displacement $|x| \le A$:

$$|v(x)| = \omega_0 \sqrt{A^2 - x^2}$$

## Related Notes

- [[DEMO__simple-pendulum|Simple Pendulum]] (linearized SHO for small angles)
- [[DEMO__prob-spring-block-energy|Problem: Spring-Block Energy & Speed]]
