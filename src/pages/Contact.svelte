<script>
  import { app, t, waLink, safeUrl } from "../lib/store.svelte.js";
  import Icon from "../components/Icon.svelte";
  const st = $derived(app.content.settings);
  const any = $derived(!!(waLink() || safeUrl(st.instagram) || st.email));
</script>

<section class="wrap page-head">
  <h1>{t("contactTitle")}</h1>
  <p class="lead">{t("contactSub")}</p>
</section>

<section class="section wrap" style="padding-top:16px">
  {#if any}
    <div class="channels">
      {#if waLink()}
        <a class="channel" href={waLink()} target="_blank" rel="noopener">
          <small>{t("whatsapp")}</small><strong
            dir="ltr"
            style="text-align:start"
          >
            +{st.whatsapp.replace(/\D/g, "")}
          </strong>
          <span class="link">{t("chat")}<Icon name="arrow" /></span>
        </a>
      {/if}
      {#if safeUrl(st.instagram)}
        <a class="channel" href={st.instagram} target="_blank" rel="noopener">
          <small>{t("instagram")}</small><strong
            dir="ltr"
            style="text-align:start"
          >
            {st.instagram
              .replace(/^https:\/\/(www\.)?instagram\.com\//, "@")
              .replace(/\/$/, "")}
          </strong>
          <span class="link">{t("follow")}<Icon name="arrow" /></span>
        </a>
      {/if}
      {#if st.email}
        <a class="channel" href="mailto:{st.email}">
          <small>{t("email")}</small><strong dir="ltr" style="text-align:start">
            {st.email}
          </strong>
          <span class="link">{t("writeUs")}<Icon name="arrow" /></span>
        </a>
      {/if}
    </div>
  {:else}
    <div class="empty">
      <p>{t("contactEmpty")}</p>
      <a class="btn btn-primary" href="#request">{t("request")}</a>
    </div>
  {/if}
</section>
