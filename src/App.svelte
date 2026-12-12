<script>
  import { onMount } from "svelte";
  import {
    app,
    setLang,
    parseHash,
    t,
    f,
    service,
    project,
    waLink,
  } from "./lib/store.svelte.js";
  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
  import Icon from "./components/Icon.svelte";
  import Home from "./pages/Home.svelte";
  import Services from "./pages/Services.svelte";
  import Service from "./pages/Service.svelte";
  import Portfolio from "./pages/Portfolio.svelte";
  import Project from "./pages/Project.svelte";
  import About from "./pages/About.svelte";
  import Contact from "./pages/Contact.svelte";
  import Request from "./pages/Request.svelte";
  import Admin from "./pages/Admin.svelte";
  import NotFound from "./pages/NotFound.svelte";

  const pages = {
    home: Home,
    services: Services,
    service: Service,
    portfolio: Portfolio,
    project: Project,
    about: About,
    contact: Contact,
    request: Request,
    admin: Admin,
  };
  // Old links to the separate pricing page now lead to services.
  const route = $derived(app.route === "pricing" ? "services" : app.route);
  const Page = $derived(pages[route] || NotFound);
  let main;

  onMount(() => {
    setLang(app.lang);
    parseHash();
    const onHash = () => {
      parseHash();
      scrollTo(0, 0);
      main?.focus({ preventScroll: true });
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  });

  $effect(() => {
    const item =
      route === "service"
        ? service(app.arg)
        : route === "project"
          ? project(app.arg)
          : null;
    const name = item
      ? f(item, route === "service" ? "name" : "title")
      : route === "home" || !pages[route]
        ? ""
        : t(route === "request" ? "request" : route);
    document.title = name
      ? `${name} — ${t("brand")}`
      : `${t("brand")} — ${t("footerLine")}`;
  });
</script>

<a
  class="skip"
  href="#main"
  onclick={(e) => {
    e.preventDefault();
    main?.focus();
  }}
>
  {t("skip")}
</a>
<Header />
<main id="main" tabindex="-1" bind:this={main} style="outline:none">
  <Page />
</main>
<Footer />
{#if waLink() && route !== "request"}
  <a class="wa-float" href={waLink()} target="_blank" rel="noopener">
    <Icon name="chat" />{t("whatsapp")}
  </a>
{/if}
