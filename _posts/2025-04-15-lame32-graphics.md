---
title: 'Lame32 dev notes: display, graphics and GUI'
date: 2025-04-15
permalink: /posts/2025/04/lame32-graphics/
tags:
  - Lame32
  - osdev
  - graphics
---

Lame32 can render through a VirtIO GPU, a VBE/VESA linear framebuffer, or plain VGA text mode as a fallback. Pass `virtio_gpu=<width>x<height>` to pick a VirtIO resolution.

Userspace libraries
======
- `lib/gfx`: surfaces, clipping, lines, circles, ellipses, flat and Gouraud triangles, sprite blitting and virtual resolution scaling.
- `lib/gui`: a fullscreen GUI toolkit using the alternate screen, dirty-rectangle presentation, mouse input and widgets such as panels, buttons, checkboxes and dropdown menus.

The terminal understands ANSI sequences, has scrollback, and offers an RGB24 blit API used by tools like `bmpview` and `paint`.
