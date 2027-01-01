---
title: 'Project3: a C++ OpenGL voxel engine and survival game'
date: 2026-05-01
permalink: /posts/2026/05/project3-overview/
tags:
  - Project3
  - C++
  - OpenGL
  - gamedev
---

Project3 is one of my projects: a voxel game engine written in C++ (with a little C), using modern OpenGL. The source is private for now, so this is a tour of how it is put together.

Layout
======
The Visual Studio solution has three projects:
- **Project3**: the engine and client.
- **P3Survival**: a survival game built on top of the engine.
- **P3Server**: a networked server, with the client talking to it over HTTP, including multi-file downloads for world data.

Engine
======
- **World and terrain:** chunk-based worlds with a chunk builder and terrain generator driven by simplex noise, neighbour-aware chunk updates, scrolling chunks around the player, and crude chunk saving.
- **Rendering:** OpenGL 4 with display lists, cascaded shadow maps, SSAA, a font atlas for text, and light that propagates through the world.
- **Scene and physics:** an entity/component scene with entity pools, collision using the qu3e physics library, and a character controller.
- **Game flow:** a state machine for splash, main menu, game start and play states, plus config, logging and debug utilities (including GPU/CPU/memory debug helpers).
- **Threading:** chunk generation and meshing run as background tasks.

Where it's at
======
It has been through a lot of refactors (scrolling, threading, the renderer core and a fixed time step), and the work so far has gone into shadows, world generation, multiplayer plumbing and stability. More write-ups to come.
