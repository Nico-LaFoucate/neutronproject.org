---
title: Photoshop on Linux
status: feature
sub: What works in Adobe Photoshop on Linux with Neutron, and how to get it running.
description: Run Adobe Photoshop 2027, 2026 and 2025 on Linux with Neutron: installed from Adobe, GPU canvas, pen tablets, filters and UXP plugins. Free and open source.
---

Neutron runs Adobe Photoshop on Linux: Photoshop 2027, 2026 and 2025, installed straight from Adobe and signed in with your own Adobe account. It's in beta, stable for day-to-day work, and it has been used for paid client work.

## What works

- **The full workspace**, with the canvas drawn on the GPU.
- **Pen tablets**: pressure, tilt, the eraser and the pen's side buttons.
- **Plugins**: filters such as G'MIC-8bf appear under **Filter**, and UXP plugins (`.ccx`) under **Plugins**. Install them from Collider's Plugins page: see [Installing plugins](/wiki/start/basics/plugins/).
- **Copy and paste images** between Photoshop and Linux apps, in both directions, and **drag and drop** files in from your file manager.
- **Edit in Photoshop** from Lightroom Classic.
- **GPUs**: NVIDIA, AMD and Intel. Photoshop draws its canvas on the GPU on NVIDIA, and Photoshop 2026 uses the GPU on AMD. It works on Intel Iris Xe graphics.

## Get it running

[Install Collider](/wiki/start/basics/install-collider/), install Photoshop from its Mud Hut tab, then see [Running your first app](/wiki/start/basics/first-app/). Current problems across the apps are listed under [Known issues](/wiki/start/help/known-issues/).

Collider's Mud Hut tab downloads Adobe's newest version, now 2027. To get Photoshop 2026 instead, pick it in the install window, or use a terminal: `mudhut install photoshop --method download --version 27 --prefix <your Adobe prefix>`. The 2025 version can be copied from an existing Windows install.
