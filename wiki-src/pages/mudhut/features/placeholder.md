---
title: Capabilities
status: feature
sub: Three ways to get Adobe apps in, Bridge and InCopy, removing an app, and apps in your desktop's language.
---

Mud Hut installs Adobe apps three ways. None of them needs an Adobe sign-in to install.

- **Copy from an existing Windows install** — point it at a licensed Windows Adobe install (a dual-boot drive, a backup, or a mounted C: drive) and copy the app in.
- **Install from an offline package** — use an offline Adobe installer package or an `.iso` disc image you already have.
- **Download from Adobe** — download straight from Adobe's servers. You sign in later, inside the app.

## Bridge and InCopy

Install Adobe Bridge 2027 and Adobe InCopy 2027 from Collider's Mud Hut tab, or in a terminal with `mudhut install bridge --method download --prefix <your Adobe prefix>` and `mudhut install incopy --method download --prefix <your Adobe prefix>`. Both are on Neutron's tested list: Bridge 17.0.0.92 and InCopy 22.0.0.104. Bridge is Adobe's file browser and brings Camera Raw with it; InCopy is InDesign's companion for editors. They need Mud Hut 0.3.13 or later (`neutron update` installs it).

## Remove an app

`mudhut remove <app> --prefix <your Adobe prefix>` removes one Adobe app from a prefix the way Creative Cloud's Remove does: Adobe's own uninstaller runs, and your settings, presets and plug-ins stay. For example `mudhut remove mediaencoder --prefix <your Adobe prefix>`. With two versions of an app installed, say which one with `--version` (its year, like `2026`). `--dry-run` shows what would be removed and changes nothing. Close your Adobe apps first. An app copied over from Windows (not installed by Adobe's installer) can't be removed this way and is left in place. This needs Mud Hut 0.3.14 (`neutron update` installs it); with Neutron 1.0.0-beta.50 the app's menu entry goes too.

## Apps in your desktop's language

When Adobe offers an app in the language your desktop uses, Mud Hut installs it in that language, the way Creative Cloud does on Windows. When Adobe has no build in it, the app installs in English and Mud Hut says so.

- Tested with InDesign and Photoshop in German, Japanese, Simplified Chinese and Korean.
- Japanese, Chinese and Korean menu bars need Neutron 1.0.0-beta.44 and runtime 11.10-238 (`neutron update` installs both).
- The language is chosen when the app is installed: an app you already have stays in the language it was installed in.
