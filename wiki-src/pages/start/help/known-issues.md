---
title: Known issues
status: issue
sub: Current problems across the apps, and what to do about them.
---

Only problems seen on current builds are listed here. Problems that have been fixed are under [Notable fixes](/wiki/neutron/fixes/notable-fixes/).

## All apps

- **At a display scale that isn't a Windows step, parts of the interface land slightly off.** In Premiere Pro, the marked in/out range on the timeline ruler drifts to the right of the selection. Set your desktop to 100, 125, 150, 175, 200, 225, 250 or 300% (see [Choosing a display scale](/wiki/start/basics/display-scale/)). This comes from inside the app, not from Neutron.
- **With your panel at the top, a window or dialog that remembers its place can open one panel's height lower than you left it, once, the first time after the update.** Move it and it reopens where you leave it. KDE Plasma only.
- **A window you snap to a screen edge and then drag off comes back at the full-screen size,** instead of the size it had before. KDE Plasma only.
- **Color emoji are not drawn in program windows** (Cavalry, for one).
- **On an X11 session, Neutron stays Experimental:** the window fixes in beta 2 are made for Wayland.

## Animate

- **The home screen is sometimes blank.** Start from File → New or File → Open. This is a bug that also happens on Windows.
- **File → New does nothing for about the first 15 seconds after launch.** Wait, or try again after a moment. This comes from inside the app, not from Neutron.

## InCopy

- **InCopy can, rarely, open without drawing its page and then freeze when you switch back to it.** Restarting InCopy fixes it.

## InDesign

- **InDesign's Home screen sometimes opens as an empty gray area** and draws a little later.

## Lightroom Classic

- **The interface takes several seconds to paint in when the app starts.** Wait for it to finish. This comes from inside the app, not from Neutron.
- **Lightroom Classic can flash a small window in the middle of the screen for a split second when it starts,** before it opens at its saved place. KDE Plasma only.

## Photoshop

- **The Camera Raw Filter window can open with its title bar above the top of the screen, so it can't be moved.** Camera Raw still works: OK and Cancel are at the bottom, and F switches it to full screen. To get the title bar back, [report it](/wiki/start/help/report-a-problem/) and we'll fix the saved window position for you.
- **Photoshop can crash at the Type tool now and then** (Adobe Error Report). We saw it in 2 of about 100 lab runs and are still looking for the cause.
- **A click on the main window while the Image Size dialog is open brings the main window to the front.** Windows keeps the dialog in front.
- **Liquify's round brush outline can move less smoothly than on Windows.**
- **The top edge of the main window can't be grabbed to resize it.** Use a corner or another edge.

## Premiere Pro

- **Fast wheel-scrubbing on the timeline feels a bit late and jumpy.** No workaround yet.
- **In Premiere Pro 2026, a sequence's thumbnail in the Project panel can show "Media pending" after you close a project and open it again.** Hover over the thumbnail and the frame appears.

## Windows programs

- **AutoCAD 2027: after typing in the command line, the first click on the close button is ignored.** The second one works.
- **DaVinci Resolve on AMD GPUs can't render AV1 through AMD's encoder yet.**
- **VEGAS Pro can ask whether it should open .veg files.**
- **vMix: 4K recording with x264 on the FFMPEG page can fail on a computer with many CPU cores,** because vMix runs that encoder as a 32-bit program. 4K ProRes and the MP4 page work.
- **WMV: vMix can't record in its WMV formats yet, and VEGAS Pro can't render to WMV** (it says "the template is invalid"). Neutron doesn't have the Windows Media encoders yet.
