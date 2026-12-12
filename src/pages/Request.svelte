<script>
  import { app, t, f, service, waLink, waNumber } from "../lib/store.svelte.js";
  import Icon from "../components/Icon.svelte";

  let name = $state("");
  let university = $state("");
  let year = $state("");
  let via = $state("");
  let serviceId = $state(service(app.arg) ? app.arg : "");
  let brief = $state("");
  let deadline = $state("");
  let budget = $state("");
  let error = $state("");
  let summary = $state("");
  let copied = $state(false);

  // Keep the selected service in sync when arriving from a service page.
  $effect(() => {
    if (service(app.arg)) serviceId = app.arg;
  });

  function build(e) {
    e.preventDefault();
    if (!name.trim() || !serviceId || !brief.trim()) {
      error = t("missing");
      return;
    }
    error = "";
    const s = service(serviceId);
    summary = [
      `${t("msgHeader")} — ${t("brand")}`,
      "",
      `${t("name")}: ${name.trim()}`,
      university.trim() && `${t("university")}: ${university.trim()}`,
      year.trim() && `${t("year")}: ${year.trim()}`,
      via.trim() && `${t("via")}: ${via.trim()}`,
      `${t("service")}: ${f(s, "name")}`,
      deadline && `${t("deadline")}: ${deadline}`,
      budget && `${t("budget")}: $${budget}`,
      "",
      `${t("brief")}:`,
      brief.trim(),
    ]
      .filter((l) => l !== false)
      .join("\n");
    queueMicrotask(() =>
      document
        .getElementById("summary")
        ?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      copied = true;
      setTimeout(() => (copied = false), 2200);
    } catch {
      /* user can select text manually */
    }
  }
</script>

<section class="wrap page-head">
  <h1>{t("requestTitle")}</h1>
  <p class="lead">{t("requestSub")}</p>
</section>

<section class="section wrap" style="padding-top:16px">
  {#if summary}
    <div class="summary" id="summary">
      <h2 style="font-size:1.6rem">{t("summaryTitle")}</h2>
      <p class="muted" style="margin-top:8px">{t("summaryHelp")}</p>
      <pre>{summary}</pre>
      <div class="actions">
        {#if waNumber()}
          <a
            class="btn btn-primary"
            href={waLink(summary)}
            target="_blank"
            rel="noopener"
          >
            <Icon name="chat" />{t("sendWhatsapp")}
          </a>
        {/if}
        <button class="btn btn-ghost" onclick={copy} aria-live="polite">
          {copied ? t("copied") : t("copy")}
        </button>
        <button class="btn btn-ghost" onclick={() => (summary = "")}>
          {t("edit")}
        </button>
      </div>
      {#if !waNumber()}<p class="notice" style="margin-top:20px">
          {t("noWhatsapp")}
        </p>{/if}
    </div>
  {:else}
    <form class="form" onsubmit={build} novalidate>
      <label class="field">
        <span>{t("name")}<i title={t("required")}>*</i></span>
        <input bind:value={name} autocomplete="name" required />
      </label>
      <label class="field">
        <span>{t("service")}<i title={t("required")}>*</i></span>
        <select bind:value={serviceId} required>
          <option value="" disabled>{t("chooseService")}</option>
          {#each app.content.services as s (s.id)}<option value={s.id}>
              {f(s, "name")}
            </option>{/each}
        </select>
      </label>
      <label class="field">
        <span>{t("university")}</span>
        <input bind:value={university} />
      </label>
      <label class="field">
        <span>{t("year")}</span>
        <input bind:value={year} />
      </label>
      <label class="field full">
        <span>{t("brief")}<i title={t("required")}>*</i></span>
        <textarea bind:value={brief} required></textarea>
        <small>{t("briefHint")}</small>
      </label>
      <label class="field">
        <span>{t("deadline")}</span>
        <input type="date" bind:value={deadline} />
      </label>
      <label class="field">
        <span>{t("budget")}</span>
        <input type="number" min="0" inputmode="numeric" bind:value={budget} />
      </label>
      <label class="field full">
        <span>{t("via")}</span>
        <input bind:value={via} />
      </label>
      <p class="notice full">{t("filesNote")}</p>
      {#if error}<p class="error full" role="alert">{error}</p>{/if}
      <div class="full">
        <button class="btn btn-primary" type="submit">
          {t("makeSummary")}
        </button>
      </div>
    </form>
  {/if}
</section>
