<script>
  import { app, t } from "../lib/store.svelte.js";
  const text = $derived(
    app.content.settings["about_" + app.lang] || t("aboutText"),
  );
  const logo = `url(${new URL(import.meta.env.BASE_URL + "logo.png", document.baseURI).href})`;
</script>

<section class="wrap page-head" style:--logo={logo}>
  <div class="about-top">
    <div>
      <h1>{t("aboutTitle")}</h1>
      <p class="prose" style="margin-top:22px">{text}</p>
    </div>
    <div class="about-logo" aria-hidden="true"><i></i></div>
  </div>
</section>

<section class="section wrap">
  <div class="section-head"><h2>{t("valuesTitle")}</h2></div>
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
  <div class="split">
    <h2>{t("tools")}</h2>
    <p class="prose">{t("toolsText")}</p>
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
