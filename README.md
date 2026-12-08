# André Builders — website

Static site: design from the Claude Design canvas "Andre Builders — Website & Brand Guidelines", content from `BRAND INTRODUCTION.docx`.
No build step: open `index.html`, or serve the folder (`python -m http.server`) and deploy it to any static host.
Links use clean URLs (`/about`, `/project?p=leena`, no `.html`). GitHub Pages, Netlify and Cloudflare Pages serve these as is; Vercel uses `vercel.json` (`cleanUrls`).

```
index.html      Home: skyline of the 6 completed (photo cut-outs, assets/img/sky/) + 2 under-construction projects, two verticals, completed work, Leena build story, upcoming, who-are-you, custom-bungalow steps
about.html      Who we are, founder Andre Gomes, project journey, six values, vision / mission / promise
projects.html   Portfolio / under construction / upcoming (#done #live #soon)
project.html    One template for every project: project.html?p=leena | peter-paul | damien-residency | damien-apartments | pearl | shursti | fortune | camurlim | landmark | savios
services.html   Real estate development · Custom bungalows · Building from abroad (#development #custom-homes #nri) + FAQ
blog.html       Builder's notes
contact.html    Enquiry form (contact.html?as=nri|investor|buyer|plot|retire&project=<id>), office, map
assets/js/data.js   ALL content: contact details and the 10 projects — edit here
assets/js/site.js   Components and page behaviour
assets/css/site.css Brand styles
assets/img/<id>/    Photos per project (see Photos below)
```

## Photos
Every image from the zips in `projects/` is on the site: `assets/img/<project-id>/all/` (1400px) and `all/t/` (thumbnails),
listed in `assets/js/photos.js` and shown in each project page's "Every photo" archive with a full-screen viewer.
Hand-picked hero, gallery and build-stage photos sit beside them in `assets/img/<project-id>/` and are wired up in `data.js`.
AI-generated images (`file_0000…png`) are tagged "Impression". Landmark Apartments has no photos yet.
To regenerate after adding photos, re-run the export script on the zips.

## Still to fill in
- RERA numbers, office hours
- Progress bars for Fortune and Camurlim are indicative (`pct` in data.js)
- Forms show a confirmation but don't send yet: hook a backend (e.g. Formspree) at `TODO: send payload` in site.js
