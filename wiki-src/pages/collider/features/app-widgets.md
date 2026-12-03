---
title: Per-app widgets
status: feature
sub: A card for each installed app, and for the Windows programs beside them.
---

All apps shows a card for each Adobe app in your prefix. Beneath the Adobe apps, a **Programs** section holds the other Windows programs installed in the same prefix. Programs need Collider 0.1.20 and Neutron 1.0.0-beta.44 or newer.

## Programs

- **Install a program…** runs the installer you pick in your Adobe prefix. When it finishes, Collider says the program is installed.
- Each program it installs gets a card with its icon, labeled "Windows program", with Launch, Running and Force quit like the Adobe apps.
- The Plugins panel points you to All apps > Programs for installing a whole program.
- With a Neutron older than 1.0.0-beta.44, Collider says so and asks you to update it in Preferences.

The same install works from a terminal: see [Windows programs](/wiki/neutron/features/programs/).

## Microsoft .NET Framework 4.8

When a program in the prefix needs Microsoft .NET Framework 4.8 and the prefix doesn't have it, the Programs section says so: the program "needs Microsoft .NET Framework 4.8, which Windows has built in. Add it to this prefix: about 120 MB from Microsoft, a few minutes." Click **Add .NET Framework 4.8** beside it. When it's done, Collider says "Microsoft .NET Framework 4.8 is now in this prefix."
