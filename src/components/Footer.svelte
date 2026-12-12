<script>
  import { app, t, waLink, safeUrl } from "../lib/store.svelte.js";
  const st = $derived(app.content.settings);
  const logo = `url(${new URL(import.meta.env.BASE_URL + "logo.png", document.baseURI).href})`;
</script>

<footer class="footer" style:--logo={logo}>
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="#home">
          <span class="brand-mark"></span><span>{t("brand")}</span>
        </a>
        <p>{t("footerLine")}</p>
      </div>
      <div>
        <h4>{t("footerExplore")}</h4>
        <ul>
          <li><a href="#services">{t("services")}</a></li>
          <li><a href="#portfolio">{t("portfolio")}</a></li>
          <li><a href="#about">{t("about")}</a></li>
          <li><a href="#request">{t("request")}</a></li>
        </ul>
      </div>
      <div>
        <h4>{t("footerTalk")}</h4>
        <ul>
          <li><a href="#contact">{t("contact")}</a></li>
          {#if waLink()}<li>
              <a href={waLink()} target="_blank" rel="noopener">
                {t("whatsapp")}
              </a>
            </li>{/if}
          {#if safeUrl(st.instagram)}<li>
              <a href={st.instagram} target="_blank" rel="noopener">
                {t("instagram")}
              </a>
            </li>{/if}
          {#if st.email}<li><a href="mailto:{st.email}">{st.email}</a></li>{/if}
        </ul>
      </div>
    </div>
    <p class="copyright">
      © {new Date().getFullYear()}
      {t("brand")}. {t("rights")}
    </p>
  </div>
</footer>
