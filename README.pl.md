<h1 align="center">
  <img src="assets/most-logo.svg" width="76" height="76" alt="MOST logo">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/most-wordmark-dark.svg">
    <img src="assets/most-wordmark-light.svg" width="260" height="76" alt="MOST.">
  </picture>
</h1>

<div align="center">

**Różne urządzenia. Jedno połączenie.**

![Status: W rozwoju](https://img.shields.io/badge/Status-W%20rozwoju-ff793d?style=flat-square) ![Platformy: Windows + Android](https://img.shields.io/badge/Platformy-Windows%20%2B%20Android-ff793d?style=flat-square) ![Cena docelowa: Darmowy](https://img.shields.io/badge/Cena%20docelowa-Darmowy-ff793d?style=flat-square)

<table align="center"><tr><td><a href="README.md">🇬🇧 English</a></td><td><strong>🇵🇱 Polski ✓</strong></td></tr></table>

[Odwiedź stronę](https://3mmajestic.github.io/MOST-Website/) · [Wypróbuj interaktywne demo](https://3mmajestic.github.io/MOST-Website/demo/)

</div>

MOST to rozwijana aplikacja do bezpośredniego, szyfrowanego przesyłania plików w sieci lokalnej. Docelowo ma być darmowa, wieloplatformowa i open source, bez transferów przez chmurę, reklam i obowiązkowych kont.

## Najważniejsze cechy

| Funkcja | Status |
| --- | --- |
| Transfery w sieci lokalnej | Eksperymentalne |
| Szyfrowanie połączeń | Eksperymentalne |
| Bez chmury, reklam i obowiązkowych kont | Założenie projektu |
| Darmowa aplikacja, bez abonamentów | Cel projektu |
| Open source i wiele platform | Planowane |

## Status rozwoju

Windows 0.1.27-dev i Android 0.3.29-dev przeszły łącznie 341 testów automatycznych, w tym testy stabilności długich, wielokrotnych i przerwanych transferów. W naszych testach transfer przez Wi-Fi między telefonem a komputerem osiągnął około 50–65 MiB/s. Obie aplikacje instalują podpisane wersje testowe z wydań tego repozytorium.

Obie aplikacje przesyłają dane binarnymi blokami po 64 KiB. Po zerwaniu połączenia odebrana część jest trzymana do 24 godzin: wyślij ten sam plik ponownie, a transfer ruszy od miejsca przerwania. SHA-256 nadal sprawdza cały plik.

MOST jest niezależnym projektem hobbystycznym, bez nastawienia na zysk i bez ustalonej daty premiery. Bezpieczeństwo i prywatność są priorytetami, jednak aplikacja nie przeszła niezależnego audytu bezpieczeństwa.

Wersje rozwojowe pobierzesz ze [strony Pobierz](https://3mmajestic.github.io/MOST-Website/download/); każda zaczyna od ostrzeżenia o ryzyku. Aktualne informacje: [roadmapa](https://3mmajestic.github.io/MOST-Website/roadmap/).

## Strona i demo

To repozytorium zawiera stronę internetową MOST-a, nie kod aplikacji.

[Demo](https://3mmajestic.github.io/MOST-Website/demo/) prezentuje koncepcję GUI 2.0 i symuluje połączenia oraz transfery - nie przesyła rzeczywistych plików.

[Roadmapa](https://3mmajestic.github.io/MOST-Website/roadmap/) · [FAQ](https://3mmajestic.github.io/MOST-Website/faq/) · [Bezpieczeństwo](https://3mmajestic.github.io/MOST-Website/security/) · [Prywatność](https://3mmajestic.github.io/MOST-Website/privacy/)

## Technologia

HTML, CSS i JavaScript. Publikacja przez GitHub Pages z gałęzi `main`.

## Wiadomość od autora

Tworzę MOST-a z pasji do technologii i chęci nauki. Jeśli podoba Ci się ten projekt, możesz zostawić gwiazdkę ⭐ - to miły sposób na wsparcie jego rozwoju.

---

**Created by [3mmajestic](https://github.com/3mmajestic)** · [Poznaj także FALĘ 💙](https://github.com/3mmajestic/Fala)

Copyright © 2026 [3mmajestic](https://github.com/3mmajestic).
