# Game tags en spelcatalogus

Voorstel: behoud [games/index.json](../games/index.json) als één statische catalogus. Voeg aan elk spel een veld `tags` toe. Zo kan de spelkiezer met één bestand alle spellen groeperen en filteren. De spelregels, scenario’s en afbeeldingen blijven in `games/<id>/` en hoeven pas bij het openen van een spel geladen te worden.

## JSON-blauwdruk

Verkort voorbeeld van de bestaande array. Alleen `tags` is nieuw; de overige velden zoals `beelden`, `bronnen`, `handleiding` en `video` blijven behouden.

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
- `categorie` bepaalt onder welke kop het spel verschijnt. Gebruik één van de vijf koppen uit de [spellenlijst](list-of-games.md). De huidige JSON gebruikt nog deels de oude indeling.
- `tags` bevat unieke ID’s uit de tabel hieronder. Gebruik `[]` als er nog geen tags zijn toegekend. De volgorde heeft geen betekenis.
- Filter spelersaantal en speelduur rechtstreeks op `spelers` en `minuten`. Voor vier spelers geldt bijvoorbeeld `spelers.min <= 4 && 4 <= spelers.max`. Een tag `4-spelers` is dus niet nodig.
- Bestandspaden zijn relatief aan `games/`. Bewaar veranderlijke gegevens zoals bezetting en scores bij het evenement, niet in de catalogus.

## Voorgestelde tags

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

## Eerste toewijzing per spel

Voorstel voor de bestaande spel-ID’s. Na invoering is `games/index.json` de bron voor de toewijzingen en kan deze tabel vervallen.

| Spel-ID | Tags |
| --- | --- |
| `hielenlikkers` | `bluffen` |
| `happy-little-dinosaurs` | `handbeheer` |
| `king-of-tokyo-duel` | `dobbelstenen`, `gevechten` |
| `duel-for-middle-earth` | `gebiedscontrole` |
| `cardia` | `handbeheer` |
| `soulaween` | `patronen` |
| `unmatched-houdini-vs-the-genie` | `gevechten`, `handbeheer` |
| `quick-stop` | `woorden`, `tijdsdruk` |
| `magical-athlete` | `racen`, `dobbelstenen` |
| `cards-against-humanity` | `creativiteit`, `handbeheer` |
| `hitster-bingo` | `muziek` |
| `30-seconds` | `teams`, `woorden`, `tijdsdruk` |
| `pokemon-wie-ben-ik` | `deductie` |
| `carcassonne` | `tegels-leggen`, `gebiedscontrole` |
| `dixit` | `creativiteit` |
| `king-of-tokyo` | `dobbelstenen`, `gevechten` |

## Wanneer meerdere JSON-bestanden?

Als de interface eigen labels voor filters nodig heeft, zet dan alleen de vertaling van ID naar label in `games/tags.json`. Bijvoorbeeld:

```json
{
  "tegels-leggen": "Tegels leggen",
  "gebiedscontrole": "Gebiedscontrole"
}
```

Een aparte `games/<id>/data.json` per spel is pas zinvol als je de spellen liever per map beheert. Genereer in dat geval `games/index.json` bij het bouwen van de app uit die bestanden. Zo hoeft de spelkiezer niet elk bestand apart op te vragen en onderhoud je dezelfde gegevens niet op twee plaatsen.
