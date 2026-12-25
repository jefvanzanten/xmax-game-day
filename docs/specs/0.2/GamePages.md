# GamePages — gedetailleerd implementatieplan voor v0.2

**Status:** voorstel; dit document plant de implementatie, maar voert haar niet uit.  
**Doel:** alle 16 spellen uit de catalogus krijgen een eigen, bruikbare spelpagina in de bestaande app.  
**Hoofdafspraak:** voor ieder spel gebruiken we dezelfde paginaopbouw én doorlopen we dezelfde acht implementatiestappen, in dezelfde volgorde.

## 1. Uitgangspunten en afbakening

### Bestaande situatie

- De app in `app/` gebruikt SvelteKit 2, Svelte 5, TypeScript, Bun en `adapter-static`.
- `/` is de Spellenkast. De tegels zijn volgens de v0.1-specificatie nog niet klikbaar.
- `games/index.json` bevat 16 spellen met stabiele ID's, titel, spelersaantal, tijdsduur, bronverwijzingen en lokale bestandspaden.
- Elk spel heeft `spelregels.md`, `scenario/uitleg.md`, een doosbeeld en een spelbeeld. Carcassonne heeft daarnaast acht afzonderlijke lessen en veel meer instructiebeelden.
- Het overzicht laadt alleen de benodigde catalogusvelden en doosafbeeldingen. Dat blijft zo.
- De bestaande CSS in `app/src/routes/library.css` gebruikt globale elementselectors. Die mogen straks niet onbedoeld de speluitleg of een andere route opmaken.

### Referenties en voorrang

Visuele referenties:

1. [Carcassonne](../../design/mocks/spelpaginas/carcassonne.png): uitgebreide uitleg, voorbereidingsstappen, beurtvolgorde en meerdere scorevoorbeelden.
2. [Dixit](../../design/mocks/spelpaginas/dixit.png): rondes, kaartkeuzes, stemmen en een concreet rekenvoorbeeld.
3. [King of Tokyo](../../design/mocks/spelpaginas/king-of-tokyo.png): dobbelsteensymbolen, levens, energie en directe winst.
4. [Pokémon Wie ben ik?](../../design/mocks/spelpaginas/pokemon-wie-ben-ik.png): ja/nee-keuzes en het zichtbaar maken van wat wel en niet overblijft.

Functionele bronnen:

- [Producteisen](../../PRD.md).
- [Visuele speluitleg](../../concepts/GameGuide.md).
- [Spellenoverzicht](../../concepts/GameBrowser.md).
- [Bestaande GameLibrary-specificatie](../0.1/GameLibrary.md).
- [Spelcatalogus](../../../games/index.json) en [toelichting op bronmateriaal](../../../games/README.md).

**Voorrang bij verschillen:** de gecontroleerde editie en bijbehorende regels bepalen de uitleg; de catalogus bepaalt titel, spelersaantal en tijd; de mocks bepalen de visuele richting. Een mock is geen gezaghebbende spelregelbron. Tegenstrijdigheden eerst vastleggen en controleren, niet stilzwijgend overnemen of corrigeren.

### In scope

- Klikbare speltegels en een vaste URL per spel.
- Een complete, mobile-first spelpagina volgens de gezamenlijke opbouw hieronder.
- Korte uitleg, visuele stappen, één direct oefenvoorbeeld en links naar alle beschikbare voorbeelden.
- Rechtstreeks openen van een onderwerp of voorbeeld, inclusief vooruit/terug tussen bestaande lessen.
- Lokale afbeeldingen, optionele handleiding en optionele videolink.
- Statische productiebuild, foutpagina's, toegankelijkheid en tests voor de hele catalogus.
- Gericht aanvullen en herordenen van bestaande uitleg waar die nog niet voldoende is voor de pagina.

### Buiten scope

Accounts, evenementen, speelgroepen, scoreopslag, een digitale uitvoering van de spellen, timers, een eigen HITSTER-speler, favorieten, zoeken, tagfilters, een onderste tabbar, offline/PWA-functionaliteit en een CMS.

De app legt uit hoe spelers op tafel punten tellen; zij wordt in deze feature geen score-app. Er worden geen nieuwe afbeeldingen gegenereerd als onderdeel van dit plan. Ontbrekend beeldmateriaal wordt eerst geïnventariseerd en apart besloten.

## 2. Twee vaste volgordes

De volgorde van de app-uitleg is iets anders dan de volgorde waarin we een spel implementeren. Beide worden hieronder vastgezet.

### 2.1 Vaste paginaopbouw voor ieder spel

| Volgorde | Onderdeel | Inhoud en gedrag |
| --- | --- | --- |
| 1 | Teruglink en spelkop | Link **Spellenkast**, volledige catalogustitel, spelersaantal en speelduur. Eventuele editie-/variantwaarschuwing direct onder de metadata. |
| 2 | Doelkaart | Doosbeeld, korte rode kop en één of twee begrijpelijke zinnen over wat je probeert te bereiken. |
| 3 | Onderwerpen | Compacte, niet-sticky lijst met ankerlinks naar de onderstaande onderdelen. Geen extra tabinterface. |
| 4 | Leg het spel klaar | Materiaal herkennen, wat blijft in de doos, voorbereiding, startspeler en speelrichting. |
| 5 | Zo speel je | Een genummerde gewone beurt of ronde, in de echte spelvolgorde. Bij gelijktijdig spelen staat dat expliciet vermeld. |
| 6 | Wat mag je kiezen? | Belangrijke toegestane/verboden keuzes en noodzakelijke uitzonderingen. Niet meteen alle uitbreidingen of personages. |
| 7 | Punten en voortgang | Hoe punten, levens, zegels, kruisjes, stappen of andere voortgang werken. Zonder puntensysteem leggen we dat uit; we verzinnen geen score. |
| 8 | Probeer het zelf | Eén concreet hoofdvoorbeeld: situatie → vraag → zelf nadenken → antwoord tonen → gevolg voor de beurt. Daarna links naar alle andere voorbeelden. |
| 9 | Wanneer is het afgelopen? | Eindvoorwaarde, directe winst indien van toepassing, eindtelling en een gecontroleerde gelijkspelregel. Onbekende regels worden niet ingevuld. |
| 10 | Handleiding en bronnen | Optionele pdf met taal, optionele videolink, bronnen en vereiste beeldcredits. Geen automatisch geladen pdf of video. |

Vaste sectie-ID's: `doel`, `klaarleggen`, `spelen`, `keuzes`, `punten`, `oefenen`, `einde`, `bronnen`.

**Belangrijk:** deze gezamenlijke leesvolgorde verandert nooit de spelregels. Een directe winstvoorwaarde wordt ook genoemd bij de actie die haar kan activeren. Een spel zonder beurten krijgt geen kunstmatige beurtvolgorde. Een regel die je nodig hebt tijdens het klaarleggen mag daar kort staan, ook als de uitgebreidere toelichting later volgt.

De vier mocks verschillen onderling in sectievolgorde. We nemen hun vormgeving en uitlegpatronen over, maar normaliseren de hoofdsecties naar deze ene volgorde. Binnen een sectie blijft de spelgebonden volgorde leidend.

### 2.2 Vaste implementatiestappen voor ieder spel

Iedere game doorloopt **S1 → S2 → S3 → S4 → S5 → S6 → S7 → S8**. We slaan geen stap over omdat een spel eenvoudig lijkt of al een mock heeft.

| Stap | Werk | Op te leveren resultaat | Controle voordat de volgende stap begint |
| --- | --- | --- | --- |
| **S1 — Bronnen en editie** | Lees catalogus, korte regels, scenario's en beschikbare handleiding. Controleer `controle`, editie, variant en tegenstrijdigheden. | Afgesproken editie/variant en een lijst van te bevestigen punten. | Alle regels die de basisuitleg nodig heeft zijn bevestigd, of het spel blijft expliciet een concept. |
| **S2 — Inhoud ordenen** | Orden en vul de uitleg aan volgens de vaste paginaopbouw. Schrijf voor iemand vanaf acht jaar, zonder te suggereren dat ieder spel zelf voor kinderen geschikt is. | Korte doeltekst, voorbereiding, gewone beurt, keuzes, voortgang, oefening en einde. | Geen ontbrekende basisstap; geen ongecontroleerde variant vermengd met de eerste uitleg. |
| **S3 — Beelden koppelen** | Koppel ieder belangrijk handelingsmoment aan een bestaand bruikbaar beeld. Controleer uitsnede, alt-tekst, bron, rechten en leesbaarheid. | Beeldinventaris met eventuele ontbrekende situaties. | Cruciale details zijn op telefoonformaat herkenbaar; geen onjuist of niet-toegestaan beeld publiceren. |
| **S4 — Content ontsluiten** | Sluit het spel aan op de gedeelde loader, Markdown-verwerking en routes. Stel zo nodig het hoofdvoorbeeld expliciet in. | Gevalideerde paginadata en werkende interne bronverwijzingen. | Geen ontbrekende bestanden, ongeldige secties, onopgeloste links of koppeling aan een ander spel. |
| **S5 — Pagina samenstellen** | Render met de gedeelde componenten en de passende mock als vormreferentie. Maak tegel, onderwerpen en voorbeelden bereikbaar. | Volledige spelpagina en eventuele voorbeeldroutes. | Vaste sectievolgorde, juiste metadata, werkende teruglink en bruikbare interactie. |
| **S6 — Automatisch testen** | Voer gedeelde tests uit en voeg spelgebonden controles toe voor bronkoppeling, getallen en voorbeelden. | Groene content-, route- en regressietests. | Tests bevestigen de goedgekeurde inhoud en de correcte weergave; ze vervangen geen inhoudelijke regelcontrole. |
| **S7 — Browser controleren** | Controleer development én productiepreview op mobiel, desktop, toetsenbord en zonder JavaScript. | Afgevinkte browserchecklist en herstelde fouten. | Geen overflow, kapotte beelden, onwerkende links of ontoegankelijke antwoordbediening. |
| **S8 — Aan tafel accepteren** | Laat iemand met het fysieke spel klaarleggen, een beurt uitvoeren en één regel terugvinden. Controleer resterende editie- en rechtenpunten. | Inhoudelijke goedkeuring en publicatiecheck. | Spel is bruikbaar zonder pdf/video en er staan geen blokkerende onzekerheden open. |

Bij een gevonden fout ga je terug naar de relevante eerdere stap en herhaal je de afhankelijke controles. We introduceren hiervoor geen workflowsoftware of publicatiedatabase; een checklist bij de oplevering volstaat.

## 3. Visuele en inhoudelijke uitwerking

### Gemeenschappelijke vormgeving

- Behoud de donkergroene, viltachtige achtergrond van de Spellenkast.
- Gebruik goudkleurige koppen en horizontale lijnen om secties herkenbaar te scheiden.
- Gebruik crème kaarten met afgeronde hoeken, een gouden rand en een subtiele schaduw.
- Gebruik rode tussenkoppen en rode nummerbadges voor echte stappenlijsten.
- Gebruik groene samenvattingsstroken met lichtgekleurde tekst voor een korte conclusie of belangrijke uitkomst.
- Gebruik de bestaande Lora-letter voor titels en tussenkoppen; gebruik een goed leesbare systeem-sans-serif voor lopende uitleg, zoals in de mocks.
- Render alle tekst en bediening als HTML, nooit als onderdeel van een grote mock-afbeelding.
- Gebruik decoratie terughoudend en alleen buiten de lees- en bedienruimte.
- Gebruik geen hartjes, nepknoppen of decoratie die betekenisvolle informatie vervangt.

### Responsief gedrag

- Eén verticale leeskolom, met een richtwaarde van circa `46rem` maximumbreedte op desktop.
- Begin op 320 CSS-pixels breedte. Richtwaarde voor lopende tekst: minimaal `1rem` met ongeveer `1.5` regelhoogte.
- Op kleine schermen staat een breed instructiebeeld boven de bijbehorende tekst. Een klein, herkenbaar onderdeel mag naast tekst staan als beide leesbaar blijven.
- Vermijd een tweekoloms- of masonryvolgorde voor instructies; de leesvolgorde moet visueel en in de DOM gelijk zijn.
- Doosbeelden volledig tonen met behoud van verhouding. Instructiebeelden mogen geen belangrijke kaart, tegel, teller of legenda afsnijden.
- Geen horizontale paginascroll. Maak een bestaand detailbeeld zo nodig groter in de stroom of bied een link naar het originele lokale beeld.
- Gebruik echte genummerde lijsten. Nummering van de gewone beurt begint per spel bij 1; losse toelichtingen krijgen geen verwarrende nieuwe beurtstappen.

### Uitlegpatronen

1. **Handeling:** korte kop, relevant beeld, één concrete opdracht.
2. **Keuze:** wat ligt er, wat mag wel/niet, waarom?
3. **Rekenvoorbeeld:** echte aantallen en tussenstappen, niet alleen een formule.
4. **Voor/na:** dezelfde kijkrichting, spelers, kleuren en schaal; leg uit wat is veranderd.
5. **Oefening:** situatie en vraag zijn zichtbaar; de uitkomst staat apart in een native `details` met een duidelijke `summary`, bijvoorbeeld **Toon het antwoord**.
6. **Variant:** duidelijk benoemde extra toelichting, niet ongemerkt opgenomen in de gewone beurt.

De vaste hoofdopbouw betekent niet dat ieder spel evenveel tekst of beelden krijgt. Carcassonne blijft uitgebreider dan Pokémon Wie ben ik?.

### Toegankelijkheid

- Eén `h1`, hoofdsecties als `h2`, tussenstappen als `h3` waar nodig.
- Een benoemde `nav` voor onderwerpen; echte links voor routes en ankers.
- Minimaal 44 × 44 CSS-pixels aanraakruimte voor bediening en duidelijke toetsenbordfocus.
- WCAG AA-tekstcontrast; belangrijke informatie nooit uitsluitend via kleur overbrengen.
- Alt-tekst beschrijft de relevante situatie. Een aankondiging als alleen “afbeelding” is niet voldoende.
- Betekenisvolle tekst op kaarten wordt ook in de uitleg beschreven; de gebruiker hoeft niet in te zoomen om de basisregel te begrijpen.
- Decoratieve lijnen, pictogrammen en kersttakken verbergen voor hulptechnologie.
- `details` werkt met toetsenbord en zonder JavaScript. Het antwoord is niet eerst kort zichtbaar en daarna pas verborgen.
- Controleer tekstzoom op 200%, smalle schermen en forced-colors. In forced-colors blijven titel, randen en focus zichtbaar.

## 4. Technisch ontwerp

### 4.1 Routes

| Route | Functie |
| --- | --- |
| `/` | Bestaande Spellenkast, met echte links op de tegels. |
| `/spellen/[id]/` | Volledige spelpagina met één hoofdvoorbeeld. |
| `/spellen/[id]/#punten` | Rechtstreeks naar een hoofdonderwerp. Hetzelfde principe geldt voor de andere vaste ankers. |
| `/spellen/[id]/voorbeelden/[voorbeeld]/` | Eén bestaand scenario of één les, zelfstandig te openen en te delen. |

Voorbeeld: `/spellen/carcassonne/voorbeelden/klooster/` opent direct de vraag over de kloosterpunten.

Voorbeeldroutes gebruiken dezelfde achtergrond, spelkop en uitlegkaarten. Ze hebben een teruglink naar de voorbeelden op de spelpagina en, waar van toepassing, **Vorige** en **Volgende**. De volgorde komt uit het bestaande scenario-overzicht, niet uit alfabetisch gesorteerde bestandsnamen.

De volledige uitleg voor een eerste potje staat op de hoofdroute. Extra voorbeeldroutes mogen verdieping bieden, maar mogen geen verplichte ontbrekende basisregel verbergen.

### 4.2 Catalogus blijft de metadata-bron

Gebruik uit `games/index.json`:

- `id`, `titel`, `spelers`, `minuten` voor identiteit en spelkop.
- `beelden.doos` en `beelden.spel` voor catalogusbeelden en bekende beeldmetadata.
- `uitleg` en `scenario` voor de ingang naar de Markdown-bronnen.
- `handleiding`, `video`, `bronnen` en `controle` waar aanwezig.

Gebruik de bestaande `formatRange` voor vaste waarden en bereiken. Kopieer titel, spelersaantal en tijd niet naar componenten of een tweede pagina-register.

**Kleine voorgestelde uitbreiding:** een optioneel `hoofdvoorbeeld`-pad, relatief aan `games/`, voor spellen met een scenario-index. Voor Carcassonne wijst dit naar `carcassonne/scenario/weg.md`; het scenario-overzicht blijft `carcassonne/scenario/uitleg.md`. Bij een enkel scenario is `scenario` zelf het hoofdvoorbeeld. Leg deze velddefinitie vast in de catalogusdocumentatie wanneer de implementatie start.

Er komt geen groot JSON-paginamodel naast de bestaande Markdown. Alleen een verwijzing die niet betrouwbaar uit de inhoud afgeleid kan worden, wordt extra metadata.

### 4.3 Markdown blijft de inhoudsbron

Normaliseer `spelregels.md` per spel naar zes vaste tweedegraads koppen, in deze volgorde:

1. `Doel`
2. `Klaarleggen`
3. `Spelen`
4. `Keuzes`
5. `Punten`
6. `Einde`

De UI vertaalt deze inhoudskoppen naar de vaste zichtbare sectietitels uit §2.1. `Oefenen` wordt samengesteld uit het scenario; `Bronnen` uit catalogusgegevens en bronvermeldingen in de tekst.

- Verplaats bestaande inhoud gericht. Herschrijf geen correcte regel alleen om de tekst anders te laten klinken.
- Splits het bestaande `Einde en score` in `Punten` en `Einde`.
- Maak bij stappen zo nodig `h3`-subsecties met bijbehorend beeld en tekst, zodat de renderer de groepen niet hoeft te raden.
- Een gewoon citaat/blokcitaat kan als toelichtingsstrook worden vormgegeven. Het krijgt niet automatisch de semantiek van een foutmelding.
- Losse scenario's houden de vaste onderdelen `Situatie`, `Vraag`, `Uitkomst`.
- De acht Carcassonne-lessen behouden hun eigen stapsgewijze inhoud. De renderer ondersteunt daarom zowel een vraagscenario als een doorlopende les.
- De scenariopagina's blijven de bron voor de oefeninhoud; kopieer hun tekst niet naar `spelregels.md`.

Gebruik een bestaande Markdown-parser naar een AST, bijvoorbeeld `mdast-util-from-markdown`, en een kleine expliciete Svelte-renderer voor de gebruikte onderdelen. Bouw geen eigen Markdown-parser met reguliere expressies.

Ondersteun in deze versie: koppen, alinea's, nadruk, vet, links, afbeeldingen, geordende/ongeordende lijsten, blokcitaten en horizontale scheidingen. Niet-ondersteunde inhoud moet in de contentvalidatie naar voren komen, niet stil verdwijnen.

Sta geen uitvoerbare raw HTML, scripts of onveilige URL-schema's toe. Gebruik geen ongefilterde `{@html}` om de Markdown rechtstreeks te injecteren. Zo is voor deze beperkte broninhoud geen extra generiek rich-textsysteem nodig.

### 4.4 Bestands- en linkresolutie

Maak onderscheid tussen:

- cataloguspaden: relatief aan `games/`;
- Markdown-links en -beelden: relatief aan het Markdown-bestand waarin ze staan;
- route-URL's: publiek bereikbare app-URL's.

De gedeelde resolver moet:

1. Een bestandspad normaliseren en controleren dat het binnen de bronmap `games/` blijft.
2. Verwijzingen naar `spelregels.md` omzetten naar de bijbehorende spelpagina.
3. Verwijzingen naar een scenario-index omzetten naar `#oefenen` op die spelpagina.
4. Verwijzingen naar een afzonderlijk scenario omzetten naar de juiste voorbeeldroute.
5. Afbeeldingen en lokale pdf's omzetten naar door de build uitgegeven URL's.
6. Een pdf-fragment zoals `#page=8` behouden.
7. Voor Markdown-fragmenten vastgelegde, unieke kopankers gebruiken; niet-oplosbare fragmenten melden.
8. Bestaande `https:`-bronlinks behouden en onveilige schema's weigeren.
9. Ontbrekende interne doelen als contentfout rapporteren met spel-ID en bronbestand.

Controleer specifiek `../spel.webp` bij Hitster, `start.md` binnen Carcassonne en `../handleiding.en.pdf#page=3` bij Dixit. Rechtstreeks de letterlijke Markdown-paden in de browser gebruiken is niet voldoende.

### 4.5 Content laden en statisch bouwen

- Gebruik een server-only contentmodule voor cataloguslookup, Markdown-parsing, padcontrole en omzetting naar serialiseerbare paginadata.
- Gebruik Vite-globs voor lokale Markdown en assets, met expliciete bestanden of beperkte patronen. Houd ruwe inhoud en parsercode uit de clientbundle.
- Pre-render alle 16 spelroutes en alle afgeleide voorbeeldroutes expliciet met SvelteKit-route-entries. Vertrouw niet alleen op welke tegels toevallig zichtbaar zijn in de standaardfilter.
- Een onbekend spel of voorbeeld geeft een echte 404, geen lege pagina en geen stil terugvallen naar Carcassonne.
- Geef bij een mislukte bekende contentverwijzing een buildfout. Een verplichte basisuitleg mag niet stil ontbreken in productie.
- Geef alleen de content van de aangevraagde route door. Verstuur niet alle spelregels of alle scenario's als één grote loader-response.
- Afbeeldingen krijgen waar bekend afmetingen of een vaste verhouding om verspringende layout te beperken.
- Laad beelden onder de eerste schermhoogte lazy. Laad de zichtbare doelkaart niet onnodig vertraagd.
- Pdf's mogen als statisch bestand meegeleverd worden, maar worden pas op uitdrukkelijk verzoek opgehaald. De bestaande verzameling is ongeveer 127 MiB groot.
- Geen ingebedde video, externe speler of muziekaudio. Een eventuele video is alleen een beschrijvende link.
- Voorkom dat automatische link-prefetching vanuit de Spellenkast alsnog uitleg voor allerlei spellen downloadt; controleer dit in het netwerkpaneel.

### 4.6 Componenten en CSS

Voorgestelde verantwoordelijkheden; voeg geen component toe zonder concreet hergebruik of een duidelijke eigen taak:

| Onderdeel | Verantwoordelijkheid |
| --- | --- |
| `GameHeader.svelte` | Teruglink, titel, metadata en variantnotitie; gedeeld door spel- en voorbeeldroute. |
| `GameSection.svelte` | Sectiekop, anker en kaartomlijsting. |
| `GuideContent.svelte` | Veilig renderen van de beperkte Markdown-structuur, inclusief beeld/tekstgroepen en stappen. |
| `PracticeExample.svelte` | Situatie, vraag, native antwoordonthulling en korte uitkomst; ook voor het hoofdvoorbeeld. |

**CSS-stap vóór de eerste spelpagina:** maak een minimale scheiding tussen gedeelde sfeer en routegebonden layout. Verplaats alleen werkelijk gedeelde achtergrond, lettertype-import en basistokens naar een globale laag. Scope de huidige raster-, `li`-, `ul`-, header- en titelselectors naar de Spellenkast. Een instructielijst mag nooit door de bestaande `ul`-regel ineens een tegelraster worden.

De detailpagina krijgt eigen scoped layout. Het doel is geen volledige design-systemrefactor; de bestaande Spellenkast moet er hetzelfde blijven uitzien. Test ook navigatie in beide richtingen, omdat eerder geladen route-CSS anders verborgen conflicten kan veroorzaken.

### 4.7 Verwachte bestandswijzigingen

| Pad | Geplande wijziging |
| --- | --- |
| `app/src/routes/+page.svelte` | Tegels als toegankelijke links naar `/spellen/<id>/`. Geen geneste interactieve elementen. |
| `app/src/routes/library.css` | Alleen de noodzakelijke isolatie van overzichtsstijlen. |
| `app/src/routes/+layout.svelte` en globale CSS | Kleine gedeelde basis voor beide routetypen, indien nodig nieuw toevoegen. |
| `app/src/routes/spellen/[id]/+page.server.ts` | Gecontroleerde lookup, hoofdvoorbeeld en prerender-entries. |
| `app/src/routes/spellen/[id]/+page.svelte` | Gezamenlijke paginaopbouw. |
| `app/src/routes/spellen/[id]/voorbeelden/[voorbeeld]/+page.server.ts` | Voorbeeldlookup, volgorde en prerender-entries. |
| `app/src/routes/spellen/[id]/voorbeelden/[voorbeeld]/+page.svelte` | Afzonderlijk voorbeeld of les. |
| `app/src/lib/server/game-content.ts` | Bronbestanden, parseradapter, normalisatie, validatie en paden. |
| `app/src/lib/components/` | De beperkte gedeelde uitlegcomponenten hierboven. |
| `app/src/lib/` en naastgelegen testbestanden | Tests voor content, resolutie, routes en catalogusdekking. |
| `app/package.json`, `app/bun.lock` | Alleen de daadwerkelijk benodigde parser-/testafhankelijkheden. |
| `games/<id>/spelregels.md` | Zes vaste inhoudssecties en gecontroleerde aanvullingen. |
| `games/<id>/scenario/*.md` | Alleen noodzakelijke correcties, verduidelijkingen en bronmetadata; bestaande voorbeelden behouden. |
| `games/index.json` | Hoogstens het hoofdvoorbeeld en expliciet goedgekeurde correcties. Geen stille metadatawijzigingen. |
| `docs/game-tags.md`, `games/README.md`, `app/README.md` | Nieuw veld, contentconventies, routes en verificatiecommando's documenteren. |

Alleen documentatie wordt bij het opstellen van dit plan toegevoegd; bovenstaande bestanden worden pas tijdens de implementatie aangepast.

## 5. Uitvoeringsfasen

### Fase A — Fundament eenmalig bouwen

1. Leg de paginaopbouw, contentkoppen en URL-conventies vast.
2. Voeg eerst tests toe voor cataloguslookup, sectieherkenning, relatieve links en routegeneratie.
3. Implementeer de minimale server-only contentlaag en veilige renderer.
4. Scheid overzichts-CSS van gedeelde sfeer en detail-CSS.
5. Bouw de gedeelde spelkop, sectiekaart en oefencomponent.
6. Voeg de spel- en voorbeeldroutes toe; houd de bestaande filters werkend.
7. Verifieer één route in development én een statische productiepreview.

**Klaar wanneer:** de technische route werkt, onbekende ID's een 404 krijgen, interne verwijzingen correct worden herschreven en de Spellenkast visueel en functioneel gelijk blijft. Een technische proef is nog geen goedgekeurd spel.

### Fase B — Vier referentiespellen

Doorloop voor ieder spel volledig S1–S8:

1. Carcassonne: bewijst voorbereiding, een echte beurt en meerdere samenhangende lessen.
2. Dixit: bewijst rondes, stemmen, bonuspunten en de drie-spelersafwijking.
3. King of Tokyo: bewijst symbolen, een expliciete tweespelervariant en directe winst.
4. Pokémon Wie ben ik?: bewijst een spel zonder puntentelling en tegenovergestelde ja/nee-uitkomsten.

Pas gedeelde componenten alleen aan voor bewezen behoeften. Maak geen aparte pagina-implementatie per referentiespel.

**Klaar wanneer:** alle vier de patronen in dezelfde hoofdopbouw werken en de discrepanties uit §7 zijn opgelost of de ongecontroleerde extra's expliciet zijn weggelaten.

### Fase C — Overige twaalf spellen

Doorloop weer per spel S1–S8. Na de referenties houden we de resterende catalogusvolgorde aan:

5. Hielenlikkers.
6. King of Tokyo Duel.
7. The Lord of the Rings: Duel for Middle-earth.
8. Cardia.
9. Soulaween.
10. Quick Stop.
11. Magical Athlete.
12. Cards Against Humanity.
13. Happy Little Dinosaurs.
14. Unmatched: Houdini vs. The Genie.
15. Hitster Bingo.
16. 30 Seconds.

Dit is alleen de werkvolgorde; de bestaande categorie- en spelvolgorde in de Spellenkast veranderen niet.

### Fase D — Integrale acceptatie

1. Alle catalogusspellen en voorbeelden in één volledige productiebuild controleren.
2. Beide spelersfilters en alle tegelbestemmingen controleren.
3. Alle paginatypen op de vereiste schermbreedtes nalopen.
4. Bron-, editie- en rechtencheck afsluiten.
5. Documentatie actualiseren en de feature pas als compleet markeren wanneer alle 16 spellen aan de oplevercriteria voldoen.

## 6. Uitwerking per spel — steeds S1 tot en met S8

De onderstaande spelkaarten vullen de gezamenlijke werkwijze aan. Geen enkele spelkaart introduceert een andere implementatievolgorde. De hier genoemde regels en uitkomsten zijn controles op de huidige lokale broninhoud, geen vervanging van S1.

### 6.1 Carcassonne — `carcassonne`

**Vormreferentie:** Carcassonne-mock. **Bronmap:** `games/carcassonne/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig het basisspel en de eerste-potje-afbakening: zonder rivier, abt en boeren. Controleer gewone poppetjes en starttegel tegen de aanwezige editie. |
| S2 | Orden klaarleggen, de drie beurtstappen, plaatsingskeuzes, score per bouwwerk en eindtelling. Hoofdvoorbeeld: `scenario/weg.md`. Behoud alle acht lessen in hun bestaande leerroute. |
| S3 | Gebruik onder meer `donker.webp`, `start.webp`, `stapels.webp`, `kleuren.webp`, `weg-vrij.webp`, `weg-bezet.webp`, `weg-af.webp`, `stad-af.webp`, `voltooid.webp` en eindtellingbeelden. Controleer nummering en zichtbaarheid van schilden. |
| S4 | Laat de acht indexlinks uit `scenario/uitleg.md` naar acht voorbeeldroutes wijzen. Koppel hoofdvoorbeeld en interne vorige/volgende-links zonder tekst te dupliceren. |
| S5 | Bouw de lange, rustige leeskolom. Maak `#punten`, `#einde` en het afzonderlijke kloostervoorbeeld direct bereikbaar. |
| S6 | Controleer bron/weergave van 3 wegpunten, 8 stadpunten, 9 kloosterpunten, volledige punten bij gelijke meerderheid en 10–0 bij de grote stad. Test alle acht lesroutes. |
| S7 | Controleer vooral kleine tegelbeelden, een lange pagina, ankerlinks en terugkeer vanuit een les. Rood/blauw/geel moeten ook via tekst of positie te onderscheiden zijn. |
| S8 | Laat een nieuwe speler klaarleggen, een passende tegel leggen en de kloostervraag zonder hulp terugvinden. Controleer dat eindtelling niet dubbel wordt geteld. |

### 6.2 Dixit — `dixit`

**Vormreferentie:** Dixit-mock. **Bronmap:** `games/dixit/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig de editie, 84 kaarten, stemschijven, handgrootte en einde bij 30 punten. Leg vast dat de huidige scenariotekst een andere hint gebruikt dan de mock. |
| S2 | Orden voorbereiding, verteller, bijdragen, openleggen, stemmen, score en nieuwe ronde. Zet de afwijking voor drie spelers bij de relevante voorbereiding en kaartkeuze. |
| S3 | Gebruik `spel.webp` en `scenario/stemmen.webp`; zorg dat kaartnummers, eigenaren en stemmen op mobiel leesbaar blijven. De hinttekst moet passen bij het gekozen voorbeeld. |
| S4 | Gebruik `scenario/uitleg.md` als hoofdvoorbeeld en als afzonderlijke voorbeeldroute. Behoud de bronlink naar pdf-pagina 3. |
| S5 | Render de puntenregels vóór de oefening, ook al combineert de mock onderdelen anders. Houd eigenaarsrand en stemkleur tekstueel uit elkaar. |
| S6 | Controleer 3 punten voor de verteller/juiste stemmer, 0/2 bij iedereen of niemand goed en bonuspunten in beide gevallen. Het voorbeeld moet blauw 3 + 2 = 5 geven. |
| S7 | Controleer het zeskaartenbeeld op alle mobiele breedtes en test antwoordonthulling met toetsenbord. |
| S8 | Laat spelers een ronde uitvoeren en uitleggen waarom blauw verder gaat dan roze. Controleer de uitzonderingssituatie met drie spelers. |

### 6.3 King of Tokyo — `king-of-tokyo`

**Vormreferentie:** King-of-Tokyo-mock. **Bronmap:** `games/king-of-tokyo/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig expliciet de aanbevolen tweespelervariant en het onderscheid met Tokyo Bay en King of Tokyo Duel. Controleer directe winst bij 20 punten tegen de juiste handleiding. |
| S2 | Orden beginwaarden, drie worpen, symbolen verwerken, Tokyo verlaten/betreden, kaarten kopen en winnen. Leg energie in plaats van Tokyo-punten prominent uit. |
| S3 | Gebruik `spel.webp` en `scenario/enen.webp`. Inventariseer ontbrekende detailbeelden voor klauw, hart en bliksem; geef altijd een tekstuele uitleg. Neem foutieve symbolen of rekensommen uit de mock niet over. |
| S4 | Koppel de juiste lokale handleiding en het eigen scenario; geen verwijzing naar bestanden van de Duel-versie. |
| S5 | Maak de variantnotitie zichtbaar bij de spelkop. Noem directe winst ook bij het verwerken van de cijfers, niet alleen aan het einde van de pagina. |
| S6 | Controleer 18 + 1 + 1 = 20 en winst zodra de scorende groep verwerkt is; vier drieën geven volgens de huidige regels 4 punten, niet de 6 uit de mock. Controleer de energieregels van deze variant. |
| S7 | Controleer herkenbare symbolen, tweespelermetadata en dat de pagina niet de titel of beelden van Duel gebruikt. |
| S8 | Laat twee spelers een worp verwerken, Tokyo betreden en de winstregel toepassen. Publiceer niet met een onopgeloste editie-/variantkeuze. |

### 6.4 Pokémon Wie ben ik? — `pokemon-wie-ben-ik`

**Vormreferentie:** Pokémon-mock. **Bronmap:** `games/pokemon-wie-ben-ik/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig de versie met twee klapborden, de startspeler en wat een verkeerde eindgok doet. De mock is geen bewijs voor direct verlies of een wedstrijd tot vijf. |
| S2 | Orden dezelfde platen kiezen, openzetten, geheim kiezen, één ja/nee-vraag, kandidaten uitsluiten en een eindgok. Licht bij voortgang toe dat er geen gewone puntentelling nodig is. |
| S3 | Gebruik `spel.webp` en `scenario/klepjes.webp`. Maak duidelijk dat het gaat om de achtergrond op het Pokémon-plaatje, niet om het gele plastic. |
| S4 | Gebruik het bestaande ja-voorbeeld als hoofdvoorbeeld. Een extra nee-uitkomst kan als gecontroleerde tekstuele tegenstelling worden toegevoegd, zonder een nieuw spelmechanisme te introduceren. |
| S5 | Behoud de volledige catalogustitel. Toon ja/nee-uitkomsten naast of onder elkaar met duidelijke tekstlabels, niet alleen kleur. |
| S6 | Controleer dat Electrike en Plusle bij “ja” zichtbaar blijven en Piplup/Fuecoco afvallen. Eerder uitgesloten kandidaten mogen niet opnieuw terugkomen. Geen ongecontroleerde vijf-puntenregel. |
| S7 | Controleer de kleine plaatjes en het verschil tussen achtergrondkleur en klepkleur. Beeld en uitleg moeten zonder kleuronderscheid samen bruikbaar zijn. |
| S8 | Laat twee spelers klaarleggen, een ja- en nee-antwoord toepassen en een eindgok doen volgens de gecontroleerde editie. |

### 6.5 Hielenlikkers — `hielenlikkers`

**Vormreferentie:** Carcassonne voor stappen; Dixit voor kaarten. **Bronmap:** `games/hielenlikkers/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de koppeling met Courtisans en de voorbereidingsaantallen voor 2–5 spelers. Houd de Franse handleiding herkenbaar als anderstalige naslag. |
| S2 | Orden drie kaarten naar drie plekken, bijzondere rollen, familiegunst, missies en einde. Leg “hof” concreet uit als boven- én onderkant van de mat. |
| S3 | Gebruik `spel.webp` en `scenario/moordenaar.webp`; boven/onder, familiekolommen en het gemarkeerde doel moeten zichtbaar zijn. |
| S4 | Koppel het moordenaarscenario en de pdf-link met pagina 8. |
| S5 | Gebruik een gewone drie-actiesuitleg, maar vermeld dat spelers de volgorde zelf kiezen. |
| S6 | Controleer kaartverwijdering 30/18/6/0 bij 2/3/4/5 spelers, edele telt dubbel, moordenaar mag binnen heel het hof kiezen en bewaker niet. |
| S7 | Controleer dat de begrippen hof, eigen verzameling en verzameling van een ander ook zonder beeld duidelijk verschillen. |
| S8 | Laat een speler drie kaarten correct verdelen en de moordenaarsvraag beantwoorden. Controleer eindscore inclusief missies. |

### 6.6 King of Tokyo Duel — `king-of-tokyo-duel`

**Vormreferentie:** King of Tokyo, met eigen regels en beelden. **Bronmap:** `games/king-of-tokyo-duel/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de afzonderlijke Duel-editie, beginwaarden, eerste-beurtvoordeel en de drie winstvoorwaarden. |
| S2 | Orden voorbereiding, worpen, symbolen, sporen, kaartaanbod en winst. Leg de eerste beurt met vijf stenen en één energie voor speler twee op de juiste plek uit. |
| S3 | Gebruik `spel.webp`, `scenario/drie.webp` en `scenario/vijf.webp`. Benoem dat de twee worpen alternatieven zijn, geen opeenvolgende zetten. |
| S4 | Koppel beide scenarioafbeeldingen aan dezelfde vraagroute; gebruik alleen de Duel-handleiding. |
| S5 | Hergebruik de symbolenpresentatie, niet de Tokyo-City-regels van het basisspel. |
| S6 | Controleer drie symbolen → één stap, vijf → drie stappen; rechterkaartkorting; niets kopen → één energie; directe winst via elk van de drie routes. |
| S7 | Controleer sporen en markerposities op mobiel; geen inhoudelijke vermenging door gedeelde componenten. |
| S8 | Laat twee spelers de eerste beurt en het vijf-symbolenvoorbeeld uitvoeren en een spotlightwinst herkennen. |

### 6.7 The Lord of the Rings: Duel for Middle-earth — `duel-for-middle-earth`

**Vormreferentie:** Carcassonne voor bordstappen; Pokémon voor keuzetakken. **Bronmap:** `games/duel-for-middle-earth/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de Nederlandstalige editie en alle drie directe winstroutes. |
| S2 | Orden beginposities, hoofdstukschema, één actie kiezen, kosten, effecten, beweging/gevecht en hoofdstukwissel. De huidige verwijzing naar het schema op de doos moet ook zonder pdf begrijpelijk zijn. |
| S3 | Gebruik `spel.webp` en `scenario/rohan.webp`. Inventariseer aanvullend het hoofdstuk-1-schema en de startpositie van het Ringspoor; dit zijn kritieke voorbereidingsbeelden. |
| S4 | Koppel de Nederlandstalige handleiding en het bewegingsscenario, inclusief pagina 7. |
| S5 | Maak de twee beurtkeuzes duidelijk herkenbaar en geef de drie winstroutes korte tekstlabels. |
| S6 | Controleer de drie afzonderlijke verplaatsingen via Rohan, direct gevecht, vestingen vechten niet, zes volksymbolen en aanwezigheid in zeven gebieden. |
| S7 | Controleer de lange titel en kleine kaart-/borddetails. De gewone voorbereiding mag niet afhankelijk zijn van zoomen in een totaalbeeld. |
| S8 | Laat twee spelers hoofdstuk 1 klaarleggen en de drie bewegingen naspelen. Ontbreekt begrijpelijke opstellingsinformatie, dan is de pagina niet klaar. |

### 6.8 Cardia — `cardia`

**Vormreferentie:** Dixit voor kaarten; Carcassonne voor voor/na. **Bronmap:** `games/cardia/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig set I, zonder locatie-effect voor het eerste potje, en de koppeling met Duel for Cardia. |
| S2 | Orden gelijktijdig kiezen, invloed vergelijken, zegel, kracht van verliezer, eerdere duels aanpassen en trekken. |
| S3 | Gebruik `scenario/voor.webp` en `scenario/na.webp` met dezelfde oriëntatie. Onderscheid zegels en het paarse effectfiche expliciet. |
| S4 | Koppel beide beelden als voor/na bij één scenario; houd bronpagina 7 bereikbaar. |
| S5 | Presenteer gelijktijdige keuzes niet als een beurt van speler A gevolgd door B. |
| S6 | Controleer twee extra zegels door de rechter, geen derde zegel op het effectfiche, geen heractivatie van oude verliezers en winstcontrole na effecten. |
| S7 | Controleer leesbaarheid van drie naast elkaar liggende duels en de termen boven/onder. |
| S8 | Laat spelers een duel verliezen en de eerdere zegels correct verplaatsen. Controleer ook een gelijke invloed. |

### 6.9 Soulaween — `soulaween`

**Vormreferentie:** Carcassonne voor tegelstappen; Pokémon voor selectie. **Bronmap:** `games/soulaween/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig de eenvoudige variant; zet personagekrachten apart. Er is geen lokale pdf. |
| S2 | Orden plaatsen, directe buren omdraaien, één rij oogsten, volle mat afhandelen en winst bij derde fiche. |
| S3 | Gebruik `spel.webp` en `scenario/oogst.webp`. Maak de rechterkolom en het onderscheid tussen directe en diagonale buren duidelijk. |
| S4 | Koppel webbronnen en foto-credit; render geen lege handleidingknop. |
| S5 | Maak duidelijk dat beide kleuren van beide spelers zijn. Kleur is hier een toestand, geen spelersidentiteit. |
| S6 | Controleer de vier directe buren, diagonalen bij oogsten, precies één gekozen rij en directe winst met het derde fiche. |
| S7 | Controleer rode/groene stenen met tekst-/positietoelichting en leesbaarheid van het 4×4-bord. |
| S8 | Laat iemand één steen plaatsen, correct omdraaien en de rechterkolom oogsten. |

### 6.10 Quick Stop — `quick-stop`

**Vormreferentie:** Dixit voor kaartkeuzes. **Bronmap:** `games/quick-stop/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer het Nederlandse regelblad. Bevestig welke Slingz-regels werkelijk gelden, vooral strafpunten, themadoordraaien en de eindgrens. |
| S2 | Orden vijf letters, thema, tegelijk antwoorden, drie juiste antwoorden en ronde-einde. Neem onbevestigde straf- en eindregels niet als standaard op. |
| S3 | Gebruik `thema.webp`, `letter-a.webp` en `letter-f.webp`; tekst op de kaarten ook in gewone tekst aanbieden. |
| S4 | Behoud de bronkoppeling en de editiecontrole; er is geen lokale handleidingknop. |
| S5 | Presenteer gelijktijdig spelen duidelijk en maak er geen rondgaande beurt van. |
| S6 | Controleer arend/flamingo, meerdere antwoorden van dezelfde speler en wissel na het derde goede antwoord. Neem alleen bevestigde sancties in de verwachte resultaten op. |
| S7 | Controleer themakaart en twee letters op 320px breedte; geen horizontale kaartstrip nodig. |
| S8 | Laat een groep een thema spelen. Een complete wedstrijdregel publiceren kan pas nadat de Nederlandse editie is gecontroleerd. |

### 6.11 Magical Athlete — `magical-athlete`

**Vormreferentie:** Carcassonne voor voorbereiding; King of Tokyo voor effectvolgorde. **Bronmap:** `games/magical-athlete/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de editie en maak het verschil tussen 2 en 3–6 spelers expliciet; de catalogus ondersteunt beide. |
| S2 | Orden racers kiezen, vier races, beurtbeweging, krachten, effecttiming, finishprijzen en eindtelling. Zet de tweespelerafwijking bij de bijbehorende stappen. |
| S3 | Gebruik `spel.webp` en `scenario/volgorde.webp`; schrijf de keuzevolgorde ook tekstueel uit. |
| S4 | Koppel het keuzevoorbeeld en de handleiding, met behoud van bronpagina 12. |
| S5 | Gebruik een duidelijk genummerde racecyclus en een apart benoemde tweespelertoelichting binnen dezelfde hoofdsecties. |
| S6 | Controleer A–B–C–D–D–C–B–A, volgende draft vanaf B, twee racers per speler met twee spelers en einde na vier races. |
| S7 | Controleer de lange baanfoto en keuzevolgorde zonder afhankelijkheid van pijlkleur. |
| S8 | Laat spelers racers verdelen en één race starten; controleer dat gebruikte racers niet opnieuw worden gekozen. |

### 6.12 Cards Against Humanity — `cards-against-humanity`

**Vormreferentie:** Dixit voor kaarten en inzendingen. **Bronmap:** `games/cards-against-humanity/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig de standaardeditie en behoud de bestaande inhoudswaarschuwing. Eenvoudige uitleg betekent niet dat het spel geschikt is voor achtjarigen. Controleer de voorwaarden van CC BY-NC-SA 2.0. |
| S2 | Orden tien handkaarten, zwarte opdracht, gedekte inzending, voorlezen, kiezen en aanvullen. Leg Pick 2 uit zonder een vaste officiële eindscore te verzinnen. |
| S3 | Gebruik de bestaande drie scenariobeelden met zichtbare credits/licentielink. Behoud de originele kaarttekst en leg de handeling in het Nederlands uit. |
| S4 | Koppel de handleiding en licentiebronnen; bewaak de volgorde van de twee antwoordkaarten. |
| S5 | Zet de bestaande waarschuwing vroeg op de pagina. Maak de twee kaarten samen één inzending, niet twee afzonderlijke antwoorden. |
| S6 | Controleer Pick 2-volgorde, één punt voor de winnende combinatie en een vooraf afgesproken stopmoment in plaats van een verzonnen eindgrens. |
| S7 | Controleer leesbaarheid van zwarte kaarten, waarschuwing en bronvermelding. |
| S8 | Laat een groep één ronde uitvoeren en de gekozen stopafspraak benoemen. Publicatie moet met de licentievoorwaarden verenigbaar zijn. |

### 6.13 Happy Little Dinosaurs — `happy-little-dinosaurs`

**Vormreferentie:** Dixit voor rondes; King of Tokyo voor levens/uitschakeling. **Bronmap:** `games/happy-little-dinosaurs/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de editie, de tweespeleraanpassingen en het verschil tussen kaartwaarde, rondescore en bordvoortgang. |
| S2 | Orden ramp, gelijktijdige kaart, effecten, hoogste/laagste score, rampbonus en aanvullen. Zet gelijke laagste scores en uitschakeling bij de juiste toelichting. |
| S3 | Gebruik `rampen.webp` en `dinos.webp`; de relevante symbolen op de dinoborden moeten herkenbaar zijn. |
| S4 | Koppel het eigen scenario, de twee beelden en de bronpagina's. |
| S5 | Geef rondescore en extra stappen door rampen elk een duidelijk label. |
| S6 | Controleer 5−1=4, 5 en 5+1=6; Pech Bronto krijgt direct één extra stap door de nieuwe ramp. Controleer de afwijkende uitschakelgrenzen voor twee spelers. |
| S7 | Controleer kleine symbolen en dat drie dino's leesbaar blijven zonder ze in een te smalle rij te dwingen. |
| S8 | Laat spelers een ronde met gelijke kaartwaarden afhandelen en de uiteindelijke beweging uitleggen. |

### 6.14 Unmatched: Houdini vs. The Genie — `unmatched-houdini-vs-the-genie`

**Vormreferentie:** King of Tokyo voor gevechten; Carcassonne voor opeenvolgende gevolgen. **Bronmap:** `games/unmatched-houdini-vs-the-genie/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Bevestig personagewaarden, Bess, bereik, boost en de timingregels van deze doos. |
| S2 | Orden opstelling, twee acties, aanval oplossen, heldspecifieke keuzes, handlimiet en winst. Lege trekstapel en geheime doorgangen blijven begrijpelijk vindbaar. |
| S3 | Gebruik `spel.webp` en `scenario/verdediging.webp`; schrijf kaartnamen en relevante waarden naast het beeld uit. |
| S4 | Koppel de gevechtsles en behoud pdf-pagina 8. |
| S5 | Presenteer effecten als vaste timingvolgorde, niet alleen als losse kaartteksten. |
| S6 | Controleer 2+2=4 verdediging, genezing 3→5, nul gevechtsschade en verdediger eerst bij effecten na het gevecht. Bess uitschakelen is geen eindwinst. |
| S7 | Controleer de lange titel, kaarttekst en bordzones op mobiel. |
| S8 | Laat spelers het ontsnappingsvoorbeeld afhandelen en aanwijzen wanneer de Geest geen geldig doelwit meer heeft. |

### 6.15 Hitster Bingo — `hitster-bingo`

**Vormreferentie:** Pokémon voor ja/nee-uitkomst; Dixit voor ronde-afhandeling. **Bronmap:** `games/hitster-bingo/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de editie, kant A/B, categorieën en vereisten van de officiële HITSTER-app. Er is geen lokale pdf. |
| S2 | Orden klaarleggen, dj kiezen, discobal, scannen, antwoorden, controleren en kruisjes. Maak duidelijk dat deze wiki uitlegt en niet zelf muziek afspeelt of scant. |
| S3 | Gebruik `spel.webp` en `scenario/vier-jaar.webp`. Geen muziekbestanden downloaden, embedden, reconstrueren of genereren. |
| S4 | Koppel de officiële tekstuele spelregelbron; los `../spel.webp` correct op vanuit het scenario. |
| S5 | Houd A/B-categorieën uit elkaar binnen de vaste keuzesectie. Noem benodigde externe app/internetverbinding bij de voorbereiding. |
| S6 | Controleer verschil 1987−1983=4, inclusieve marge 1983–1991 en alleen wissen bij exact 1987. Controleer horizontale, verticale en diagonale bingo. |
| S7 | Controleer categoriesymbool, bronlinks en dat de pagina geen externe muziekspeler of audioverzoek start. |
| S8 | Laat spelers met hun eigen officiële app één ronde uitvoeren en uitleggen waarom het voorbeeld wel bingo maar geen wisrecht geeft. |

### 6.16 30 Seconds — `30-seconds`

**Vormreferentie:** Dixit voor rondes; King of Tokyo voor een worpvoorbeeld. **Bronmap:** `games/30-seconds/`.

| Stap | Concrete uitvoering |
| --- | --- |
| S1 | Controleer de editie, toegestane hints, dobbelsteenwaarden en de aparte manier van spelen met precies drie personen. |
| S2 | Orden teams, start, worp, kaartkant, tijd, omschrijven, aftrek en volgende omschrijver. De uitleg noemt toegestane vormen van hints zonder mediafragmenten toe te voegen. |
| S3 | Gebruik `spel.webp` en `scenario/worp.webp`. Benoem dat de 2 bovenop telt en de 0 aan de zijkant niet. |
| S4 | Koppel het scenario en de bestaande webbronnen; toon geen lege pdf-knop. |
| S5 | Maak teambeurt en wisselende omschrijver duidelijk binnen dezelfde hoofdopbouw. Geen ingebouwde timer nodig. |
| S6 | Controleer blauwe kaartkant op START, 4−2=2 stappen, minimum nul en dat een te laat antwoord niet meetelt. |
| S7 | Controleer dobbelsteendetail en begrippenlijst op mobiel; geen audio of video toevoegen voor voorbeelden. |
| S8 | Laat een team één beurt spelen en de beweging uitrekenen. Controleer vooraf afgesproken volledigheid van namen. |

## 7. Bekende verschillen en publicatieblokkades

| Onderwerp | Gevonden verschil of onzekerheid | Afspraak |
| --- | --- | --- |
| King of Tokyo: winst | De mock suggereert winst aan het einde van de beurt; de huidige bronuitleg zegt direct bij het verwerken van de scorende groep. | Handleiding/variant controleren; correcte timing zowel bij de worp als bij einde tonen. |
| King of Tokyo: vier drieën | De mock noemt 6 punten; de lokale uitleg zegt 4. | Rekensom en regel verifiëren; de mock niet letterlijk overnemen. |
| King of Tokyo: editie | Catalogus is voor twee, terwijl de oude lijstnaam Tokyo Bay noemt. | Tweespelervariant expliciet bevestigen; niet verwarren met Duel. |
| Pokémon: verkeerde gok | De mock noemt verlies; de lokale uitleg vraagt nog om controle. | Pas na bevestiging als feit publiceren. |
| Pokémon: meerdere potjes | De mock noemt vijf overwinningen; dit staat niet bevestigd in de lokale regels. | Niet als officiële basisregel opnemen. |
| Pokémon: voorbereiding | De mock noemt onder meer een startspeler en concrete bordhandelingen die niet allemaal in de lokale samenvatting zijn bevestigd. | Bij de fysieke editie controleren en pas daarna toevoegen. |
| Dixit: hint | Mock gebruikt “De tijd vliegt”; scenario gebruikt “Wedergeboorte”. | Eén consistent voorbeeld kiezen; beeld, vraag en antwoord moeten daarbij passen. |
| Quick Stop | Straf- en eindregels zijn deels ontleend aan Slingz. | Nederlands regelblad is nodig voor definitieve opname van die regels. |
| Duel for Middle-earth | De huidige voorbereiding verwijst naar schema's buiten de eigen tekst. | Opstelling begrijpelijk maken zonder verplichte pdf. |
| Overige spellen: beelddekking | De meeste spellen hebben maar één uitgewerkt scenario; een totaalbeeld toont niet automatisch elke handeling. | Per spel ontbrekende kritieke beelden/tekst vastleggen en oplossen vóór acceptatie. |
| Beeldrechten | Bestaande bronvermeldingen zijn geen publicatietoestemming. | Rechten controleren; bij twijfel een toegestaan alternatief of verwijzing gebruiken. |

Een open punt is niet automatisch een reden om de hele technische ontwikkeling te stoppen. Het is wel een blokkade voor de claim dat het betreffende spel inhoudelijk klaar is. Voor niet-noodzakelijke extra regels is gecontroleerd weglaten beter dan gokken.

## 8. Test- en verificatieplan

### 8.1 Geautomatiseerde tests

**Catalogus en routes**

- Alle catalogus-ID's zijn uniek en hebben precies één spelroute.
- De route-entries omvatten alle 16 spellen, ook spellen die niet in de standaardfilter voorkomen.
- Carcassonne levert acht lesroutes in indexvolgorde; de overige spellen leveren hun eigen enkele scenario zolang er geen extra scenario's worden toegevoegd.
- Een onbekende spel-ID of een onbekend voorbeeld wordt afgewezen met 404-gedrag.
- Een voorbeeld van spel A kan niet via spel B worden geopend.

**Content**

- Alle zes verplichte inhoudssecties bestaan precies één keer en zijn niet leeg.
- De zichtbare hoofdpagina volgt overal dezelfde sectievolgorde.
- Het hoofdvoorbeeld bestaat en behoort bij het juiste spel.
- Een vraagscenario heeft situatie, vraag en uitkomst; een les heeft een geldige, niet-lege stappeninhoud.
- Alle gebruikte Markdown-onderdelen worden ondersteund; raw HTML en onveilige URL's zijn niet uitvoerbaar.
- Een ontbrekend beeld, document of intern linkdoel maakt de contentcontrole rood.
- Test ongeldige paden en ontsnappen buiten `games/` expliciet.

**Link- en assetresolutie**

- Cataloguspad, Markdown-relatief pad en routepad worden niet met elkaar verward.
- Carcassonne-links tussen lessen en terug naar overzicht werken.
- Hitsters `../spel.webp` komt bij het juiste bestand uit.
- Pdf-links behouden hun paginafragment.
- Titel, spelersbereik, tijdsbereik en bekende alt-teksten komen uit de juiste bron.

**Regressie**

- Alle bestaande tests voor filtergrenzen, categorievolgorde en `formatRange` blijven slagen.
- De overzichtsloader levert nog steeds geen spelregels, scenario-inhoud of pdf-inhoud.
- Ieder spel behoudt de goedgekeurde, spelgebonden checks uit §6.

### 8.2 Browsermatrix

| Controle | Omvang |
| --- | --- |
| 320px en 375px breed | Alle 16 spelpagina's; geen horizontale overflow en geen onleesbare kritieke beelden. |
| 768px en 1280px breed | Alle 16 spelpagina's; rustige leeskolom en geen veranderde stapvolgorde. |
| Alle voorbeeldroutes | Ten minste één volledige mobiele controle per route, inclusief Carcassonne vorige/volgende. |
| Toetsenbord | Tegels, teruglink, onderwerpen, antwoordonthulling en lesnavigatie. |
| Zonder JavaScript | Hoofduitleg, route-links, ankers en antwoordonthulling. |
| 200% tekstzoom en forced-colors | Beide routetypen en alle vier de referentiespellen; extra controle bij lange titels. |
| Directe URL en verversen | Iedere spelroute en iedere voorbeeldroute in de statische productiepreview. |
| Heen en terug navigeren | Spellenkast → spel → voorbeeld → spel → Spellenkast, ook vanuit de filter voor twee spelers. |
| Netwerk | Geen vroegtijdig ophalen van pdf's, video/audio, andere speluitleg of een complete contentbundle. |

De teruglink naar Spellenkast mag `/` openen met de bestaande standaardfilter. Bewaren van filter/scroll bij die expliciete link is geen nieuwe v0.2-eis. Controleer browser-terug apart op normaal SvelteKit-gedrag; beloof geen nieuwe opslagfunctionaliteit.

Voer browsercontroles uit op de werkelijk geladen pagina en controleer DOM, klikgedrag en netwerkverzoeken. Alleen broncode inspecteren of screenshots vergelijken is niet voldoende.

### 8.3 Commando's

Vanuit `app/`:

```sh
bun test
bun run check
bun run lint
bun run build
bun run preview
```

Voeg de nieuwe tests toe aan de bestaande testwerkwijze. Introduceer niet alleen voor dit plan een tweede testframework. Controleer productie-404's en deep links op een host/configuratie die overeenkomt met de uiteindelijke statische hosting; een succesvolle clientnavigatie bewijst nog niet dat rechtstreeks openen werkt.

## 9. Definition of Done

De feature is pas klaar wanneer:

- [ ] Alle 16 spellen S1–S8 hebben doorlopen.
- [ ] Iedere tegel naar de juiste spelpagina linkt, in beide spelersfilters.
- [ ] Iedere pagina dezelfde hoofdvolgorde, semantiek en visuele basis gebruikt.
- [ ] De vier mocks herkenbaar terugkomen in kleur, kaarten, koppen en uitlegpatronen, zonder tekst in afbeeldingen na te bouwen.
- [ ] Een nieuwe speler ieder spel kan klaarleggen en de gewone beurt/ronde kan uitvoeren zonder verplichte pdf of video.
- [ ] Punten/voortgang en einde correct zijn uitgelegd, ook bij spellen zonder gewone puntenscore.
- [ ] Ieder spel minimaal één betekenisvol, bereikbaar oefenvoorbeeld heeft.
- [ ] Alle acht bestaande Carcassonne-lessen bereikbaar blijven en hun leerroute behouden.
- [ ] Interne Markdown-links, lokale beelden, pdf-pagina's en bronverwijzingen werken in de statische build.
- [ ] Onbekende routes een echte 404 geven en ontbrekende verplichte content de buildcontrole laat falen.
- [ ] De Spellenkast geen extra uitlegcontent vooraf laadt en bestaande filters/layout niet regressief veranderen.
- [ ] Alle automatische checks slagen en de browsermatrix is afgewerkt.
- [ ] De bekende editie-, regel- en rechtenvragen zijn opgelost of niet-noodzakelijke ongecontroleerde extra's zijn aantoonbaar weggelaten.
- [ ] De contentconventies en de verificatiestappen zijn gedocumenteerd voor een volgend spel.

**Opleverprincipe:** één gedeelde feature met 16 gecontroleerde inhoudspakketten, niet 16 los gebouwde pagina's.
