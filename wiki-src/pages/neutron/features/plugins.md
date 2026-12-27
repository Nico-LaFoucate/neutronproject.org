---
title: Plugins and extensions
status: feature
sub: Third-party panels and audio plugins, in daily use.
---

Third-party plugins are in daily use: Captioneer and other third-party panels in Premiere Pro, and VST3 audio plugins in Premiere Pro.

To add plugins, see [Installing plugins](/wiki/start/basics/plugins/).

Most panels work. If one is blank or doesn't open, run `neutron doctor --prefix <prefix>`: it says when an extension's files are missing or changed. If it names your panel's extension, install the extension again from its vendor and restart the app. If it doesn't, [report it](/wiki/start/help/report-a-problem/) with the panel's name.

The aescripts + aeplugins manager runs. Installing plugins through it into your Adobe apps hasn't been tested yet; [reports welcome](https://github.com/Nico-LaFoucate/Neutron/issues).

If a plugin won't activate, or keeps asking to be activated again, see [Troubleshooting](/wiki/start/help/troubleshooting/).
