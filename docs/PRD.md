# Producteisen — spellenwiki voor het kerstevenement

## Doel

Tijdens het kerstevenement willen spelers samen een spel kiezen, snel beginnen en tijdens een potje een regel kunnen opzoeken. De app helpt aan tafel: de spelers spelen het fysieke spel en gebruiken de app voor uitleg, het vormen van groepjes en het bijhouden van scores.

De meeste spelers zullen waarschijnlijk hun telefoon gebruiken. De uitleg moet ook te volgen zijn voor iemand van acht jaar die het spel nog nooit heeft gespeeld. (alleen taal en uitleg)

## Eisen voor de eerste versie

### Algemeen

- De app en de eigen speluitleg zijn Nederlandstalig. Een anderstalige handleiding mag als extra naslag dienen.
- Ontwerp eerst voor mobiel. Tekst en belangrijke details in afbeeldingen zijn op een telefoon leesbaar zonder in te zoomen.

### Een spel kiezen

- Toon de spellen die bij het gekozen evenement beschikbaar zijn, met een kop per categorie.
- Geef elk spel een tegel met de doosafbeelding en de titel. De tegel opent een eigen spelpagina.
- Laat op de spelpagina zien met hoeveel mensen je kunt spelen, hoelang een potje ongeveer duurt, wat het doel is en hoe je speelt.

Zie [Spellenoverzicht](concepts/GameBrowser.md).

### Een spel leren en regels opzoeken

- Bied een korte uitleg én een visuele uitleg in stappen. Een speler kan de stappen op volgorde volgen of meteen een specifieke vraag kiezen.
- Laat met concrete spelsituaties zien wat er op tafel ligt, welke keuze de speler maakt en wat er daarna verandert. Leg ook uit wie punten krijgt en waarom.
- Houd de aandacht bij één handeling of vraag per stap. Gebruik korte zinnen, bekende woorden en een passend beeld. Houd extra spelvarianten apart van het eerste potje.
- De basisregels moeten te begrijpen zijn zonder een pdf te openen of een video te bekijken.

Zie [Visuele speluitleg](concepts/GameGuide.md) en de [Carcassonne-proef](../content/spellen/carcassonne/scenario/uitleg.md).

### Samen spelen op een evenement

- Een geregistreerde gebruiker kan een evenement maken, spellen kiezen en een uitnodigingslink delen via WhatsApp.
- Het evenement heeft een deelnemerslijst. Uitgenodigde spelers kunnen een speelgroep maken of via een vrije plek aansluiten bij een bestaande groep.
- Spelers kunnen per speelgroep de score van hun potje bijhouden. De scores blijven na het evenement in te zien.

Zie [Evenementen en speelgroepen](concepts/Events.md).

## Wanneer werkt dit aan tafel?

- **Kiezen:** twee spelers kunnen op hun telefoon nagaan of een beschikbaar spel met twee personen kan en binnen hun tijd past.
- **Beginnen:** een nieuwe speler kan met de afbeeldingen het spel klaarleggen en de eerste beurt uitvoeren.
- **Opzoeken:** iemand die midden in een potje Carcassonne vraagt wie de punten voor een klooster krijgt, kan direct het juiste voorbeeld openen zonder de hele uitleg te doorlopen.
- **Samenspelen:** een uitgenodigde speler kan zien wie meedoet, aansluiten bij een potje en na afloop de score van de eigen groep terugvinden.

## Huidige fase en open keuzes

We verzamelen nu de [spellen en bronnen](../content/spellen/README.md) voor de [evenementlijst](list-of-games.md). Carcassonne is de eerste uitgebreide proef. De overige spellen hebben nog niet dezelfde diepgang. De vervolgstap is beoordelen of de proef eenvoudig genoeg is voordat we alle spellen zo uitwerken.

SvelteKit is de voorkeur vanwege de mogelijkheid om onderdelen een eigen route te geven. De precieze navigatie, het gebruik van tabbladen en het visuele ontwerp liggen nog niet vast. Deze fase omvat geen bouw van de app.
