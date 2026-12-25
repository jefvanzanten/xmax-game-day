# Spellenkast

Voer vanuit `app/` eerst `bun install` uit en start de ontwikkelserver met `bun run dev`.

- `bun test` test de filters, groepering en getalweergave.
- `bun run check` controleert Svelte en TypeScript.
- `bun run lint` voert ESLint uit.
- `bun run build` maakt de statische site in `build/`.
- `bun run preview` serveert de laatste build lokaal.

De app leest `../games/index.json` en gebruikt de lokale doosafbeeldingen uit `../games/`. Bouw na cataloguswijzigingen de site opnieuw.
