export const QUIZ_QUESTIONS = [
  // ── Theorie-0: Wat is een zakelijk contract + waarom CLM ─────────────────
  {
    id: 37, part: 'A', moduleKey: 'Theorie-0', label: 'Wat is een zakelijk contract', type: 'mc',
    question: 'Wat maakt een zakelijk contract juridisch bindend?',
    options: [
      'Het moet altijd door een notaris worden opgesteld',
      'Het is een officiële, schriftelijke overeenkomst die verplichtingen, afspraken en rechten vastlegt en door beide partijen wordt ondertekend',
      'Het moet minimaal vijf jaar geldig zijn',
      'Het wordt pas geldig na goedkeuring door de Kamer van Koophandel',
    ],
    correct: 1,
  },
  {
    id: 38, part: 'A', moduleKey: 'Theorie-0', label: 'Wat is een zakelijk contract', type: 'mc',
    question: 'Wat is het grootste risico als je géén actief contractmanagement toepast na het ondertekenen?',
    options: [
      'Leveranciers vragen automatisch lagere prijzen',
      'Contracten verdwijnen in "een la" — stilzwijgende verlengingen, niet-nagekomen afspraken en onnodige kosten worden gemist',
      'Medewerkers kunnen het contract niet meer aanpassen',
      'Het contract verliest automatisch zijn geldigheid na één jaar',
    ],
    correct: 1,
  },
  {
    id: 39, part: 'A', moduleKey: 'Theorie-0', label: 'Wat is een zakelijk contract', type: 'mc',
    question: 'Welke onderdelen moeten absoluut in elk zakelijk contract staan?',
    options: [
      'Alleen de prijs en de looptijd',
      'Naam van de accountmanager en het projectplan',
      'Partijen, prestatie/omschrijving, looptijd, prijs, aansprakelijkheid en ontbindingsregels',
      'KPI\'s en SLA\'s zijn voldoende; juridische onderdelen zijn optioneel',
    ],
    correct: 2,
  },
  // ── Theorie-1: Het inkoopproces ───────────────────────────────────────────
  {
    id: 35, part: 'A', moduleKey: 'Theorie-1', label: 'Het inkoopproces', type: 'mc',
    question: 'Welke drie activiteiten onderscheidt PIANOo in fase 3 (Uitvoeren opdracht) van het inkoopproces?',
    options: [
      'Specificeren, gunnen en contracteren',
      'Contractbeheer, contractmanagement en leveranciersmanagement',
      'Marktconsultatie, selectie en evaluatie',
      'Behoeftestelling, aanbesteden en afsluiten',
    ],
    correct: 1,
  },
  // ── Theorie-2: Twee begrippen ─────────────────────────────────────────────
  {
    id: 1, part: 'A', moduleKey: 'Theorie-2', label: 'Contractbeheer vs. contractmanagement', type: 'mc',
    question: 'Wat is het belangrijkste verschil tussen contractbeheer en contractmanagement?',
    options: [
      'Contractbeheer is voor inkoop, contractmanagement voor juristen',
      'Contractbeheer = administratief vastleggen/bewaken; contractmanagement = sturen op nakoming en prestatie',
      'Ze betekenen hetzelfde',
      'Contractmanagement gebeurt vóór het tekenen, contractbeheer erna',
    ],
    correct: 1,
  },
  // ── Theorie-3: Contractvormen ─────────────────────────────────────────────
  {
    id: 2, part: 'A', moduleKey: 'Theorie-3', label: 'Contractvormen', type: 'mc',
    question: 'Wanneer gebruik je een raamovereenkomst in plaats van een inkooporder?',
    options: [
      'Bij een eenmalige inkoop met alle details bekend',
      'Alleen bij Europese aanbestedingen',
      'Bij regelmatig terugkerende inkoop waarvan prijs/kortingen bekend zijn maar details (aantal/leverdatum) nog niet',
      'Nooit bij de overheid',
    ],
    correct: 2,
  },
  {
    id: 26, part: 'A', moduleKey: 'Theorie-3', label: 'Contractvormen', type: 'mc',
    question: 'Welke overeenkomst is wettelijk verplicht als een externe partij persoonsgegevens verwerkt?',
    options: [
      'Raamovereenkomst',
      'Verwerkersovereenkomst (AVG art. 28)',
      'Dienstverleningsovereenkomst',
      'Concessieovereenkomst',
    ],
    correct: 1,
  },
  // ── Theorie-4: Levend document ────────────────────────────────────────────
  {
    id: 8, part: 'A', moduleKey: 'Theorie-4', label: 'Levend document', type: 'mc',
    question: 'Waarom wordt een contract een "levend document" genoemd?',
    options: [
      'Omdat het digitaal is opgeslagen en altijd beschikbaar is',
      'Omdat meerdere gebruikers het tegelijk kunnen bewerken',
      'Omdat de omgeving verandert tijdens de looptijd en het contract moet meebewegen met die wijzigingen',
      'Omdat het automatisch verlengt als de looptijd afloopt',
    ],
    correct: 2,
  },
  {
    id: 10, part: 'A', moduleKey: 'Theorie-4', label: 'Levend document', type: 'mc',
    question: 'Wat moet er gebeuren bij een wezenlijke wijziging van een Europees aanbesteed contract?',
    options: [
      'Een addendum volstaat, mits alle partijen akkoord zijn',
      'Niets — de opdrachtgever mag zelfstandig beslissen',
      'Er moet een nieuwe Europese aanbesteding worden gehouden',
      'De wijziging is toegestaan zolang de meerwaarde onder het EU-drempelbedrag blijft',
    ],
    correct: 2,
  },
  {
    id: 28, part: 'A', moduleKey: 'Theorie-4', label: 'Levend document', type: 'mc',
    question: 'Welk drempelbedrag geldt voor dienstenopdrachten van een decentrale overheid voor een Europese aanbesteding (2026–2027)? (bron: PIANOo)',
    options: [
      '€ 140.000 excl. btw — centrale overheid',
      '€ 221.000 excl. btw — decentrale overheid',
      '€ 5.404.000 excl. btw — werkopdrachten',
      '€ 500.000 excl. btw — geen officieel drempelbedrag',
    ],
    correct: 1,
  },
  // ── Theorie-5: BSC introductie ────────────────────────────────────────────
  {
    id: 21, part: 'A', moduleKey: 'Theorie-5', label: 'Balanced Scorecard — Introductie', type: 'mc',
    question: 'Wat is het voornaamste doel van de Balanced Scorecard in contractmanagement?',
    options: [
      'Uitsluitend kosten besparen',
      'Financiële én niet-financiële prestaties in balans brengen voor een volledig strategisch beeld',
      'Contracten sneller juridisch afsluiten',
      'Leveranciers rangschikken op laagste prijs',
    ],
    correct: 1,
  },
  // ── Theorie-6: BSC vier perspectieven ────────────────────────────────────
  {
    id: 22, part: 'A', moduleKey: 'Theorie-6', label: 'Balanced Scorecard — Vier perspectieven', type: 'mc',
    question: 'Welk BSC-perspectief meet de naleving van SLA\'s en leverancierstevredenheid?',
    options: [
      'Financieel — Kostenefficiëntie',
      'Interne Bedrijfsprocessen — Procesoptimalisatie',
      'Klant & Leverancier — Relatiekwaliteit',
      'Leer & Groei — Toekomstbestendigheid',
    ],
    correct: 2,
  },
  {
    id: 23, part: 'A', moduleKey: 'Theorie-6', label: 'Balanced Scorecard — Vier perspectieven', type: 'mc',
    question: 'Welke vier perspectieven vormen de Balanced Scorecard zoals toegepast in de CLM-app?',
    options: [
      'Financieel, Operationeel, Juridisch en Innovatie',
      'Financieel, Klant & Leverancier, Interne Bedrijfsprocessen en Leer & Groei',
      'Strategie, Uitvoering, Control en Evaluatie',
      'Kosten, Kwaliteit, Risico en Groei',
    ],
    correct: 1,
  },
  // ── Theorie-7: BSC strategische waarde ───────────────────────────────────
  {
    id: 24, part: 'A', moduleKey: 'Theorie-7', label: 'Balanced Scorecard — Strategische waarde', type: 'mc',
    question: 'Welk BSC-perspectief richt zich op trainingsuren en adoptie van nieuwe contracttechnologie?',
    options: [
      'Spend control',
      'Leverancierscore',
      'Risico\'s',
      'Leer & Groei — Toekomstbestendigheid',
    ],
    correct: 3,
  },
  {
    id: 25, part: 'A', moduleKey: 'Theorie-7', label: 'Balanced Scorecard — Strategische waarde', type: 'mc',
    question: 'Wat is het fundamentele verschil tussen traditioneel contractmanagement en de BSC-aanpak?',
    options: [
      'Traditioneel contractmanagement is sneller in uitvoering',
      'Traditioneel contractmanagement focust uitsluitend op kosten; de BSC brengt financiële én niet-financiële waarde in balans',
      'De BSC is uitsluitend bedoeld voor grote organisaties',
      'Er is geen verschil — beide methoden sturen op dezelfde KPI\'s',
    ],
    correct: 1,
  },
  // ── Theorie-8: Contractvolwassenheid ─────────────────────────────────────
  {
    id: 3, part: 'A', moduleKey: 'Theorie-8', label: 'Contractvolwassenheid', type: 'mc',
    question: 'Vanaf welke volwassenheidsfase wordt aanbevolen te starten met contractmanagement?',
    options: ['Fase 1', 'Fase 2', 'Fase 3', 'Fase 5'],
    correct: 2,
  },
  {
    id: 4, part: 'A', moduleKey: 'Theorie-8', label: 'Contractvolwassenheid', type: 'mc',
    question: 'Waarom is fase 3 het minimale streefniveau voor contractmanagement?',
    options: [
      'Fase 3 is wettelijk verplicht voor alle overheidscontracten',
      'Fase 3 heeft de meeste automatiseringsmogelijkheden',
      'Vanaf fase 3 kun je contract compliance borgen op gemeentebrede raamcontracten',
      'Fase 3 is goedkoper in uitvoering dan fase 1 of 2',
    ],
    correct: 2,
  },
  // ── Theorie-9: De vijf rollen bij CLM ────────────────────────────────────
  {
    id: 5, part: 'A', moduleKey: 'Theorie-9', label: 'De vijf rollen bij CLM', type: 'mc',
    question: 'Welke vijf rollen zijn er bij Contract en Leveranciersmanagement?',
    options: [
      'Directeur, Manager, Beheerder, Assistent en Stagiair',
      'Contracteigenaar, contractmanager, servicemanager, contractbeheerder en procesbeheerder',
      'Inkoper, jurist, controller, contractmanager en IT-beheerder',
      'Aanbesteder, gunner, leverancier, contractant en auditor',
    ],
    correct: 1,
  },
  {
    id: 27, part: 'A', moduleKey: 'Theorie-9', label: 'De vijf rollen bij CLM', type: 'mc',
    question: 'Wat is het verschil tussen de contracteigenaar en de contractmanager?',
    options: [
      'Er is geen verschil; het zijn synoniemen',
      'De contracteigenaar is strategisch (kaders en escalaties); de contractmanager is operationeel (dagelijks beheer van afspraken)',
      'De contractmanager is eindverantwoordelijk; de contracteigenaar ondersteunt',
      'De contracteigenaar werkt alleen bij grote organisaties',
    ],
    correct: 1,
  },
  // ── Theorie-10: Systemen voor contractregistratie ────────────────────────
  {
    id: 6, part: 'A', moduleKey: 'Theorie-10', label: 'Systemen en valkuilen', type: 'mc',
    question: 'Wat is het grootste nadeel van Excel voor contractbeheer?',
    options: [
      'Het is te duur',
      'Het mist een rappel-/signaleringsfunctie',
      'Het kan geen bedragen optellen',
      'Het is niet AVG-proof',
    ],
    correct: 1,
  },
  {
    id: 7, part: 'A', moduleKey: 'Theorie-10', label: 'Systemen en valkuilen', type: 'mc',
    question: 'Wat is het risico van "te veel verplichte velden" in een contractregistratiesysteem?',
    options: [
      'De licentie wordt duurder',
      'Medewerkers stoppen met invullen → het systeem raakt onbetrouwbaar',
      'De rapportages worden te lang',
      'Er is geen risico',
    ],
    correct: 1,
  },
  // ── Theorie-11: Welke contracten ga je managen? ───────────────────────────
  {
    id: 9, part: 'A', moduleKey: 'Theorie-11', label: 'Welke contracten managen', type: 'mc',
    question: 'Wie is meestal de beste contractmanager?',
    options: [
      'De inkoper',
      'De jurist',
      'Een vakspecialist met de meeste inhoudskennis',
      'De budgethouder',
    ],
    correct: 2,
  },
  {
    id: 11, part: 'A', moduleKey: 'Theorie-11', label: 'Welke contracten managen', type: 'mc',
    question: 'Wat zijn de twee gangbare manieren om te bepalen welke contracten je actief gaat managen?',
    options: [
      'Op basis van contractleeftijd en inkoopprijs',
      'Op basis van leveranciersnaam en contractduur',
      'Alle Europees aanbestede contracten, én indeling via risicomatrix of Kraljic-matrix',
      'Via het aantal bijlagen en de complexiteit van het contract',
    ],
    correct: 2,
  },
  {
    id: 12, part: 'A', moduleKey: 'Theorie-11', label: 'Welke contracten managen', type: 'mc',
    question: 'Welk nadeel heeft de Kraljic-matrix voor een overheidsorganisatie?',
    options: [
      'Hij is te ingewikkeld',
      'Hij is gemaakt voor private partijen en stuurt op winst/waarde, terwijl een contract met lage waarde tóch grote impact op burgers kan hebben',
      'Hij werkt alleen voor IT-contracten',
      'Hij is verboden bij aanbestedingen',
    ],
    correct: 1,
  },
  // ── Theorie-12: Sturen op prestatie: KPI's en dashboard ──────────────────
  {
    id: 13, part: 'A', moduleKey: 'Theorie-12', label: "KPI's en dashboard", type: 'mc',
    question: 'Welke zes stuurelementen staan vast op het Portfolio Dashboard?',
    options: [
      'Leverancier, Contract, Budget, Planning, Kwaliteit en Status',
      'Kwaliteit, Geld, Risico\'s, Organisatie, Informatie en Tijd',
      'Scope, Planning, Budget, Kwaliteit, Communicatie en Risico\'s',
      'Kosten, Baten, Risico\'s, Kansen, Doelen en Resultaten',
    ],
    correct: 1,
  },
  {
    id: 29, part: 'A', moduleKey: 'Theorie-12', label: "KPI's en dashboard", type: 'mc',
    question: 'Wat is "value leakage" in de context van contractmanagement?',
    options: [
      'Vertrouwelijke contractinformatie die uitlekt naar derden',
      'Financieel verlies doordat je betaalt voor ongebruikte licenties, stilzwijgende verlengingen mist of onjuiste prijsindexaties niet corrigeert',
      'Het verschil tussen de contractwaarde en de werkelijke marktwaarde',
      'Prestatieverlies doordat leveranciers te laat leveren',
    ],
    correct: 1,
  },
  {
    id: 30, part: 'A', moduleKey: 'Theorie-12', label: "KPI's en dashboard", type: 'mc',
    question: 'Welke EU-richtlijn maakt organisaties direct verantwoordelijk voor de beveiliging van hun gehele toeleveringsketen (supply chain)?',
    options: [
      'AVG (GDPR)',
      'NIS2-richtlijn',
      'Aanbestedingswet 2012',
      'DORA-verordening',
    ],
    correct: 1,
  },
  {
    id: 31, part: 'A', moduleKey: 'Theorie-12', label: "KPI's en dashboard", type: 'mc',
    question: 'Welk voordeel heeft een dedicated CLM-applicatie ten opzichte van Excel en gedeelde mappen?',
    options: [
      'Het is goedkoper in aanschaf en onderhoud',
      'Contracten worden automatisch verlengd zonder tussenkomst',
      'Automatische signalering van opzegtermijnen en één centrale bron voor contract, bijlagen en volledige historie',
      'Leveranciers kunnen zelf wijzigingen doorvoeren in het systeem',
    ],
    correct: 2,
  },
  // ── App-0: Portfolio Dashboard ────────────────────────────────────────────
  {
    id: 14, part: 'B', moduleKey: 'App-1', label: 'Portfolio Dashboard', type: 'mc',
    question: 'Welk scherm gebruik je voor administratief lijstbeheer en bulkacties, en welk voor dagelijkse sturing per contract?',
    options: [
      'Dashboard voor lijstbeheer, Contractbeheer-scherm voor dagelijkse sturing',
      'Beiden zijn gelijkwaardig — het maakt niet uit welk je gebruikt',
      'Contractbeheer-scherm voor administratie en bulkacties, Dashboard voor dagelijkse sturing',
      'Het Rapportage-scherm voor lijstbeheer, Dashboard voor al het overige',
    ],
    correct: 2,
  },
  {
    id: 18, part: 'B', moduleKey: 'App-1', label: 'Portfolio Dashboard', type: 'mc',
    question: 'Hoe helpt het Portfolio Dashboard om contracten op tijd op te zeggen of te verlengen?',
    options: [
      'Via maandelijkse e-mailrapporten met alle verloopdata',
      'Via de snelfilter "Aflopende contracten" (30/60/90/120 dagen) en een conceptbrief genereren vanuit Contractbeheer',
      'De app stuurt automatisch opzeggingsbrieven naar de leverancier',
      'Via een extern signaleringssysteem buiten de app',
    ],
    correct: 1,
  },
  // ── App-1: Basis contractinformatie ──────────────────────────────────────
  {
    id: 15, part: 'B', moduleKey: 'App-2', label: 'Basis contractinformatie', type: 'mc',
    question: 'Welke velden zijn in de app verplicht bij het aanmaken van een contract?',
    options: [
      'Alle velden uit de minimumlijst',
      'Alleen Contractnummer',
      'Contracttitel, Leverancier en Totale contractwaarde',
      'Er zijn geen verplichte velden',
    ],
    correct: 2,
  },
  {
    id: 16, part: 'B', moduleKey: 'App-2', label: 'Basis contractinformatie', type: 'mc',
    question: 'Op welke tab in het Dashboard leg je de Kraljic-classificatie vast?',
    options: ['Spend control', 'Leverancierscore', 'Basis contractinformatie', 'Documenten'],
    correct: 2,
  },
  // ── App-3: Leverancierscore ───────────────────────────────────────────────
  {
    id: 17, part: 'B', moduleKey: 'App-4', label: 'Leverancierscore', type: 'mc',
    question: 'Op welke tab registreer je KPI-metingen en leveranciersbeoordelingen?',
    options: ['Leverancierscore', 'Contractuele afspraken', 'AI Analyse', 'Leveranciersnieuwtjes'],
    correct: 0,
  },
  // ── App-8: AI Lab ─────────────────────────────────────────────────────────
  {
    id: 19, part: 'B', moduleKey: 'App-9', label: 'AI Lab', type: 'mc',
    question: 'Wat is de gouden regel bij het gebruik van de AI-functies in de app?',
    options: [
      'AI beslist, de mens controleert achteraf',
      'AI stelt voor, de mens beslist en controleert vóór opslaan',
      'AI mag alleen door beheerders worden gebruikt',
      'AI-resultaten hoeven niet gecontroleerd te worden',
    ],
    correct: 1,
  },
  // ── App-12: Beheer en toegang ────────────────────────────────────────────
  {
    id: 20, part: 'B', moduleKey: 'App-13', label: 'Beheer en toegang', type: 'mc',
    question: 'Welke app-rol heeft de verantwoordelijkheid van "applicatiebeheerder" en op welk scherm werkt die?',
    options: [
      'De contractmanager, op het Portfolio Dashboard',
      'De contracteigenaar, op het Contractbeheer-scherm',
      'De beheerder / superadmin, op het scherm Gebruikers en Toegang',
      'De inkoper, op het Rapportagescherm',
    ],
    correct: 2,
  },
  // ── App-10: Kalender ─────────────────────────────────────────────────────
  {
    id: 33, part: 'B', moduleKey: 'App-11', label: 'Kalender', type: 'mc',
    question: 'Welke kleur heeft een einddatum-event in de Kalender?',
    options: [
      'Groen — contract gaat van start',
      'Paars — evaluatie-overleg gepland',
      'Oranje — verlengingsdatum of opzegtermijn',
      'Rood — contract loopt af, actie vereist',
    ],
    correct: 3,
  },
  // ── App-11/12: Contractbeheer ────────────────────────────────────────────
  {
    id: 32, part: 'B', moduleKey: 'App-12', label: 'Contractbeheer', type: 'mc',
    question: 'Je wilt tien verlopen contracten in één handeling op "Afgerond" zetten. Hoe doe je dat in het Contractbeheer-scherm?',
    options: [
      'Open elk contract afzonderlijk en wijzig de status handmatig',
      'Gebruik het statusfilter "Verlopen", selecteer de contracten en kies Bulkactie → Status wijzigen',
      'Ga naar het Portfolio Dashboard en gebruik de health-ring',
      'Exporteer naar Excel, wijzig de status en importeer opnieuw',
    ],
    correct: 1,
  },
  {
    id: 34, part: 'B', moduleKey: 'App-12', label: 'Contractbeheer', type: 'mc',
    question: 'Wat gebeurt er met een geüpload PDF-bestand in de Documenten-tab nadat het contract is opgeslagen?',
    options: [
      'Niets — het wordt alleen opgeslagen als download',
      'Het wordt automatisch geïndexeerd zodat AI-functies de inhoud kunnen doorzoeken',
      'Het wordt naar de contracteigenaar gemaild ter goedkeuring',
      'Het wordt omgezet naar Word voor bewerking',
    ],
    correct: 1,
  },
  {
    id: 36, part: 'B', moduleKey: 'App-10', label: 'Feature requests & KPI-evaluatie', type: 'mc',
    question: 'Welke drie criteria beschrijft de CLM-applicatie voor een goede KPI bij leveranciersevaluatie?',
    options: [
      'Subjectief, eenzijdig bepaald en zo uitgebreid mogelijk',
      'Objectief meetbaar, afgesproken met de leverancier en beperkt in aantal',
      'Alleen kwalitatief, altijd door de contractmanager bepaald en jaarlijks herzien',
      'Gebaseerd op gevoel, breed gedragen intern en minimaal 10 indicatoren',
    ],
    correct: 1,
  },
]

export const QUIZ_A = QUIZ_QUESTIONS.filter(q => q.part === 'A')
export const QUIZ_B = QUIZ_QUESTIONS.filter(q => q.part === 'B')
export const TOTAL_A = QUIZ_A.length
export const TOTAL_B = QUIZ_B.length
export const PASS_A = Math.ceil(TOTAL_A * 0.75)
export const PASS_B = Math.ceil(TOTAL_B * 0.75)
export const PASS_THRESHOLD = 19
export const TOTAL = QUIZ_QUESTIONS.length
