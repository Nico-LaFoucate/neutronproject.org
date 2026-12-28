---
title: Running your first app
status: guide
sub: You clicked Launch — here’s what to expect, and how to get to real work.
---

You've [installed Collider](/wiki/start/basics/install-collider/), added an app, and hit **Launch**. Collider has already applied the display fix — so from here, it should feel like the app you already know. Here's what to expect on that first run, and how to get to actual work.

## First launch: sign in to Adobe

The app opens to its normal Adobe home screen and asks you to **sign in with your Adobe ID** — the same Creative Cloud account you'd use on Windows or macOS. This is what activates your license; Neutron doesn't replace or bypass it.

You sign in inside the Adobe app, the same as on Windows. Neutron never touches your Adobe account or login. Sign-in happens in an embedded browser window, so give it a moment to load.

<div class="callout"><p class="k">You bring the license</p><p>Neutron distributes no Adobe software and circumvents nothing. You run the genuine app, signed into your own valid subscription. Neutron never modifies an app's program files. It changes a few of the apps' own settings, such as the display setting <code>DS.DisableDirectXDisplay</code> in <code>Debug Database.txt</code>, the pen setting <code>UseSystemStylus</code> in Photoshop's <code>PSUserConfig.txt</code>, and Acrobat's Protected Mode, which it turns off.</p></div>

## What “working” looks like

Each app behaves like its Windows counterpart. Quick starts for the three that are furthest along — all **beta**, all used for paid client work:

### Premiere Pro

Import your media, cut on the timeline, and play back in the program monitor. GPU and CUDA (Mercury) acceleration are on, and export encodes with hardware **NVENC** and muxes into valid MP4 files **natively** — no extra steps at export time.

### Photoshop

**File → New** brings up the full workspace — canvas and panels docked — and drawing goes straight to the GPU.

### Lightroom Classic

Import your RAW files — drag in a folder or plug in an SD card — then develop with GPU acceleration, run **AI Denoise**, and round-trip to Photoshop with **Edit In**. See the [Lightroom page](/wiki/lightroom/) for what's confirmed working.

## Getting your files in and out

Your Linux home folder is available inside the app's open and save dialogs, so you can point at the same media and save projects to the same places you'd use natively. Keep working files on a fast local disk for the best performance — the app is reading and writing through the compatibility layer, and a slow network share will feel slow.

## GPU, export, and the helpers you don’t manage

GPU acceleration is on by default. Video export needs no hand-holding: Premiere muxes its NVENC exports into valid MP4 files **natively**. (This used to need a muxing helper you pointed at the export path — a fix in Neutron's C-runtime layer removed that step entirely.)

## If something isn’t right

This is beta software, so a few things are worth checking:

- **If an app won't start or the GPU isn't used,** run the health check, `neutron doctor --prefix <prefix>`; see [Troubleshooting](/wiki/start/help/troubleshooting/).
- **For anything app-specific** — a feature that's grayed out, a panel that misbehaves — check [Known issues](/wiki/start/help/known-issues/) and that app's page under **Applications**.
- **A given feature may simply not be validated yet.** The [status board](/#status) is the honest, current picture of what's been confirmed.
- **To report a problem,** see [Report a problem](/wiki/start/help/report-a-problem/): each part of Neutron has its own issue tracker.

## Where to go next

Current status for each app is on the [status board](/#status). Problems are on [Known issues](/wiki/start/help/known-issues/), and fixes on [Notable fixes](/wiki/neutron/fixes/notable-fixes/).

Neutron is free. If it helps your work, you can support it: [Patreon](https://patreon.com/neutronproject) · [GitHub Sponsors](https://github.com/sponsors/Nico-LaFoucate) · [Ko-fi](https://ko-fi.com/neutroncollider)
