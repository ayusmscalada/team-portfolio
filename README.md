# Team portfolio

A one-page portfolio for a startup team or studio, with every piece of content (team name included) managed from a hidden admin page. The site and its backend deploy together on Vercel: the backend runs as serverless functions under `/api` and keeps everything in Vercel Blob. Built with React, Vite and CSS Modules.

## How it fits together

```
browser (site + admin)  ──►  /api  (server/app.js, Vercel function)  ──►  Vercel Blob (content.json + files)
```

- The browser only talks to `/api`. The storage token and admin password exist only on the server.
- The public site loads its content from `GET /api/content` (the `content.json` blob). Open pages re-check every minute and whenever the tab comes back into view, so an admin save shows up on its own, within a few seconds.
- Images (project covers, member photos, the logo) and the team deck are stored as `projects/…` and `docs/…` blobs and served by the backend at `/api/files/…`, so they work with public and private Blob stores.
- The admin signs in with one password (`ADMIN_PASSWORD`) through `/api/auth/login` and gets a signed session token; every write (`/api/admin/…`) checks it. Changing the password signs every session out.
- Uploads go through the backend (max 4 MB each, a Vercel limit).

## Run locally

```sh
npm install
npm run dev       # site + /api on http://127.0.0.1:5173
npm run build
npm run preview   # built site + /api on http://127.0.0.1:4173
```

The dev server mounts the same backend handler, so there is one server and one port. It needs `BLOB_READ_WRITE_TOKEN` and `ADMIN_PASSWORD` in `.env.local` (see [`.env.example`](.env.example)); copy the token from Vercel → Storage → your Blob store → **.env.local** tab. Local development uses the same Blob store as the live site, so saves made locally go live too.

## Make it yours

All content is edited from the hidden admin page: team name, logo and brand colour, hero, about, services, team members, projects, journey (milestones), testimonials and contact. `src/data/content.json` is the starter content and the fallback when the backend is unreachable. `src/data/sections.js` holds the section order and nav labels. In text fields, `*words*` show in the brand gradient and `{years}` inserts the years since `team.founded`.

Sections with nothing to show (no services, no visible members, projects, milestones or testimonials) are left out of the page and the navigation automatically.

**Upgrading from the single-person version:** if the backend still holds content saved by the earlier personal portfolio, the site and the admin convert it to the team layout on the fly and keep your projects and their images. Open the admin, fill in the team details and save to publish the team content.

## Deploy on Vercel

1. Import the repository in Vercel. It detects Vite; keep the defaults (build `npm run build`, output `dist`). The `api/` folder becomes the backend automatically, and [`vercel.json`](vercel.json) routes `/api/*` to it and everything else to the site.
2. **Storage → Create → Blob**, and connect the store to the project. Vercel adds `BLOB_READ_WRITE_TOKEN` for you.
3. **Settings → Environment Variables:** add `ADMIN_PASSWORD`.
4. Deploy (or **Redeploy** after changing variables: they only apply to new deployments). Check `https://<your-site>/api/health`: it should say `"storage": true` and `"adminPassword": true`.

Content changes need no redeploy: save in the admin and the live site picks them up.

**Backend on a separate domain (optional):** if you deploy the backend as its own Vercel project, set `ALLOWED_ORIGINS=https://<your-site>` on the backend and `API_URL=https://<your-backend>` on the site (the site needs a rebuild after changing `API_URL`).

## Admin page

Open `/<admin path>` (it is not linked anywhere, and the bundle stores only a hash of it) and enter the admin password. The page has a form for every section, and a live preview that updates as you type.

- **Saving:** press **Save** (or Ctrl/⌘ + S). The backend stores it; visitors see it within seconds, with no rebuild or redeploy.
- **First save:** if nothing is stored yet, the admin starts from the starter content and the first save publishes it.
- **Images:** uploads are resized and converted to WebP in the browser, then stored through the backend. Images you remove or replace are deleted from storage when you save.
- **Team deck:** upload a PDF, PowerPoint, Keynote or Word file, pick the one visitors see (“Our deck” button), delete old ones (deleted from storage too).
- **Team members, projects, testimonials:** the eye button shows or hides an item on the site without deleting it. Tick “Built by” on a project to show those members’ avatars on it.
- **Brand colour:** Team & brand → Brand colour picks one of six gradient pairs used across the site and the admin.

The site starts the content request from `index.html`, in parallel with the JavaScript download. If the backend is down, it waits at most 2.5 s before rendering the starter content.

The supplied team name, members, clients, links, numbers and testimonials are template content; replace them before publishing (only publish real testimonials you have permission to use). Atlas and Ledgerline previews in `public/images/` are generated interface concepts, not screenshots of live products. Replace them with your actual product captures when available.

Projects with an `image` display it in the card and case study (use WebP, ~1200px wide); others get a generative cover. Members without a photo get their initials on a colour picked from their name.

## Design and interaction

A single page under a floating glass nav bar: a centred Hero (availability badge, headline, buttons, team avatars) with a scrolling client strip; About as a bento grid (story, the team orbiting the logo, numbers) with a values strip; Services as a sticky heading beside numbered rows; Team as portrait cards (skills appear on hover); Work as large alternating case-study rows (each opens a case study sheet); Journey as a sideways-scrolling timeline; Testimonials as one large rotating quote with tabs; and a Contact call to action above a column footer with an oversized team wordmark. Section numbers (01, 02, …) follow the visible sections. Dark and light themes; fonts are Bricolage Grotesque (display), Inter (body) and JetBrains Mono (labels), all self-hosted. Shared tokens and the brand colour pairs are in `src/styles/tokens.css`; the shared `.card`, `.btn`, `.pill` and `.chips` styles are in `src/styles/base.css`.

Ctrl/Cmd+K or `/` opens the command menu (also the mobile menu). Case studies support ←/→ and Escape.

## Performance

- No 3D or canvas libraries: the public page is one small bundle (~91 KB gzip JS) plus CSS.
- Sections fade in with a short CSS transition; the OS "reduce motion" setting turns it off.
