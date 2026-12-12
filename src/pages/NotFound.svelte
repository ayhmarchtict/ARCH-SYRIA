<script>
  import { t } from "../lib/store.svelte.js";
</script>

<section class="wrap page-head">
  <h1>{t("notFound")}</h1>
  <p class="lead">{t("notFoundSub")}</p>
  <p style="margin-top:28px">
    <a class="btn btn-primary" href="#home">{t("goHome")}</a>
  </p>
</section>
