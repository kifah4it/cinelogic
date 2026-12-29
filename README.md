# Cinelogic | سينيلوجيك

[الموقع العربي](https://cinelogic.net/) · [English website](https://cinelogic.net/en/) · [YouTube](https://www.youtube.com/@Cinelogicc)

سينيلوجيك استوديو في دمشق لإنتاج الإعلانات وأفلام المنتجات بالذكاء الاصطناعي. يضم هذا المستودع مصدر الموقع باللغتين العربية والإنجليزية. لكل فيلم صفحة مشاهدة مستقلة يمكن مشاركتها مع فريق الحملة.

Cinelogic is an AI video production studio based in Damascus. This repository builds the Arabic and English portfolio, from project records to individual film pages and the video sitemap.

## Explore the work

| Project | What to look for | العربية | English |
| --- | --- | --- | --- |
| Fly Cham | How a boarding pass launch film and an animated explainer serve different parts of a campaign | [حملة بطاقات الصعود](https://cinelogic.net/case-studies/fly-cham/) | [Campaign breakdown](https://cinelogic.net/en/case-studies/fly-cham/) |
| Company I | How camera movement and framing change across four skincare and fragrance films | [أفلام المنتجات](https://cinelogic.net/case-studies/company-i/) | [Product film breakdown](https://cinelogic.net/en/case-studies/company-i/) |

## Build and verify

Run these commands from the repository root with Node.js installed. The build regenerates pages and sitemaps in place. Start from a clean working tree.

```sh
node scripts/build-site.cjs
node scripts/verify-site.cjs
node scripts/verify-watch.cjs
node scripts/test-growth.mjs
node scripts/audit-seo.cjs
```

- Edit the home template in `templates/home.html` and the project and service records in `assets/projects.json` and `assets/services.json`.
- Keep published slugs stable when renaming a film. Check both language versions, the player and the title in `video-sitemap.xml`.
- The site generator produces the Arabic routes at the root and English routes under `/en/`. Review the Cloudflare preview before merging changes to the published site.
