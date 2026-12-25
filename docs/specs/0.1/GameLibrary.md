# GameLibrary — v0.1

## Doel

Een Nederlandstalige spellenkast waarmee bezoekers op hun telefoon snel een spel kunnen kiezen op basis van doos, titel, spelersaantal en speelduur.

## Scope

Deze versie bevat:

- Een zelfstandig spellenoverzicht met de volledige catalogus uit `games/index.json`.
- Speltegels gegroepeerd per categorie.
- Een schakelaar tussen **3–8 spelers** en **2 spelers**.
- Een responsieve uitvoering van de gekozen mock-up.

Buiten scope:

- Spelpagina’s en navigatie naar speluitleg; die volgen in v0.2. Tegels zijn in v0.1 niet klikbaar en krijgen geen knop-, link- of hovergedrag dat dit suggereert.
- Evenementselectie, evenementgebonden spelaanbod, speelsessies en de onderste tabbar.
- Zoeken, tagfilters, een speelduurfilter en favorieten/hartjes.
- Accounts, scores en andere veranderlijke gebruikersgegevens.

## Technische basis

- Bouw de app in `app/` met **SvelteKit, TypeScript en Bun**.
- Gebruik de bestaande JSON-catalogus als bron; onderhoud geen tweede kopie van de spelgegevens.
- Zorg dat catalogusafbeeldingen zowel tijdens development als in de productiebuild beschikbaar zijn. De afbeeldingspaden in de catalogus blijven relatief aan `games/`.
- Laad voor het overzicht geen spelregels, scenario’s, pdf’s of video’s.

## Design

### Referentie

Gebruik [01-speeltafel-zonder-hartjes.png](../../design/mocks/01-speeltafel-zonder-hartjes.png) als visuele referentie.

De uitvoering hoeft niet pixelprecies te zijn. Behoud de herkenbare opbouw en sfeer:

- Een donkergroene, viltachtige achtergrond.
- De titel **Spellenkast** met goudkleurige typografie.
- Een rode tweekeuzeschakelaar met goudkleurige omlijsting en een duidelijk geselecteerde stand.
- Goudkleurige categoriekoppen met decoratieve horizontale lijnen.
- Crèmekleurige tegels met afgeronde hoeken, een gouden rand en een subtiele schaduw.
- Donkere, goed leesbare tegeltekst en rode pictogrammen voor spelers en tijd.
- Geen hartjes.

Gebruik echte tekst en HTML-elementen, niet de volledige mock-up als achtergrond of interface. CSS-benaderingen voor textuur, goud en versieringen zijn voldoende; exacte kerstdecoraties zijn geen acceptatie-eis. Decoratie mag geen tekst of bediening bedekken.

### Indeling

- Werk mobile-first.
- Toon op mobiel precies twee tegels naast elkaar. De pagina scrolt verticaal, niet horizontaal.
- Laat op desktop het aantal kolommen meegroeien met de beschikbare breedte, zolang afbeeldingen en tekst goed leesbaar blijven.
- Gebruik op desktop `1rem` binnenruimte aan alle zijden van een tegel. Gebruik daarnaast `1rem` ruimte tussen tegels, zowel horizontaal als verticaal.
- Laat categoriekoppen de volledige breedte van hun sectie innemen.
- Houd afbeelding, titel en metadata binnen een rij zo veel mogelijk uitgelijnd. Lange titels mogen over meerdere regels lopen en worden niet afgekapt.
- Geef doosafbeeldingen een consistent afbeeldingsvlak en behoud hun beeldverhouding. Toon de volledige doos zonder bijsnijden of vervormen.

### Inhoud van een tegel

Elke tegel toont, in deze volgorde:

1. De doosafbeelding uit `beelden.doos`.
2. De volledige `titel`.
3. Het spelersaantal en de speelduur, met de bijbehorende pictogrammen en een visuele scheiding.

Weergave van getallen:

- Bij gelijke minimum- en maximumwaarden: één getal, bijvoorbeeld `2` spelers of `35 min`.
- Bij verschillende waarden: een bereik, bijvoorbeeld `2–5` spelers of `30–60 min`.
- Toon altijd het volledige spelersbereik uit de catalogus; pas de tekst op de tegel niet aan het actieve filter aan.

## Gedrag

### Spelersfilter

- Bij het openen van de pagina is **3–8 spelers** geselecteerd.
- De bezoeker kan met de schakelaar direct wisselen naar **2 spelers** en terug.
- Er is steeds precies één stand geselecteerd. Filteren gebeurt zonder volledige paginaherlading.
- De selectie hoeft niet opgeslagen te worden of in de URL te staan. Na verversen geldt weer de standaardstand.
- Filter uitsluitend op `spelers.min` en `spelers.max`, niet op categorie of tags.

**3–8 spelers** betekent: het spel is met minstens één spelersaantal binnen dit bereik speelbaar. Het hoeft niet alle aantallen van drie tot acht te ondersteunen.

```text
spelers.min <= 8 && spelers.max >= 3
```

**2 spelers** betekent: het spel kan met twee personen worden gespeeld, ook als het daarnaast grotere groepen ondersteunt.

```text
spelers.min <= 2 && spelers.max >= 2
```

Voorbeelden uit de huidige catalogus:

| Spel | 3–8 spelers | 2 spelers |
| --- | --- | --- |
| Carcassonne (2–5) | Ja | Ja |
| Dixit (3–8) | Ja | Nee |
| Cardia (2) | Nee | Ja |
| Cards Against Humanity (4–30) | Ja | Nee |
| Hitster Bingo (2–10) | Ja | Ja |

### Categorieën en volgorde

- Filter eerst de spellen en groepeer de resultaten daarna op `categorie`.
- Toon iedere categorie als een afzonderlijke sectie met een kop.
- Verberg categorieën zonder resultaten.
- Gebruik deze categorievolgorde, met de zichtbare categorieën uit de mock-up vooraan:
  1. Familiespellen
  2. Kaartspellen
  3. Partyspellen
  4. Duelspellen
  5. Bordspellen
- Behoud binnen een categorie de volgorde uit `games/index.json`.
- Toon bij nul resultaten de melding: **Geen spellen voor dit spelersaantal.**

## Databronnen

- [Spelcatalogus](../../../games/index.json): één vermelding per spel. Gebruik `id` als stabiele sleutel, `titel` voor de titel, `categorie` voor de groepering, `beelden.doos` voor de afbeelding en `spelers` en `minuten` voor de metadata en filtering.
- Los afbeeldingspaden zoals `beelden.doos.pad` op ten opzichte van de catalogusmap `games/`, niet ten opzichte van de paginaroute. Gebruik lokale afbeeldingen, niet de externe URL in `bron`.
- [Taglabels](../../../games/tags.json) koppelt tag-ID’s aan Nederlandse labels. Tags worden in v0.1 niet getoond of gebruikt om te filteren; dit bestand hoeft voor het overzicht niet geladen te worden.
- De catalogus is leidend, ook wanneer de mock-up andere spelgegevens toont. Corrigeer twijfelgevallen in de catalogus niet stilzwijgend tijdens de implementatie.

Zie de [catalogus- en tagreferentie](../../game-tags.md) voor velddefinities. De app leest de JSON-bestanden, niet de Markdown-documentatie.

## Toegankelijkheid

- Gebruik één paginatitel en semantische koppen voor de categorieën.
- Maak de schakelaar met toetsenbord bedienbaar, met zichtbare focus en een programmatisch herkenbare geselecteerde stand.
- Geef beide filteropties een aanraakvlak van minimaal 44 × 44 CSS-pixels.
- Maak de geselecteerde stand niet alleen met een kleurverschil herkenbaar.
- Gebruik `beelden.doos.alt` voor de alt-tekst van de doosafbeelding.
- Zorg dat spelersaantal en speelduur ook zonder de pictogrammen begrijpelijk zijn voor schermlezers. Verberg puur decoratieve pictogrammen en versieringen voor hulptechnologie.
- Houd tekstcontrast op minimaal WCAG AA-niveau.

## Acceptatie en verificatie

- De app start en de productiebuild slaagt met de afgesproken stack.
- De standaardweergave en beide filterstanden voldoen aan de regels en voorbeelden hierboven.
- Automatische tests dekken filtergrenzen, spellen die in beide standen passen, groepering, volgorde en het verbergen van lege categorieën. Gebruik aanvullende testdata voor grensgevallen die niet in de catalogus voorkomen.
- Browsercontroles bevestigen dat de schakelaar werkt met aanraking/muis en toetsenbord, zonder paginaherlading.
- Controleer de indeling op minimaal 320px, 375px, 768px en 1280px breedte: op mobiel twee kolommen, op grotere schermen een passend raster, nergens horizontale overflow.
- Lange titels zoals **The Lord of the Rings: Duel for Middle-earth** en **Unmatched: Houdini vs. The Genie** blijven volledig leesbaar.
- Alle zichtbare doosafbeeldingen laden in development en in de productiebuild, zonder vervorming of bijsnijden.
- Spelersaantallen en vaste of variabele speelduur worden correct weergegeven vanuit de catalogus.
- De pagina volgt de kleurstelling en opbouw van de referentie, zonder hartjes of niet-werkende navigatie.
