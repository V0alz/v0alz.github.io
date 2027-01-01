---
title: 'Lame32 dev notes: scheduler, threads and processes'
date: 2025-04-05
permalink: /posts/2025/04/lame32-scheduler/
tags:
  - Lame32
  - osdev
  - scheduler
---

Lame32 uses a preemptive round-robin scheduler driven by the PIT timer interrupt, which calls `thread_schedule()` with the saved IRQ frame.

Design
======
- Threads live in a linked list; dead threads are reaped and recycled through a freelist.
- Each thread has an 8 KiB kernel stack, and `_Static_assert` checks guard the IRQ frame layout.
- User processes get their own page directory, while sibling threads (`user_thread_*`) share the parent's address space.
- x87 state is saved on every switch; CPUs with FXSR and SSE use `fxsave`/`fxrstor`. AVX/XSAVE is deliberately unsupported.

The shell adds job control, redirection (`>`, `>>`, `2>&1`) and pipelines on top of this.
