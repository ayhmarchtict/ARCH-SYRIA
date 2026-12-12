<script>
  import {
    app,
    t,
    f,
    lines,
    project,
    projectImageSet,
    useOriginal,
    catName,
    service,
  } from "../lib/store.svelte.js";
  import ProjectCard from "../components/ProjectCard.svelte";
  import Lightbox from "../components/Lightbox.svelte";
  import Icon from "../components/Icon.svelte";
  import NotFound from "./NotFound.svelte";

  const p = $derived(project(app.arg));
  const imgs = $derived(projectImageSet(p));
  const more = $derived(
    app.content.projects.filter((x) => x.id !== app.arg).slice(0, 3),
  );
  const svc = $derived(service(p?.service));
  let open = $state(-1);
  $effect(() => {
    app.arg;
    open = -1;
  });
</script>

{#if !p}
  <NotFound />
{:else}
  <section class="wrap page-head">
    <a class="crumb" href="#portfolio"><Icon name="back" />{t("back")}</a>
    <h1>{f(p, "title")}</h1>
  </section>

  <section class="section wrap" style="padding-top:8px">
    <div class="gallery" class:multi={imgs.length > 1}>
      {#each imgs as img, i}
        <button
          onclick={() => (open = i)}
          aria-label="{t('openImage')} {i + 1}"
        >
          <img
            src={img.md}
            data-src={img.src}
            onerror={useOriginal}
            alt="{f(p, 'title')} — {t('imageOf')} {i + 1}"
            loading={i < 2 ? "eager" : "lazy"}
            decoding="async"
          />
        </button>
      {/each}
    </div>

    <div class="project-body">
      <p class="prose">{f(p, "desc")}</p>
      <dl class="facts">
        <div>
          <dt>{t("category")}</dt>
          <dd>{catName(p.cat) || "—"}</dd>
        </div>
        {#if svc}<div>
            <dt>{t("service")}</dt>
            <dd>
              <a class="link" href="#service-{svc.id}">{f(svc, "name")}</a>
            </dd>
          </div>{/if}
        {#if p.software}<div>
            <dt>{t("software")}</dt>
            <dd>{p.software}</dd>
          </div>{/if}
        <a class="btn btn-primary" href="#request-{p.service || ''}">
          {t("request")}
        </a>
      </dl>
    </div>
  </section>

  {#if more.length}
    <section class="section wrap">
      <div class="section-head"><h2>{t("allWork")}</h2></div>
      <div class="grid-work">
        {#each more as m (m.id)}<ProjectCard p={m} />{/each}
      </div>
    </section>
  {/if}

  <Lightbox images={imgs} bind:index={open} alt={f(p, "title")} />
{/if}
