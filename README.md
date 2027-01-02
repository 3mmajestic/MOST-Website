<h1 align="center">
  <img src="assets/flit-logo.svg" width="76" height="76" alt="Flit logo">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/flit-wordmark-dark.svg">
    <img src="assets/flit-wordmark-light.svg" height="60" alt="Flit">
  </picture>
</h1>

<div align="center">

**Different devices. One connection.**

![Status: In development](https://img.shields.io/badge/Status-In%20development-ff793d?style=flat-square) ![Platforms: Windows, Android, Linux, iPhone](https://img.shields.io/badge/Platforms-Windows%20%7C%20Android%20%7C%20Linux%20%7C%20iPhone-ff793d?style=flat-square) ![Planned price: Free](https://img.shields.io/badge/Planned%20price-Free-ff793d?style=flat-square)

<table align="center"><tr><td><strong>🇬🇧 English ✓</strong></td><td><a href="README.pl.md">🇵🇱 Polski</a></td></tr></table>

[Visit the website](https://3mmajestic.github.io/Flit-Website/) · [Try the interactive demo](https://3mmajestic.github.io/Flit-Website/demo/)

</div>

Flit is an app in development that sends files and text straight between Windows, Android, Linux and iPhone on a local network, encrypted from end to end. No cloud, no ads and no accounts. It was called MOST until Windows 0.1.28 and Android 0.3.30.

## Status

| | |
| --- | --- |
| Files, folders, text and links in both directions | Works, in test builds |
| Encrypted connections, trusted devices, QR pairing | Work; no independent security audit yet |
| Windows and Android | Beta versions |
| Linux | Beta version. In the project owner’s tests, version 0.1.0-dev (build 1) sent data both ways with an Android phone and with a Windows computer. |
| iPhone | Test version 0.4.0-beta (build 53). It works on the project owner’s iPhone with iOS 26. Not tested with Linux, older iOS versions or an iPad yet. You sign and install the IPA yourself; there is no release date for a stable version. |
| Source code | Public in [Flit](https://github.com/3mmajestic/Flit), MIT |

Windows 0.4.0-beta and Android 0.4.0-beta have GUI 3.0, a new look made of tiles. If the connection drops, the received part is kept for up to 24 hours: send the same file again and it continues where it stopped.

Linux 0.4.0-beta (build 5), Windows 0.4.0-beta (build 53) and Android 0.4.0-beta (build 53). Select the circle on each device’s tile to send the same files and text to several devices. Flit connects to each in turn and checks its key or asks you to compare codes. Recipients can keep their current version. Flit now resumes discovery after a brief network outage. It also keeps looking for devices without a router, for example when two computers are connected directly by cable.

If you pick a device from the list and another device has the same name, Flit asks you to compare codes on every new connection, even for a single recipient. After you rename a trusted device, compare codes once and let Flit remember the new name. This works if no other device uses that name.

We haven’t tested these changes on a real phone or Windows PC yet. On Linux, we haven’t manually tested GNOME, KDE or Xfce.

Flit is an independent, non-commercial hobby project with no fixed release date. Do not send confidential files or the only copy of something important.

Get the beta versions from the [Download page](https://3mmajestic.github.io/Flit-Website/download/); each one starts with a risk warning. On Linux and iPhone, install updates manually. On Windows and Android through 0.4.0-beta, install the next update manually from the [releases of Flit](https://github.com/3mmajestic/Flit/releases); builds up to 0.1.28 / 0.3.30 are in the releases of this repository.

## The website

This repository holds the website, not the source code of the apps. HTML, CSS and JavaScript without a build step, published by GitHub Pages from `main`.

| File | What it does |
| --- | --- |
| `assets/site.css`, `assets/site.js` | The look of every page, the language, the menu, the search on the FAQ page |
| `assets/flit.css`, `assets/flit.js` | A simulation of the app: the tour on the home page and the [demo](https://3mmajestic.github.io/Flit-Website/demo/). Nothing real is read or sent |
| `assets/download.js`, `assets/risk.js` | The newest builds from GitHub, the check of a downloaded file (it is read only in the browser) and the warning before a download |
| `download/*.ipa` | The iPhone test version and its SHA-256. Its version, date, size and checksum are written in `assets/download.js` |
| `assets/qr-android.svg` | The QR code that opens the Android download on a phone |
| `assets/icons.svg` | Icons, the same as in the apps |
| `404.html` | Shown for an address that does not exist, so its links start with `/Flit-Website/` |

Texts are in the pages in both languages, in `data-en` and `data-pl`. Fonts: Bricolage Grotesque and DM Sans, SIL Open Font License 1.1 (`assets/fonts`).

[Roadmap](https://3mmajestic.github.io/Flit-Website/roadmap/) · [FAQ](https://3mmajestic.github.io/Flit-Website/faq/) · [Security](https://3mmajestic.github.io/Flit-Website/security/) · [Privacy](https://3mmajestic.github.io/Flit-Website/privacy/)

## A note from the author

I am building Flit out of a passion for technology and learning. If you like the project, consider leaving a star ⭐ - it is a simple way to support its development.

---

**Created by [3mmajestic](https://github.com/3mmajestic)** · [Discover FALA too 💙](https://github.com/3mmajestic/Fala)

Copyright © 2026 [3mmajestic](https://github.com/3mmajestic).
