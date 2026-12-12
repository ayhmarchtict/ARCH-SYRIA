<script>
  import {
    app,
    t,
    f,
    imgUrl,
    imgVariant,
    useOriginal,
    lines,
    saveDraft,
    resetDraft,
    exportJson,
    exportBackup,
    importJsonFile,
  } from "../lib/store.svelte.js";

  const S = {
    services: [
      ["name_en", "Name (English)"],
      ["name_ar", "الاسم (عربي)"],
      ["desc_en", "Short description (English)", "t"],
      ["desc_ar", "وصف مختصر (عربي)", "t"],
      ["inc_en", "What is included, one per line (English)", "t"],
      ["inc_ar", "ماذا تشمل، سطر لكل بند", "t"],
      ["price", "Starting price in USD (empty = quote on request)", "n"],
      ["unit_en", "Price unit (English), e.g. per view"],
      ["unit_ar", "وحدة السعر (عربي)"],
      ["days", "Typical duration, e.g. 3–5 days"],
      ["extras_en", "Add-ons, one per line (English)", "t"],
      ["extras_ar", "خيارات إضافية، سطر لكل بند", "t"],
      [
        "faq_en",
        'Good to know: "Question | Answer", one per line (English)',
        "t",
      ],
      ["faq_ar", 'معلومات مفيدة: "سؤال | جواب"، سطر لكل بند', "t"],
    ],
    projects: [
      ["title_en", "Title (English)"],
      ["title_ar", "العنوان (عربي)"],
      ["desc_en", "Description (English)", "t"],
      ["desc_ar", "الوصف (عربي)", "t"],
      ["cat", "Category", "s"],
      ["software", "Software used"],
      ["images", "Images, one path per line, e.g. images/my-project.webp", "t"],
    ],
    settings: [
      ["whatsapp", "WhatsApp number, digits with country code"],
      ["instagram", "Instagram URL (https://…)"],
      ["email", "Email"],
      ["fx", "SYP per 1 USD", "n"],
      ["showSyp", "Show the SYP equivalent next to prices", "c"],
      ["hero_en", "Home page intro text (English)", "t"],
      ["hero_ar", "نص مقدمة الصفحة الرئيسية", "t"],
      ["about_en", "About text (English)", "t"],
      ["about_ar", "نص من نحن", "t"],
    ],
  };

  let tab = $state("services");
  let sel = $state(null);
  let msg = $state("");
  const list = $derived(tab === "settings" ? [] : app.content[tab]);
  const cur = $derived(
    tab === "settings" ? app.content.settings : list.find((i) => i.id === sel),
  );

  $effect(() => {
    JSON.stringify(app.content);
    saveDraft();
  });

  function add() {
    const id = (tab === "services" ? "s" : "p") + Date.now().toString(36);
    const blank = Object.fromEntries(
      S[tab].map(([k, , ty]) => [
        k,
        ty === "c" ? false : ty === "n" ? null : "",
      ]),
    );
    if (tab === "projects") {
      blank.cat = app.content.categories[0]?.id || "";
      blank.service = "render";
    }
    app.content[tab].push({ id, ...blank });
    sel = id;
  }
  function del() {
    if (!confirm(t("confirmDelete"))) return;
    app.content[tab] = app.content[tab].filter((i) => i.id !== sel);
    sel = null;
  }
  async function onImport(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    try {
      await importJsonFile(file);
      msg = t("imported");
      sel = null;
    } catch {
      msg = t("importFailed");
    }
    e.currentTarget.value = "";
  }
  function onReset() {
    if (confirm(t("confirmReset"))) {
      resetDraft();
      sel = null;
      msg = "";
    }
  }
  const label = (i) => f(i, tab === "services" ? "name" : "title") || i.id;
</script>

<section class="wrap page-head">
  <h1>{t("admin")}</h1>
  <p class="lead">{t("adminSub")}</p>
  <div class="admin-bar">
    <button class="btn btn-primary btn-sm" onclick={exportJson}>
      {t("export")}
    </button>
    <button class="btn btn-ghost btn-sm" onclick={exportBackup}>
      {t("backup")}
    </button>
    <label class="btn btn-ghost btn-sm">
      {t("import")}<input
        type="file"
        accept="application/json,.json"
        onchange={onImport}
        class="sr-only"
      />
    </label>
    <button class="btn btn-ghost btn-sm" onclick={onReset}>{t("reset")}</button>
    <span class="muted" role="status">{msg || t("saved")}</span>
  </div>
</section>

<section class="section wrap" style="padding-top:0">
  <div class="tabs">
    {#each ["services", "projects", "settings"] as k}
      <button
        class="chip"
        aria-pressed={tab === k}
        onclick={() => {
          tab = k;
          sel = null;
        }}
      >
        {t(k)}
      </button>
    {/each}
  </div>

  <div class="admin-grid">
    {#if tab !== "settings"}
      <div class="admin-list">
        <button class="btn btn-primary btn-sm btn-add-new" onclick={add}>{t("add")}</button>
        {#each list as i (i.id)}
          <button aria-current={sel === i.id} onclick={() => (sel = i.id)}>
            {label(i)}
          </button>
        {/each}
      </div>
    {/if}

    {#if cur}
      <div class="admin-form">
        {#each S[tab] as [key, lab, ty]}
          {#if ty === "c"}
            <label class="check">
              <input type="checkbox" bind:checked={cur[key]} />{lab}
            </label>
          {:else}
            <label class="field">
              <span>{lab}</span>
              {#if ty === "t"}<textarea
                  rows={key === "images" ? 4 : 3}
                  bind:value={cur[key]}></textarea>
              {:else if ty === "n"}<input
                  type="number"
                  min="0"
                  bind:value={cur[key]}
                  oninput={(e) => {
                    if (e.currentTarget.value === "") cur[key] = null;
                  }}
                />
              {:else if ty === "s"}
                <select bind:value={cur[key]}>
                  {#each app.content.categories as c}<option value={c.id}>
                      {c.en}
                    </option>{/each}
                </select>
              {:else}<input bind:value={cur[key]} />{/if}
            </label>
          {/if}
        {/each}
        {#if tab === "projects"}
          <div class="previews">
            {#each lines(cur.images) as p}<img src={imgVariant(p, "sm")} data-src={imgUrl(p)} onerror={useOriginal} loading="lazy" alt="" />{/each}
          </div>
        {/if}
        {#if tab !== "settings"}<div>
            <button class="btn btn-ghost btn-sm" onclick={del}>
              {t("del")}
            </button>
          </div>{/if}
      </div>
    {/if}
  </div>
</section>
