---
title: 'Lame32 dev notes: block devices, filesystems and USB'
date: 2025-04-10
permalink: /posts/2025/04/lame32-storage-usb/
tags:
  - Lame32
  - osdev
  - filesystems
  - usb
---

Storage in Lame32 is layered: drivers expose a `block_device_t`, partition discovery (MBR, GPT or superfloppy) creates child devices, and the VFS mounts a filesystem on top.

Filesystems
======
The VFS is reference counted and supports removable mounts. Implemented filesystems are LRFS, ISO 9660, UDF, FAT12, FAT32, ext2 and DevFS, and filesystem images can be mounted from files.

USB
======
The xHCI driver uses DMA and TRB rings, enumerates hubs, and supports HID boot keyboards and mice plus Bulk-Only mass storage via SCSI. Hot-plug and eject are handled by a service thread. Enable it with `xhci=on` on the kernel command line.
