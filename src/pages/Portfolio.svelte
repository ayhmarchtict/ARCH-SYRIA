<script>
  import { app, t, catName } from "../lib/store.svelte.js";
  import ProjectCard from "../components/ProjectCard.svelte";

  let filter = $state("all");
  const used = $derived(
    app.content.categories.filter((c) =>
      app.content.projects.some((p) => p.cat === c.id),
    ),
  );
  const shown = $derived(
    filter === "all"
      ? app.content.projects
      : app.content.projects.filter((p) => p.cat === filter),
  );
</script>

<section class="wrap page-head">
  <h1>{t("portfolioTitle")}</h1>
  <p class="lead">{t("portfolioSub")}</p>
</section>

<section class="section wrap" style="padding-top:16px">
  {#if used.length > 1}
    <div class="chips" role="group" aria-label={t("category")}>
      <button
        class="chip"
        aria-pressed={filter === "all"}
        onclick={() => (filter = "all")}
      >
        {t("all")}
      </button>
      {#each used as c (c.id)}
        <button
          class="chip"
          aria-pressed={filter === c.id}
          onclick={() => (filter = c.id)}
        >
          {catName(c.id)}
        </button>
      {/each}
    </div>
  {/if}

  {#if shown.length}
    <div class="grid-work">
      {#each shown as p, i (p.id)}<ProjectCard {p} eager={i < 3} />{/each}
    </div>
  {:else}
    <p class="empty">{t("noProjects")}</p>
  {/if}
</section>
