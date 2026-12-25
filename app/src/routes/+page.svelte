<script lang="ts">
  import '@fontsource/lora/latin-700.css';
  import { filters, formatRange, groupGames } from '$lib/library';
  import type { PageProps } from './$types';
  import './library.css';

  let { data }: PageProps = $props();
  let selected = $state(0);
  const sections = $derived(groupGames(data.games, filters[selected]));
</script>

<svelte:head><title>Spellenkast</title></svelte:head>

<main>
  <header>
    <h1>Spellenkast</h1>
    <div class="flourish" aria-hidden="true"><i></i></div>
    <fieldset>
      <legend class="sr-only">Aantal spelers</legend>
      {#each filters as filter, index (filter.min)}
        <label>
          <input type="radio" name="players" value={index} bind:group={selected} />
          {formatRange(filter)} spelers
        </label>
      {/each}
    </fieldset>
  </header>

  {#each sections as section (section.name)}
    <section>
      <h2>{section.name}</h2>
      <ul>
        {#each section.games as game (game.id)}
          <li>
            <img src={game.src} alt={game.alt} />
            <h3>{game.titel}</h3>
            <div class="details">
              <span>
                <svg aria-hidden="true" viewBox="0 0 32 22" fill="currentColor">
                  <circle cx="16" cy="5" r="4.5"/><circle cx="5" cy="7" r="3.5"/><circle cx="27" cy="7" r="3.5"/>
                  <path d="M8 21v-2a8 8 0 0 1 16 0v2zM0 21v-4q0-6 8-5-2 3-2 7v2zM32 21v-4q0-6-8-5 2 3 2 7v2z"/>
                </svg>
                {formatRange(game.spelers)}<span class="sr-only"> spelers</span>
              </span>
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6" fill="none">
                  <circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3"/>
                </svg>
                {formatRange(game.minuten)} min
              </span>
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {:else}
    <p>Geen spellen voor dit spelersaantal.</p>
  {/each}
</main>
