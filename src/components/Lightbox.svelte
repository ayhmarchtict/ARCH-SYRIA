<script>
  import { t, useOriginal } from "../lib/store.svelte.js";
  import Icon from "./Icon.svelte";
  let { images, index = $bindable(-1), alt = "" } = $props();
  let dlg;

  $effect(() => {
    if (!dlg) return;
    if (index >= 0 && !dlg.open) dlg.showModal();
    if (index < 0 && dlg.open) dlg.close();
  });
  const go = (d) => (index = (index + d + images.length) % images.length);
  function key(e) {
    if (e.key === "ArrowRight")
      go(document.documentElement.dir === "rtl" ? -1 : 1);
    if (e.key === "ArrowLeft")
      go(document.documentElement.dir === "rtl" ? 1 : -1);
  }
</script>

<dialog
  class="lightbox"
  bind:this={dlg}
  onclose={() => (index = -1)}
  onkeydown={key}
  aria-label={alt}
>
  {#if index >= 0}
    <div
      class="lb-in"
      onclick={(e) => e.target === e.currentTarget && (index = -1)}
      role="presentation"
    >
      <img
        src={images[index].lg}
        data-src={images[index].src}
        onerror={useOriginal}
        alt="{alt} — {t('imageOf')} {index + 1}"
      />
    </div>
    <button
      class="lb-btn lb-close"
      onclick={() => (index = -1)}
      aria-label={t("close")}
    >
      <Icon name="close" />
    </button>
    {#if images.length > 1}
      <button
        class="lb-btn lb-prev"
        onclick={() => go(-1)}
        aria-label={t("prev")}
      >
        <Icon name="left" />
      </button>
      <button
        class="lb-btn lb-next"
        onclick={() => go(1)}
        aria-label={t("next")}
      >
        <Icon name="right" />
      </button>
      <span class="lb-count">{index + 1} / {images.length}</span>
    {/if}
  {/if}
</dialog>
