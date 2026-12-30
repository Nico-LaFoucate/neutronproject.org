---
title: After Effects on Linux
status: feature
sub: What works in Adobe After Effects on Linux with Neutron, and how to get it running.
description: Run Adobe After Effects 2027, 2026 and 2025 on Linux with Neutron: composition rendering, Dynamic Link with Premiere Pro, and third-party plugins. Free and open source.
---

Neutron runs Adobe After Effects on Linux: After Effects 2027, 2026 and 2025, installed straight from Adobe and signed in with your own Adobe account. It's in beta, and it has been used for paid client work.

## What works

- **The composition viewer** renders, with its on-canvas overlays, rulers, guides and layer handles, at display refresh rate.
- **Dynamic Link** with Premiere Pro, in both directions. Comps update live across the link.
- **Plugins** from the shared plugin folder: Gyroflow, Boris FX Mocha and Satori appear in the **Effect** menu. See [Installing plugins](/wiki/start/basics/plugins/).
- **GPUs**: After Effects runs on NVIDIA. Nobody has reported it on AMD or Intel yet; Neutron itself runs on all three, and [reports are welcome](https://github.com/Nico-LaFoucate/Neutron/discussions/22).

## Get it running

[Install Collider](/wiki/start/basics/install-collider/), install After Effects from its Mud Hut tab, then see [Running your first app](/wiki/start/basics/first-app/). Current problems across the apps are listed under [Known issues](/wiki/start/help/known-issues/).

Collider's Mud Hut tab downloads Adobe's newest version, now 2027. To get After Effects 2026 instead, pick it in the install window, or use a terminal: `mudhut install aftereffects --method download --version 26 --prefix <your Adobe prefix>`. The 2025 version can be copied from an existing Windows install.
