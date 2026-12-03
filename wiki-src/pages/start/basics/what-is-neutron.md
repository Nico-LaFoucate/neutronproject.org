---
title: What is Neutron?
status: guide
sub: The three pieces, in one minute.
description: Neutron is a free, open-source compatibility engine that runs Adobe Creative Cloud apps such as Photoshop and Premiere Pro, and other Windows creative programs such as DaVinci Resolve and Pro Tools, on Linux. Its three pieces, in one minute.
---

Neutron is a **compatibility engine** that runs your creative apps on Linux: Adobe Creative Cloud apps such as Photoshop and Premiere Pro, and other Windows creative programs such as DaVinci Resolve, VEGAS Pro, Pro Tools and Ableton Live ([Windows programs](/wiki/neutron/features/programs/)). It is built on Wine, DXVK, and vkd3d-proton, and patched for the way these apps talk to Windows.

It comes as three separate pieces, each owning one job:

- **[Neutron](/wiki/neutron/)** — the engine. Neutron-Wine plus DXVK, vkd3d-proton, a DirectComposition bridge, an nvcuda wrapper, and every fix for Adobe and the other creative apps. Driven entirely through a command line; no GUI required.
- **[Collider](/wiki/collider/)** — the launcher. A desktop app that finds your installed apps, checks a prefix is healthy, launches it, and supervises it. It calls Neutron for anything compatibility-related and holds no fixes of its own.
- **[Mud Hut](/wiki/mudhut/)** — the installer. Gets Adobe apps onto your machine without hand-building a prefix. Collider runs it from its Mud Hut tab; it also runs standalone in a terminal.

Premiere Pro, Photoshop, Lightroom Classic, After Effects and Media Encoder have been used for paid client work on this stack. See the [status board](/#status) for each application's and program's current status, and [What Neutron does today](/wiki/start/basics/what-neutron-does/) for everything else it covers.
