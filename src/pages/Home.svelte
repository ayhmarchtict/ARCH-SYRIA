<script>
  import { onMount } from "svelte";
  import { app, t, f, imgUrl, priceText } from "../lib/store.svelte.js";
  import ProjectCard from "../components/ProjectCard.svelte";
  import Icon from "../components/Icon.svelte";

  const featured = $derived(app.content.projects.slice(1, 4));
  const services = $derived(app.content.services);
  const heroText = $derived(app.content.settings["hero_" + app.lang]);

  // One project, two lights: starts at dusk, settles into night, and the visitor can switch.
  let night = $state(false);
  onMount(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => (night = true), 2600);
    return () => clearTimeout(id);
  });
  const pick = (value) => (night = value);
</script>

<section class="hero wrap">
  <div class="stage" class:is-night={night}>
    <img
      class="stage-img"
      src={imgUrl("images/airport-dusk.webp")}
      alt=""
      fetchpriority="high"
    />
    <img
      class="stage-img night"
      src={imgUrl("images/airport-night.webp")}
      alt=""
    />

    <div class="light-switch" role="group" aria-label={t("lightToggle")}>
      <button aria-pressed={!night} onclick={() => pick(false)}>
        <Icon name="sun" />{t("dusk")}
      </button>
      <button aria-pressed={night} onclick={() => pick(true)}>
        <Icon name="moon" />{t("night")}
      </button>
    </div>

    <div class="stage-copy">
      <h1>{t("heroTitle")}</h1>
      <p class="lead">{heroText || t("heroSub")}</p>
      <div class="stage-actions">
        <a class="btn btn-primary" href="#request">{t("request")}</a>
        <a class="btn btn-ghost" href="#portfolio">{t("seeWork")}</a>
      </div>
    </div>
    <p class="stage-note">{t("heroNote")}</p>
  </div>
</section>

<section class="section wrap" style="padding-top:clamp(56px,9vw,112px)">
  <div class="section-head">
    <div>
      <h2>{t("recent")}</h2>
      <p>{t("recentSub")}</p>
    </div>
    <a class="link" href="#portfolio">{t("allWork")}<Icon name="arrow" /></a>
  </div>
  <div class="home-work">
    {#each featured as p (p.id)}<ProjectCard {p} eager={false} />{/each}
  </div>
</section>

<section class="section wrap">
  <div class="split">
    <div class="split-sticky">
      <h2>{t("whatIDo")}</h2>
      <p>{t("whatIDoSub")}</p>
      <a class="btn btn-ghost" href="#services">{t("allServices")}</a>
    </div>
    <ul class="rows">
      {#each services as s (s.id)}
        <li>
          <a class="row" href="#service-{s.id}">
            <div>
              <h3>{f(s, "name")}</h3>
              <p>{f(s, "desc")}</p>
            </div>
            <span class="chev"><Icon name="chev" /></span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>

<section class="section wrap">
  <div class="section-head">
    <div>
      <h2>{t("stepsTitle")}</h2>
      <p>{t("stepsSub")}</p>
    </div>
  </div>
  <ol class="steps">
    {#each [1, 2, 3, 4] as n}
      <li class="step">
        <h3>{t("s" + n)}</h3>
        <p>{t("s" + n + "d")}</p>
      </li>
    {/each}
  </ol>
</section>

<section class="section wrap">
  <div class="why">
    {#each [1, 2, 3] as n}
      <div>
        <h3>{t("why" + n)}</h3>
        <p>{t("why" + n + "d")}</p>
      </div>
    {/each}
  </div>
</section>

<section class="section wrap">
  <div class="band">
    <div>
      <h2>{t("ctaTitle")}</h2>
      <p>{t("ctaSub")}</p>
    </div>
    <a class="btn btn-primary" href="#request">{t("request")}</a>
  </div>
</section>
