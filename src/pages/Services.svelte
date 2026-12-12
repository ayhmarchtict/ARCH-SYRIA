<script>
  import { app, t, f, priceText, hasPrice } from "../lib/store.svelte.js";
  import Icon from "../components/Icon.svelte";
</script>

<section class="wrap page-head">
  <h1>{t("servicesTitle")}</h1>
  <p class="lead">{t("servicesSub")}</p>
</section>

<section class="section wrap" style="padding-top:16px">
  <div class="service-grid">
    {#each app.content.services as s (s.id)}
      <article class="service-card">
        <h3>{f(s, "name")}</h3>
        <p>{f(s, "desc")}</p>
        <div class="service-foot">
          <span class="price" class:none={!hasPrice(s)}>
            {#if hasPrice(s)}{t("startingAt")} {priceText(s)}{:else}{priceText(
                s,
              )}{/if}
          </span>
          <a class="link" href="#service-{s.id}">
            {t("details")}<Icon name="arrow" />
          </a>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="section wrap">
  <div class="band">
    <div>
      <h2>{t("howPricing")}</h2>
      <p>{t("howPricingText")}</p>
    </div>
    <a class="btn btn-primary" href="#request">{t("request")}</a>
  </div>
</section>
