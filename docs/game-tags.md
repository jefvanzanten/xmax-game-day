# Game tags en spelcatalogus

[games/index.json](../games/index.json) bevat de statische catalogus, inclusief de tag-ID’s per spel. [games/tags.json](../games/tags.json) koppelt die ID’s aan Nederlandse labels. Zo kan de spelkiezer met één bestand alle spellen groeperen en filteren. De spelregels, scenario’s en afbeeldingen blijven in `games/<id>/` en hoeven pas bij het openen van een spel geladen te worden.

## Catalogus

Verkort voorbeeld zonder `beelden`, `bronnen`, `handleiding` en `video`:

```json
[
  {
    "id": "carcassonne",
    "titel": "Carcassonne",
    "categorie": "Familiespellen",
    "tags": ["tegels-leggen", "gebiedscontrole"],
    "spelers": { "min": 2, "max": 5 },
    "minuten": { "min": 35, "max": 35 },
    "uitleg": "carcassonne/spelregels.md",
    "scenario": "carcassonne/scenario/uitleg.md"
  }
]
```

- `id` is uniek en stabiel. Een evenement verwijst naar dit ID, niet naar de titel of de positie in de array.
- `categorie` bepaalt onder welke kop het spel verschijnt. Gebruik één van de vijf koppen uit de [spellenlijst](list-of-games.md).
- `tags` bevat unieke ID’s uit de tabel hieronder. Gebruik `[]` als er nog geen tags zijn toegekend. De volgorde heeft geen betekenis.
- Filter spelersaantal en speelduur rechtstreeks op `spelers` en `minuten`. Voor vier spelers geldt bijvoorbeeld `spelers.min <= 4 && 4 <= spelers.max`. Een tag `4-spelers` is dus niet nodig.
- Bestandspaden zijn relatief aan `games/`. Bewaar veranderlijke gegevens zoals bezetting en scores bij het evenement, niet in de catalogus.

## Tagdefinities

Gebruik in JSON de vaste ID in kleine letters met koppeltekens. Het label mag later wijzigen zonder de spellen aan te passen.

| ID | Label | Wanneer gebruiken? |
| --- | --- | --- |
| `bluffen` | Bluffen | Spelers proberen anderen te misleiden over hun intenties of informatie. |
| `creativiteit` | Creativiteit | Spelers bedenken associaties of originele combinaties. |
| `deductie` | Deductie | Spelers sluiten mogelijkheden uit op basis van aanwijzingen. |
| `dobbelstenen` | Dobbelstenen | Dobbelworpen sturen het spelverloop. |
| `gebiedscontrole` | Gebiedscontrole | Spelers strijden om de meerderheid of controle in gebieden. |
| `gevechten` | Gevechten | Aanvallen en schade toebrengen staan centraal. |
| `handbeheer` | Handbeheer | Spelers kiezen welke kaarten ze nu spelen en welke ze bewaren. |
| `muziek` | Muziek | Spelers herkennen of beoordelen muziekfragmenten. |
| `patronen` | Patronen vormen | Spelers proberen stukken in een bepaalde opstelling te krijgen. |
| `racen` | Racen | Spelers proberen als eerste de finish te bereiken. |
| `teams` | Teams | Spelers werken in teams tegen elkaar. |
| `tegels-leggen` | Tegels leggen | Spelers bouwen het speelveld op met tegels. |
| `tijdsdruk` | Tijdsdruk | Een timer of de snelheid van andere spelers beperkt de bedenktijd. |
| `woorden` | Woorden | Spelers zoeken, omschrijven of raden woorden en namen. |

## Tags onderhouden

Voeg een nieuwe tag eerst toe aan `games/tags.json` en beschrijf hierboven wanneer die van toepassing is. Wijs de tag daarna toe in `games/index.json`.
