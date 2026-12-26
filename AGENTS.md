# Strona Flit: zasady pracy dla agentów

To repozytorium zawiera stronę Flit (dawniej MOST). Kod aplikacji i pełne zasady zespołu są w [MOST-Project](https://github.com/3mmajestic/MOST-Project/blob/main/AGENTS.md) i obowiązują także tutaj. Do właściciela pisz po polsku, krótko i konkretnie.

## Najważniejsze

- **Każda zmiana na `main` od razu publikuje stronę.** Bez wyraźnej zgody właściciela: żadnego merge ani zmian na `main`.
- Gałąź `codex/<temat>` albo `claude/<temat>` od aktualnego `main`, zmiany przez Pull Request.
- Stronę prowadzi Codex, sprawdza Claude Code. Najwyżej dwie rundy uwag, spór rozstrzyga właściciel.
- Opis PR: co, dlaczego, jak sprawdzone, czego nie sprawdzono.
- Każdą zmianę w aplikacji opisz na stronie, dopiero po udanym wydaniu i sprawdzeniu jego plików.
- Repozytorium jest publiczne, a jego pliki trafiają też na stronę. Żadnych haseł, tokenów ani prywatnych danych.

## Treść

- Każdy tekst w dwóch językach: `data-en` i `data-pl`. README też po polsku i angielsku.
- Pisz tylko to, co jest prawdą w wydanej wersji. Wersje beta, brak audytu i wersję testową na iPhone’a nazywaj wprost.
- Nie pokazuj syntetycznych benchmarków.
- Wersje, devlogi, FAQ, plan i liczby testów zmienia się ręcznie. Linki do pobrania biorą się z wydań na GitHubie. Wyjątek to iPhone: plik IPA i jego `.sha256` leżą w `download/`, a wersję, datę, rozmiar i sumę zmienia się w `IPHONE` w `assets/download.js`.
- Nazwy MOST w adresach, plikach wydań i nazwach repozytoriów zostają.

## Kod

- Zwykły HTML, CSS i JavaScript, bez etapu budowania. HTML edytuje się ręcznie.
- CSP bez skryptów i stylów wpisanych w HTML. Żadnych zewnętrznych zasobów, śledzenia ani ciasteczek; jedyne połączenie na zewnątrz to `api.github.com`.
- Wygląd ten sam co GUI 3.0 w aplikacji.
- Demo (`assets/flit.js`) ma zachowywać się jak aplikacja. Porównuj je z kodem w MOST-Project.

## Przed PR

To repozytorium nie ma testów automatycznych. Otwórz zmienione strony lokalnie i sprawdź: oba języki, widok telefonu i komputera, konsolę przeglądarki, linki i demo, jeśli było ruszane. Po wydaniu aplikacji sprawdź też na stronie pobierania linki do ZIP i APK oraz sumy SHA-256.
