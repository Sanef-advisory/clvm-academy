# @clvm/academy

CLVM Academy — gratis e-learningplatform over contract- en leveranciersmanagement (CLM/VMS). Onderdeel van [CLVM](https://www.clvm.nl), beschikbaar als losstaand, open-source package onder Apache 2.0.

## Over dit project

CLVM Academy is het gratis leerplatform van [CLVM](https://www.clvm.nl) — een platform dat organisaties (vooral gemeenten) helpt om contract- en leveranciersmanagement te versnellen van een verspreid, reactief archief naar een datagedreven en proactief sturingsmodel, met AI-ondersteuning bij contractanalyse en zonder de gebruikelijke lange implementatietrajecten.

Deze module — de leeromgeving met theorie, mini-toetsen en bewijs van deelname — is als losstaand onderdeel open source gemaakt onder de Apache License 2.0. De volledige CLVM-applicatie (contractbeheer, leveranciersmanagement, AI-ondersteuning) blijft een betaald, gesloten product, te vinden op [www.clvm.nl](https://www.clvm.nl).

CLVM probeert bij te dragen aan duurzaam ondernemen: een deel van de opbrengsten van het betaalde platform wordt ingezet om deze Academy gratis toegankelijk te houden voor iedereen. Open source maken van deze module is daar een uitvloeisel van — kennis en werking delen, niet alleen achter een betaalmuur.

## About this project

CLVM Academy is the free learning platform of [CLVM](https://www.clvm.nl) — a platform that helps organizations (municipalities in particular) accelerate contract and supplier management from a scattered, reactive archive to a data-driven, proactive governance model, with AI-assisted contract analysis and without the usual lengthy implementation projects.

This module — the learning environment with theory, mini-quizzes, and certificate of participation — has been open-sourced as a standalone component under the Apache License 2.0. The full CLVM application (contract management, supplier management, AI support) remains a paid, closed-source product, available at [www.clvm.nl](https://www.clvm.nl).

CLVM aims to contribute to sustainable business practices: part of the revenue from the paid platform is used to keep this Academy freely accessible to everyone. Open-sourcing this module is an extension of that idea — sharing knowledge and functionality, not just keeping it behind a paywall.

## Wat dit package doet

`LearnPage` is een complete, op zichzelf staande React-pagina: introductie, theoriemodules, mini-toetsen, een eindtoets en een bewijs van deelname (downloaden of mailen). De pagina heeft geen props, geen tenant- of auth-koppeling met een host-app — alleen een kleine backend-API (zie onder) en i18next voor vertalingen.

## Gebruik

```jsx
import { LearnPage } from '@clvm/academy'

function TrainingRoute() {
  return <LearnPage />
}
```

## Peer dependencies

Verwacht in de host-app aanwezig: `react`, `react-dom`, `react-i18next` (met `i18next` geïnitialiseerd), `react-markdown`, `remark-gfm`, `dompurify`. Allemaal MIT-gelicentieerd, met uitzondering van `dompurify` (dual-licensed MPL-2.0 / Apache-2.0 — compatibel).

## Vertalingen

Alle teksten lopen via `react-i18next` onder de namespace `learnPage.*`. De volledige sleutel-set staat in de host-app's `src/i18n/nl.json` en `en.json` (zoek op `"learnPage"`). Een standalone consument moet deze keys zelf aanleveren via zijn eigen i18next-config.

## Benodigde backend-API

`LearnPage` praat met de host-app via gewone `fetch()`-calls naar relatieve paden. Een standalone implementatie moet deze endpoints aanbieden:

| Methode | Pad | Doel |
|---|---|---|
| GET | `/api/training/modules` | Theoriemodules + quizvragen ophalen |
| POST | `/api/training/visit` | Bezoek loggen (analytics, optioneel) |
| GET | `/api/training/progress?email=` | Opgeslagen voortgang herstellen |
| POST | `/api/training/progress` | Voortgang opslaan |
| POST | `/api/training/send-code` | Verificatiecode mailen (voortgang herstellen) |
| POST | `/api/training/verify-code` | Verificatiecode controleren |
| POST | `/api/training/certificate-email` | Bewijs van deelname mailen |

Zie `server.js` in de hoofd-repo voor een referentie-implementatie (PostgreSQL + Azure Communication Services voor e-mail).

## Licentie

Apache License 2.0 — zie [LICENSE](./LICENSE).
