# SEO Action Plan & Next Steps — Wipro Linecraft AI

## Phase 1: Completed Baseline Fixes (Implemented)
- [x] Create root `robots.txt` referencing `https://linecraft.ai/sitemap.xml`.
- [x] Standardize `sitemap.xml` with canonical domain `https://linecraft.ai`, remove duplicate homepage entry, and include missing pages (`rishi.html`, `terms-and-conditions.html`).
- [x] Implement `<link rel="canonical">` across all 21 HTML pages.
- [x] Populate customized, high-converting meta descriptions on all 21 pages.
- [x] Add Open Graph and Twitter Card social preview metadata across all pages.
- [x] Add structured JSON-LD schema across all pages (`Organization`, `WebSite`, `SoftwareApplication`, `TechArticle`, `BlogPosting`, `BreadcrumbList`).
- [x] Fix missing `alt` attributes on all 25 images across blog posts and product pages.
- [x] Enforce consistent organization branding as `Wipro Linecraft AI`.

---

## Phase 2: Ongoing Maintenance & Monitoring (Recommended)
1. **Google Search Console (GSC)**:
   - Verify domain property for `https://linecraft.ai`.
   - Submit `https://linecraft.ai/sitemap.xml` for full re-crawl.
   - Monitor Core Web Vitals (LCP, INP, CLS) and indexing status.
2. **Rich Results Testing**:
   - Confirm rich snippets display using [Google Rich Results Test](https://search.google.com/test/rich-results) on `index.html`, `ikshana.html`, `rishi.html`, and blog articles.
3. **Internal Linking & Topical Authority**:
   - Cross-link related case studies within blog articles to enhance link equity flow and user engagement.
4. **Pre-commit Automation**:
   - Keep `.agent/skills/seo/scripts/validate_schema.py` in the CI/CD pipeline to prevent future schema regressions when new articles or pages are added.
