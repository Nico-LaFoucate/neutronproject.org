---
title: Troubleshooting
status: guide
sub: First steps when something goes wrong.
---

## Start with the health check

Run `neutron doctor --prefix <prefix>`. It checks the things that can stop an app from launching or running, and says what to do about each. Collider shows the same checks for the prefix you're using. Before an app's first launch, a line may say it's pending until that first launch; that's normal.

If your terminal says `neutron: command not found`, log out and back in. If it still does, run it as `~/.local/bin/neutron`, or add `~/.local/bin` to your PATH.

## An app refuses to launch

- **"No Wayland or X11 session detected":** start the app from your desktop (Collider or the application menu), not over SSH or from a script.
- **The runtime and the prefix don't match** (after a new runtime was installed): run `neutron update`, or `neutron prefix provision <prefix>` for one prefix.
- **Mud Hut says neutron-wine isn't installed:** run `neutron setup` first.

## A plugin won't activate, or keeps asking to be activated again

Some license servers block VPN addresses. Activate the plugin with your VPN off, or exclude the Adobe app from the VPN with split tunneling. The plugin's periodic online check needs the same.

## An extension panel is blank

Run `neutron doctor --prefix <prefix>`: it says when an extension's files are missing or changed. If it names your panel's extension, install the extension again from its vendor and restart the app. If it doesn't, [report it](/wiki/start/help/report-a-problem/) with the panel's name.

## Still stuck

Check [Known issues](/wiki/start/help/known-issues/), then [report the problem](/wiki/start/help/report-a-problem/).
