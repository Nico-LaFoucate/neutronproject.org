---
title: Windows programs
status: feature
sub: Other Windows programs beside the Adobe apps, in the same prefix.
description: Install other Windows programs, such as DaVinci Resolve, VEGAS Pro, Avid Pro Tools and AutoCAD, into your Adobe prefix on Linux with Neutron.
---

Neutron installs other Windows programs into your Adobe prefix, the way programs share one Windows install. Without Adobe apps, make an empty prefix first: click **Set up a prefix for other programs** in Collider, or run `neutron prefix create`. Each program gets its own entry in your app menu. This needs Neutron 1.0.0-beta.44 or newer, and the fixes for these programs are in runtime 11.10-238. In Collider, use **Install a program…** under All apps > Programs (see [Per-app widgets](/wiki/collider/features/app-widgets/)).

## Install a program

`neutron programs install <installer>` runs the program's `.exe` or `.msi` installer in the prefix, and each program the installer puts in the Start menu gets its own entry in your app menu.

- **A program another program installs gets its menu entry too.** While a program you started through Neutron runs, and once more after it closes, Neutron adds what it puts in the Start menu. VEGAS Pro installed from Boris FX Hub gets its entry about 20 seconds after the Hub installs it, while the Hub is still open.
- **Sign-in links come back to the program.** When a program signs in through your browser (Cavalry, Ableton Live, the Mister Horse Product Manager, AutoCAD's Autodesk sign-in), the browser hands the link back to that program, as on Windows.
- **An MSI installer that fails leaves Windows Installer's full log**, which names the step that failed.

## List and launch

- `neutron programs list` shows the programs installed this way.
- `neutron programs launch <program>` starts one the way its menu entry does. Use its id or its name, as `neutron programs list` shows them.

## Remove a program

`neutron programs remove <program>` uninstalls a program the way Windows' Apps settings does: Neutron runs the program's own uninstaller (a Windows Installer program through `msiexec`), then removes its app-menu entry. Its uninstaller decides which files go; Neutron deletes none, and shared parts other programs use (Visual C++ runtimes, Wine Mono, .NET) stay. Close the program first. This needs Neutron 1.0.0-beta.50 or newer.

- `--quiet` runs it without its window where the program's installer recorded a quiet command.
- A program whose uninstaller is missing or fails: `--forget` removes only its menu entry and leaves its files.
- Adobe apps are removed with `mudhut remove <app> --prefix <your Adobe prefix>` (see [Mud Hut](/wiki/mudhut/features/placeholder/)).

## Microsoft .NET Framework 4.8

`neutron programs dotnet` adds Microsoft .NET Framework 4.8 to the prefix. Windows has it built in; a prefix gets it only when you ask, because it downloads about 120 MB from Microsoft and takes a few minutes. Close every app and program in the prefix first. `neutron programs install` says when a program needs it, and so does Collider. VEGAS Pro 2027 needs it. It includes the Windows Runtime parts of Windows 10's .NET, which Affinity needs when its Canva sign-in comes back from the browser.

## Tested programs

These were tested in our lab during the beta 2 work, the Avid apps also on our own desktop:

- **Avid Media Composer and Pro Tools**: work.
- **FL Studio 2026**: works.
- **VEGAS Pro 2027**: works. It needs Microsoft .NET Framework 4.8, which `neutron programs dotnet` adds.
- **Toon Boom Harmony 27.1 and Storyboard Pro 27.1**: work.
- **AutoCAD 2027**: works.
- **DaVinci Resolve 21.2**: works: editing, playback, and rendering to DNxHR, H.264 and H.265.
- **Affinity**: works.
- **Cavalry**: works.
- **Ableton Live 12**: works.
- **vMix 29**: works, including recording (MP4, AVI and the FFMPEG page) and GT Title Designer.
- **CapCut, Filmora and VSDC**: work.
- **Topaz Photo**: works, including the local models. A user confirmed it; we tested it up to sign-in ourselves.

Their known issues are under Windows programs on [Known issues](/wiki/start/help/known-issues/).
