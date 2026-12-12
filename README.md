# ARCHTIC AYHM website

A fast, static portfolio and services site for an architecture-student visualization studio.
English and Arabic (right-to-left), no backend, built with Svelte 5 and Vite.

## Publish on GitHub Pages

1. Create a repository on GitHub and push this folder to the `main` branch.
2. In the repository, open **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
3. Push any change to `main`. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.
   Your site will be at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

The build uses relative paths and hash links (`#portfolio`), so it works under a repository path and on a custom domain without any extra setting.

## Run it on your computer

```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
```

## Edit the content

Everything lives in `src/data/content.json`: contact details, services, prices, categories and projects.
Interface text is in `src/lib/i18n.js`.

**Add your contact details first.** Open `content.json` and fill in `settings`:

- `whatsapp`: digits with country code, for example `963912345678`. This enables the order button, the floating WhatsApp button and the contact card.
- `instagram`: full URL starting with `https://`
- `email`

Empty fields are simply hidden on the site.

### Add a project

1. Put images in `public/images/` (JPG or WebP, about 1400 px wide is enough).
2. Add an entry to `projects` in `content.json`. List its images one per line in `images`, for example `"images/my-project-1.webp\nimages/my-project-2.webp"`. The first image is the cover.

### Use the visual editor (optional)

Open `https://YOUR-SITE/#admin`. Edit services, prices, projects and settings in the browser, click **Export content.json**, replace `src/data/content.json` with the downloaded file, then commit and push.
Edits in the editor are stored only in your own browser until you export them. The editor is not password protected, because a static site cannot protect anything. Nobody else can change what visitors see.

## Structure

```text
public/            logo, favicon and project images
src/data/          content.json  (all editable content)
src/lib/           i18n.js (interface text), store.svelte.js (state and helpers)
src/pages/         one file per page
src/components/    header, footer, cards, lightbox
src/app.css        design tokens and styles
```
