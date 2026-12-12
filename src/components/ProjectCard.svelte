<script>
  import { t, f, projectImageSet, catName, useOriginal } from "../lib/store.svelte.js";
  let { p, eager = false } = $props();
  const imgs = $derived(projectImageSet(p));
</script>

<a class="card" href="#project-{p.id}">
  <div class="thumb">
    {#if imgs[0]}<img
        src={imgs[0].sm}
        data-src={imgs[0].src}
        onerror={useOriginal}
        alt={f(p, "title")}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />{/if}
    {#if imgs.length > 1}<span class="count">
        {imgs.length}
        {t("images")}
      </span>{/if}
  </div>
  <div class="card-meta">
    <h3>{f(p, "title")}</h3>
    <span>{catName(p.cat)}</span>
  </div>
</a>
