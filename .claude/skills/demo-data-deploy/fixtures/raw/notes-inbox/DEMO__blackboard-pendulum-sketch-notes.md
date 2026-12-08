---
demo: true
demo_dataset: madprofessor-v1
source_type: notes-inbox
course: PHYS-101
tags:
  - demo-data
  - inbox
---
<!-- MADPROFESSOR_DEMO_FILE: madprofessor-v1 -->

> [!WARNING] DEMO DATA
> This document is part of the `madprofessor-v1` sample dataset. Run the `demo-data-cleanup` skill to remove all demo files safely without touching real notes.

# Rough Blackboard Notes — Pendulum Lecture Ideas

*Sample unprocessed draft placed in `raw/notes-inbox/`.*

- Remind students BEFORE Lab 01: keep initial release angle small ($\theta_0 \le 10^\circ$). Last year half the group released from $30^\circ\text{–}40^\circ$ and wondered why their measured $g$ came out ~9.3 m/s².
- Quick derivation on board: $\tau = -mgL\sin\theta = I\ddot{\theta} = mL^2\ddot{\theta} \Rightarrow \ddot{\theta} + (g/L)\sin\theta = 0$.
- Mass $m$ cancels out! Good clicker question: "If we double the brass bob mass, what happens to period $T$?"
- Show leading finite-amplitude correction: $T \approx T_0\left(1 + \frac{\theta_0^2}{16}\right)$ so they see why $\theta_0$ in radians matters.
