<h1 align="center">
  <img src="assets/flit-logo.svg" width="76" height="76" alt="Flit logo">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/flit-wordmark-dark.svg">
    <img src="assets/flit-wordmark-light.svg" height="60" alt="Flit">
  </picture>
</h1>

<div align="center">

**Różne urządzenia. Jedno połączenie.**

![Status: W rozwoju](https://img.shields.io/badge/Status-W%20rozwoju-ff793d?style=flat-square) ![Platformy: Windows, Android, Linux, iPhone](https://img.shields.io/badge/Platformy-Windows%20%7C%20Android%20%7C%20Linux%20%7C%20iPhone-ff793d?style=flat-square) ![Cena docelowa: Darmowy](https://img.shields.io/badge/Cena%20docelowa-Darmowy-ff793d?style=flat-square)

<table align="center"><tr><td><a href="README.md">🇬🇧 English</a></td><td><strong>🇵🇱 Polski ✓</strong></td></tr></table>

[Odwiedź stronę](https://3mmajestic.github.io/Flit-Website/) · [Wypróbuj interaktywne demo](https://3mmajestic.github.io/Flit-Website/demo/)

</div>

Flit to rozwijana aplikacja, która przesyła pliki i tekst prosto między Windows, Androidem, Linuksem i iPhone’em w sieci lokalnej, szyfrując je od końca do końca. Bez chmury, reklam i kont. Do wersji Windows 0.1.28 i Android 0.3.30 nazywał się MOST.

## Stan

| | |
| --- | --- |
| Pliki, foldery, tekst i linki w obie strony | Działa, w wersjach testowych |
| Szyfrowanie, zaufane urządzenia, parowanie przez QR | Działa; bez niezależnego audytu bezpieczeństwa |
| Windows i Android | Wersje beta |
| Linux | Wersja beta. W próbach właściciela projektu wersja 0.1.0-dev (build 1) przesłała dane w obie strony między Linuksem a telefonem z Androidem oraz komputerem z Windows. |
| iPhone | Wersja testowa 0.4.0-beta (build 53). Działa na iPhonie właściciela projektu z systemem iOS 26. Bez prób z Linuksem, starszym iOS i iPadem. Plik IPA podpisujesz i instalujesz samodzielnie; nie ma daty stabilnego wydania. |
| Kod źródłowy | Publiczny w [Flit](https://github.com/3mmajestic/Flit), MIT |

Windows 0.4.0-beta i Android 0.4.0-beta mają GUI 3.0, nowy wygląd z kafli. Po zerwaniu połączenia odebrana część jest trzymana do 24 godzin: wyślij ten sam plik ponownie, a ruszy od miejsca przerwania.

Linux 0.4.0-beta (build 5), Windows 0.4.0-beta (build 53) i Android 0.4.0-beta (build 53). Zaznacz kółko na kafelku każdego urządzenia, do którego chcesz wysłać te same pliki i tekst. Flit łączy się z każdym po kolei i sprawdza jego klucz albo prosi o porównanie kodów. Odbiorcy nie muszą aktualizować aplikacji. Po krótkiej przerwie w sieci Flit sam wznawia wyszukiwanie. Szuka urządzeń także bez routera, na przykład gdy dwa komputery są połączone kablem.

Gdy wybierasz z listy urządzenie o takiej samej nazwie jak inne, Flit prosi o porównanie kodów przy każdym nowym połączeniu, nawet przy jednym odbiorcy. Po zmianie nazwy zaufanego urządzenia wystarczy raz porównać kody i pozwolić Flitowi zapamiętać nową nazwę, o ile nie używa jej inne urządzenie.

Nowości czekają jeszcze na próby na prawdziwym telefonie i komputerze z Windows. Na Linuksie nie sprawdziliśmy ręcznie GNOME, KDE ani Xfce.

Flit jest niezależnym projektem hobbystycznym, bez nastawienia na zysk i bez ustalonej daty premiery. Nie wysyłaj poufnych plików ani jedynej kopii czegoś ważnego.

Wersje beta pobierzesz ze [strony Pobierz](https://3mmajestic.github.io/Flit-Website/download/); każda zaczyna od ostrzeżenia o ryzyku. Na Linuksie i iPhonie aktualizacje instalujesz ręcznie. Na Windows i Androidzie do 0.4.0-beta włącznie następną aktualizację zainstaluj ręcznie z [wydań Flit](https://github.com/3mmajestic/Flit/releases); wersje do 0.1.28 / 0.3.30 są w wydaniach tego repozytorium.

## Strona

To repozytorium zawiera stronę, nie kod aplikacji. HTML, CSS i JavaScript bez etapu budowania, publikowane przez GitHub Pages z gałęzi `main`.

| Plik | Co robi |
| --- | --- |
| `assets/site.css`, `assets/site.js` | Wygląd wszystkich stron, język, menu, wyszukiwarka na stronie FAQ |
| `assets/flit.css`, `assets/flit.js` | Symulacja aplikacji: pokaz na stronie głównej i [demo](https://3mmajestic.github.io/Flit-Website/demo/). Nic prawdziwego nie jest czytane ani wysyłane |
| `assets/download.js`, `assets/risk.js` | Najnowsze wersje z GitHuba, sprawdzanie pobranego pliku (czytany jest tylko w przeglądarce) i ostrzeżenie przed pobraniem |
| `download/*.ipa` | Wersja testowa na iPhone’a i jej SHA-256. Jej wersja, data, rozmiar i suma są wpisane w `assets/download.js` |
| `assets/qr-android.svg` | Kod QR, który otwiera pobieranie wersji na Androida w telefonie |
| `assets/icons.svg` | Ikony, te same co w aplikacjach |
| `404.html` | Strona dla nieistniejącego adresu, dlatego jej linki zaczynają się od `/Flit-Website/` |

Teksty są w stronach w obu językach, w `data-en` i `data-pl`. Czcionki: Bricolage Grotesque i DM Sans, SIL Open Font License 1.1 (`assets/fonts`).

[Plan rozwoju](https://3mmajestic.github.io/Flit-Website/roadmap/) · [FAQ](https://3mmajestic.github.io/Flit-Website/faq/) · [Bezpieczeństwo](https://3mmajestic.github.io/Flit-Website/security/) · [Prywatność](https://3mmajestic.github.io/Flit-Website/privacy/)

## Wiadomość od autora

Tworzę Flita z pasji do technologii i chęci nauki. Jeśli podoba Ci się ten projekt, możesz zostawić gwiazdkę ⭐ - to miły sposób na wsparcie jego rozwoju.

---

**Created by [3mmajestic](https://github.com/3mmajestic)** · [Poznaj także FALĘ 💙](https://github.com/3mmajestic/Fala)

Copyright © 2026 [3mmajestic](https://github.com/3mmajestic).
