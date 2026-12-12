<script>
  import { app, t, setLang } from "../lib/store.svelte.js";
  import Icon from "./Icon.svelte";

  let open = $state(false);
  const links = [
    ["home", "home"],
    ["services", "services"],
    ["portfolio", "portfolio"],
    ["about", "about"],
    ["contact", "contact"],
  ];
  const current = $derived(
    app.route === "service"
      ? "services"
      : app.route === "project"
        ? "portfolio"
        : app.route,
  );
  $effect(() => {
    app.route;
    app.arg;
    open = false;
  });
  const logo = `url(${new URL(import.meta.env.BASE_URL + "logo.png", document.baseURI).href})`;
</script>

<header class="header" style:--logo={logo}>
  <div class="wrap header-in">
    <a class="brand" href="#home" aria-label="{t('brand')} — {t('home')}">
      <span class="brand-mark"></span>
      <span>{t("brand")}</span>
    </a>

    <nav class="nav" class:open id="site-nav" aria-label="Main">
      {#each links as [route, key]}
        <a
          href="#{route}"
          aria-current={current === route ? "page" : undefined}
        >
          {t(key)}
        </a>
      {/each}
      <a class="nav-cta" href="#request">{t("request")}</a>
    </nav>

    <div class="header-actions">
      <button
        class="lang"
        onclick={() => setLang(app.lang === "ar" ? "en" : "ar")}
        lang={app.lang === "ar" ? "en" : "ar"}
      >
        {t("langSwitch")}
      </button>
      <a class="btn btn-primary btn-sm" href="#request">{t("request")}</a>
      <button
        class="burger"
        aria-label={t("menu")}
        aria-expanded={open}
        aria-controls="site-nav"
        onclick={() => (open = !open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
    </div>
  </div>
</header>
