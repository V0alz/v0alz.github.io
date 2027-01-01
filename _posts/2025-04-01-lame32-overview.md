---
title: 'Lame32: building a hobby x86 operating system'
date: 2025-04-01
permalink: /posts/2025/04/lame32-overview/
tags:
  - Lame32
  - osdev
---

[Lame32](https://github.com/V0alz/Lame32) is a 32-bit x86 (`i386`) hobby operating system written in C and assembly. It is booted by GRUB via Multiboot and aims for a small but POSIX-inspired environment.

Features
======
- Preemptive round-robin scheduler with kernel threads, user processes and sibling threads
- Paging, a physical/virtual memory manager and a kernel heap
- A Virtual File System with FAT12/FAT32, ext2, ISO 9660, UDF and an initrd-backed LRFS
- VirtIO GPU / VBE / VESA framebuffer console with VGA text fallback
- PS/2 keyboard and mouse, plus an xHCI USB stack (hubs, HID, mass storage)
- Userspace built with Newlib: a shell, `ls`, `cat`, `grep`, an editor, `paint`, `zip` and more

Boot flow
======
GRUB loads the kernel and calls `start` in `boot.asm`, which hands over to `kmain`. The kernel parses the command line (`xhci=on`, `root=`, `virtio_gpu=WxH`), sets up the GDT/IDT, memory management, the scheduler and input devices, mounts the root filesystem and finally launches `/bin/init.elf`.

You can try it in the browser on the [v86 page](/lame32/) or the [QEMU/WASM page](/emu/).
