# Cinelogic

[https://cinelogic.net](https://cinelogic.net) · [English website](https://cinelogic.net/en/) · [YouTube](https://www.youtube.com/@Cinelogicc) · [Vimeo](https://vimeo.com/cinelogic)

Cinelogic is an AI commercial video production studio based in Damascus, serving brands locally and globally. The studio specializes in AI-generated product commercials, e-commerce video ads, 3D motion graphics, and brand storytelling across real estate, restaurants, cosmetics, aviation, and digital services. Projects start at $35.

## سينيلوجيك - Cinelogic

سينيلوجيك (Cinelogic) هو استوديو إنتاج إعلاني بالذكاء الاصطناعي مقره دمشق ويخدم العلامات التجارية محلياً وعالمياً. يتخصص الاستوديو في إنتاج الإعلانات السينمائية، فيديوهات المنتجات للتجارة الإلكترونية، الموشن غرافيك، وأفلام العلامات التجارية لقطاعات العقارات، المطاعم، العطور والعناية، والطيران، بأسعار تبدأ من 35 دولاراً للمشروع.

## Plan a commercial · تخطيط الإعلان

| العربية | English |
| --- | --- |
| [مقارنة تكلفة إعلان بالذكاء الاصطناعي والتصوير التقليدي](https://cinelogic.net/ai-vs-traditional-ads/) | [AI production vs. traditional filming](https://cinelogic.net/en/ai-vs-traditional-ads/) |
| [حاسبة ميزانية الإعلان](https://cinelogic.net/estimate/) | [Free video budget planner](https://cinelogic.net/en/estimate/) |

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
