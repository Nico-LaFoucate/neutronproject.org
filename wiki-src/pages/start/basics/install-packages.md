---
title: Install with your package manager
status: guide
sub: For Ubuntu, Linux Mint, Pop!_OS, Debian, and Arch and its relatives.
description: Install Neutron on Ubuntu, Linux Mint, Pop!_OS, Debian, Arch, CachyOS, EndeavourOS or Manjaro with apt or pacman, and keep it updated with your system.
---

Pick your system, open a terminal and paste the commands one at a time. They ask for your password.

On another system, or if you'd rather not use a terminal, [download Collider](/download/) instead. You get the same Neutron either way.

## Ubuntu, Linux Mint, Pop!_OS, Debian

Works on Ubuntu 24.04 and newer, Linux Mint 22, Pop!_OS 24.04 and Debian 13.

<div class="codebox long">wget https://packages.neutronproject.org/apt/neutron-repository.deb</div>

<div class="codebox long">sudo apt install ./neutron-repository.deb</div>

<div class="codebox long">sudo apt update &amp;&amp; sudo apt install neutron-collider</div>

## Arch, CachyOS, EndeavourOS, Manjaro

<div class="codebox long">curl -O https://packages.neutronproject.org/arch/neutron-keyring.pkg.tar.zst &amp;&amp; sudo pacman -U neutron-keyring.pkg.tar.zst</div>

Paste this second command only once:

<div class="codebox long">printf '\n[neutron]\nSigLevel = Required\nServer = https://packages.neutronproject.org/arch/$arch\n' | sudo tee -a /etc/pacman.conf</div>

<div class="codebox long">sudo pacman -Syu neutron-collider</div>

## Then

Open **Neutron Collider** from your app menu and click **Set up**. It downloads the parts that run your apps into your home folder. After that, add your apps with Step 2 of [Installing Collider](/wiki/start/basics/install-collider/).

**Did you already use Neutron?** Run `/usr/bin/neutron setup` once and answer yes. Your apps and settings stay. The old copies of Neutron's own programs are moved aside, not deleted.

## Updates

Collider, Mud Hut and the `neutron` command now update with your system, like your other apps.

Neutron's own version of Wine is separate, because it lives in your home folder. To update it, click **Update Neutron** in Collider's Preferences, or run `neutron update`.

## Remove it

Removing the package leaves your Adobe apps, your settings and Neutron's Wine in your home folder. To delete those too, run `neutron uninstall` first. It asks before it deletes your apps.

**Ubuntu, Linux Mint, Pop!_OS, Debian:**

<div class="codebox long">sudo apt remove neutron-collider</div>

**Arch, CachyOS, EndeavourOS, Manjaro:**

<div class="codebox long">sudo pacman -Rns neutron-collider neutron-keyring</div>

Then open `/etc/pacman.conf` and delete the three lines that start with `[neutron]`.

## If something goes wrong

### "libc6:i386 but it is not installable"

This is on Ubuntu, Linux Mint, Pop!_OS and Debian. Your system doesn't have 32-bit libraries turned on. Run the three commands above from the start; the second one turns them on.

### "unable to satisfy dependency 'lib32-wayland' required by neutron-collider"

This is on Arch and its relatives. Your system doesn't have 32-bit libraries turned on. Open the settings file:

<div class="codebox long">sudo nano /etc/pacman.conf</div>

Find these two lines and remove the `#` in front of both:

<div class="codebox long">#[multilib]
#Include = /etc/pacman.d/mirrorlist</div>

Save the file and run the third command again.

## The signing key

The packages are signed. This is the key's fingerprint, if you want to check it:

<div class="codebox long">EF88 22D8 2DAE 988C E4E2 9418 AD60 F1E1 12C3 2CEF</div>
