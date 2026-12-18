<h1 align="center">
  <img src="assets/most-logo.svg" width="76" height="76" alt="MOST logo">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/most-wordmark-dark.svg">
    <img src="assets/most-wordmark-light.svg" width="260" height="76" alt="MOST.">
  </picture>
</h1>

<div align="center">

**Different devices. One connection.**

![Status: In development](https://img.shields.io/badge/Status-In%20development-ff793d?style=flat-square) ![Platforms: Windows + Android](https://img.shields.io/badge/Platforms-Windows%20%2B%20Android-ff793d?style=flat-square) ![Planned price: Free](https://img.shields.io/badge/Planned%20price-Free-ff793d?style=flat-square)

<table align="center"><tr><td><strong>🇬🇧 English ✓</strong></td><td><a href="README.pl.md">🇵🇱 Polski</a></td></tr></table>

[Visit the website](https://3mmajestic.github.io/MOST-Website/) · [Try the interactive demo](https://3mmajestic.github.io/MOST-Website/demo/)

</div>

MOST is an application in development for direct, encrypted file sharing over a local network. The goal is a free, open-source, cross-platform experience without cloud transfers, ads or mandatory accounts.

## Key features

| Feature | Status |
| --- | --- |
| Local network transfers | Experimental |
| Encrypted connections | Experimental |
| No cloud, ads or mandatory accounts | Design goal |
| Free app, no subscriptions | Project goal |
| Open source and multiple platforms | Planned |

## Development status

Windows 0.1.27-dev and Android 0.3.29-dev passed 341 automated tests in total, including stability tests of long, repeated and interrupted transfers. Transfers between a phone and a computer over Wi-Fi reached about 50–65 MiB/s in our tests. Both apps install signed test builds from this repository's releases.

Both apps stream data in 64 KiB binary blocks. If the connection drops, the received part is kept for up to 24 hours: send the same file again and it continues where it stopped. SHA-256 still checks the whole file.

MOST is an independent, non-commercial hobby project with no fixed release date. Security and privacy are priorities, but the app has not undergone an independent security audit.

Download the development builds from the [Download page](https://3mmajestic.github.io/MOST-Website/download/); each one starts with a risk warning. Latest information: [roadmap](https://3mmajestic.github.io/MOST-Website/roadmap/).

## Website and demo

This repository contains the MOST website, not the application source code.

The [demo](https://3mmajestic.github.io/MOST-Website/demo/) showcases the GUI 2.0 concept and simulates connections and transfers - it does not transfer real files.

[Roadmap](https://3mmajestic.github.io/MOST-Website/roadmap/) · [FAQ](https://3mmajestic.github.io/MOST-Website/faq/) · [Security](https://3mmajestic.github.io/MOST-Website/security/) · [Privacy](https://3mmajestic.github.io/MOST-Website/privacy/)

## Technology

HTML, CSS and JavaScript. Published through GitHub Pages from the `main` branch.

## A note from the author

I am building MOST out of a passion for technology and learning. If you like the project, consider leaving a star ⭐ - it is a simple way to support its development.

---

**Created by [3mmajestic](https://github.com/3mmajestic)** · [Discover FALA too 💙](https://github.com/3mmajestic/Fala)

Copyright © 2026 [3mmajestic](https://github.com/3mmajestic).
