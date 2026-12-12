<script>
  import {
    app,
    t,
    f,
    lines,
    service,
    priceText,
    hasPrice,
  } from "../lib/store.svelte.js";
  import ProjectCard from "../components/ProjectCard.svelte";
  import Icon from "../components/Icon.svelte";
  import NotFound from "./NotFound.svelte";

  const s = $derived(service(app.arg));
  const related = $derived(
    app.content.projects.filter((p) => p.service === app.arg).slice(0, 3),
  );
  const faq = $derived(
    lines(f(s, "faq")).map((l) => {
      const i = l.indexOf("|");
      return i < 0 ? [l, ""] : [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
</script>

{#if !s}
  <NotFound />
{:else}
  <section class="wrap page-head">
    <a class="crumb" href="#services">
      <Icon name="back" />{t("backServices")}
    </a>
    <h1>{f(s, "name")}</h1>
    <p class="lead">{f(s, "desc")}</p>
  </section>

  <section class="section wrap" style="padding-top:16px">
    <div class="detail">
      <div>
        {#if lines(f(s, "inc")).length}
          <div class="block">
            <h2>{t("includes")}</h2>
            <ul class="ticks">
              {#each lines(f(s, "inc")) as li}<li>{li}</li>{/each}
            </ul>
          </div>
        {/if}
        {#if lines(f(s, "extras")).length}
          <div class="block">
            <h2>{t("extras")}</h2>
            <ul class="ticks">
              {#each lines(f(s, "extras")) as li}<li>{li}</li>{/each}
            </ul>
          </div>
        {/if}
        {#if faq.length}
          <div class="block">
            <h2>{t("faq")}</h2>
            {#each faq as [q, a]}
              {#if a}<details class="qa">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              {:else}<p class="muted" style="padding:10px 0">{q}</p>{/if}
            {/each}
          </div>
        {/if}
      </div>

      <aside class="aside-card">
        <div>
          <small>{hasPrice(s) ? t("startingAt") : ""}</small>
          <span class="big">{priceText(s)}</span>
        </div>
        {#if s.days}<div>
            <small>{t("duration")}</small><strong>{s.days}</strong>
          </div>{/if}
        <a class="btn btn-primary" href="#request-{s.id}">{t("requestThis")}</a>
        <p class="note">{t("priceNote")}</p>
      </aside>
    </div>
  </section>

  {#if related.length}
    <section class="section wrap">
      <div class="section-head"><h2>{t("related")}</h2></div>
      <div class="grid-work">
        {#each related as p (p.id)}<ProjectCard {p} />{/each}
      </div>
    </section>
  {/if}
{/if}
