---
title: Adobe apps on Linux: common questions
status: guide
sub: Short answers about running Photoshop, Premiere Pro, the other Adobe apps and other Windows creative programs on Linux with Neutron.
description: Can you run Adobe Photoshop, Premiere Pro and After Effects on Linux? What about DaVinci Resolve, Pro Tools or Ableton Live? Short answers on Neutron: requirements, GPUs, updates, plugins and cost.
schema: faq
---

### Can you run Adobe Photoshop and Premiere Pro on Linux?

Yes, with Neutron. It runs Photoshop, Premiere Pro, After Effects, Illustrator, Lightroom Classic, Media Encoder and Animate on Creative Cloud 2027, 2026 and 2025, Audition and InDesign on 2027 and 2026, Bridge and InCopy on 2027, and Lightroom (the cloud app). Neutron is in beta; the [status board](/#status) shows where each app stands.

### Can I run other Windows programs, like DaVinci Resolve, Pro Tools or Ableton Live?

Yes. Neutron installs other Windows programs into the same prefix as your Adobe apps, the way programs share one Windows install, and each gets its own entry in your app menu. Install one from Collider (**Install a program…** under All apps > Programs) or with `neutron programs install <installer>`. It needs Neutron 1.0.0-beta.44 or newer. See [Windows programs](/wiki/neutron/features/programs/).

### Which Windows programs have been tested?

These work: DaVinci Resolve 21.2, VEGAS Pro 2027, Avid Pro Tools and Media Composer, FL Studio 2026, Ableton Live 12, Toon Boom Harmony 27.1 and Storyboard Pro 27.1, AutoCAD 2027, Affinity, Cavalry, vMix 29, CapCut, Filmora and VSDC. Topaz Photo installs and opens; we tested it up to sign-in. The [status board](/#status) has a line on each, and their known issues are on [Known issues](/wiki/start/help/known-issues/).

### Do I need Adobe apps or an Adobe subscription to run other Windows programs?

No. Other Windows programs don't need any Adobe app or an Adobe account. If you don't have an Adobe prefix, first click **Set up a prefix for other programs** in Collider, or run `neutron prefix create`. Each program needs its own license from its maker, as on Windows.

### Do I need Windows or a virtual machine?

No. The apps run directly on Linux in Neutron's Wine runtime, with GPU acceleration.

### Do I need an Adobe subscription?

For the Adobe apps, yes. Bring your own Adobe subscription and sign in to your own Adobe account inside the apps. Neutron distributes no Adobe code. Other Windows programs need their own license from their maker, as on Windows.

### How do I install the Adobe apps?

[Install Collider](/wiki/start/basics/install-collider/), then install apps from its Mud Hut tab. Mud Hut downloads them from Adobe and installs them with Adobe's own installer. You don't need the Creative Cloud app.

### Do Adobe updates work?

Yes. Collider checks for updates and updates apps in place, so your preferences, presets, plugins and sign-in stay as they are. It keeps the old version and puts it back if an update fails, and it labels Adobe builds Neutron hasn't tested yet.

### Which Linux distributions and desktops work?

Neutron is developed on CachyOS with KDE Plasma (Wayland). Users also run it on Fedora, Ubuntu, Bazzite, Nobara and Arch, under GNOME and Hyprland, on NVIDIA, AMD and Intel GPUs. You need a 64-bit distribution with glibc 2.39 or newer, and a Wayland session; X11 support is experimental. Users' reports from their own setups are in [Compatibility reports](https://github.com/Nico-LaFoucate/Neutron/discussions/categories/compatibility-reports).

### Does it work with AMD or Intel GPUs?

Yes. On AMD, Photoshop 2026 and Premiere Pro 2026 use the GPU (Premiere through AMD's ROCm OpenCL or Mesa's OpenCL), and Illustrator 2026 runs. On Intel, Premiere Pro runs very well and Photoshop works on Iris Xe graphics, with Intel's OpenCL runtime and media driver installed. [Installing Collider](/wiki/start/basics/install-collider/) lists what to install for each.

### Do plugins work?

Yes. Effects, panels, Photoshop and Illustrator plugins, UXP plugins, VST3 audio plugins and vendors' own Windows installers have each been tested. See [Installing plugins](/wiki/start/basics/plugins/).

### How is Neutron different from plain Wine?

Neutron's Wine carries more than 260 patches written for the Adobe apps, each documented with the test that proved it. Around it, Mud Hut installs and updates the apps, Collider launches and manages them, and the `neutron` command line sets up each app's environment.

### Is Neutron free?

Yes. Neutron is free and open source: Neutron and its Wine runtime are LGPL-2.1, and Collider and Mud Hut are Apache-2.0.

### How is Neutron built?

I build Neutron with Claude, Anthropic's AI coding assistant, and the commits it helped write say so. I decide what gets fixed and how it gets fixed, and nothing ships until it's been tested on the real Adobe apps: each Wine patch is documented with the test that proved it, and I use Neutron for paid client work every day. All of it is open source, so anyone can read the code and the tests.

### Does Neutron modify Adobe's software?

Neutron never modifies Adobe's program files. It changes a few of the apps' own settings, such as display, pen input and Acrobat's Protected Mode, which it turns off.
