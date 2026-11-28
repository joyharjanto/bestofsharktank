# Search discovery

The production homepage is https://thebestofsharktank.com/.

The initial HTML contains all 18 product cards, so content and affiliate links are available before JavaScript executes. The interactive app replaces those cards and enables filters, search, animations, and analytics.

After editing product data or card markup in dist/app.js, run:

    node scripts/build-seo.cjs

Commit both app.js and the generated index.html. Existing Cloudflare builds deploy dist/ from main.

The homepage includes a descriptive title, description, canonical URL, Open Graph tags, and WebSite structured data. robots.txt permits crawling and points to sitemap.xml. The sitemap contains the canonical homepage and /guide/; section anchors and filter states are not separate pages.

## Google Search Console

1. Add https://thebestofsharktank.com/ as a URL-prefix property.
2. Verify ownership using Google's HTML meta tag in index.html (or a supported DNS method).
3. Submit https://thebestofsharktank.com/sitemap.xml under Sitemaps.
4. Inspect https://thebestofsharktank.com/, test the live URL, and request indexing.
5. Use the Page indexing and Performance reports to check Google's actual indexing and query data.

Indexing and search placement are determined by Google. Neither this setup nor a submission guarantees inclusion, timing, or rankings.

## Outstanding domain routing

At the November 21, 2026 audit, the root domain served this site, while www.thebestofsharktank.com served Squarespace content. Configure a Cloudflare redirect from the www hostname to the equivalent https://thebestofsharktank.com URL (301 or 308, preserving path and query), with working proxied DNS and TLS for www. This cannot be fixed by changing static files deployed only to the root hostname.

## AI search discovery

The homepage has an ItemList describing the same 18 products visible to visitors. Each product has a stable #product-ID anchor in both initial HTML and the interactive rendering. /guide/ is a linked, static reference page with the existing catalog descriptions and Shark associations, author information, and answers about affiliate links, later brand products, on-air offers, and independence. Its CollectionPage schema describes the visible guide and catalog.

robots.txt already permits all crawlers, including search crawlers such as OAI-SearchBot and Claude-SearchBot. Fetching with a crawler user-agent checks the public HTTP response but does not prove how a real crawler IP is handled by Cloudflare. If Search Console or crawler logs report access failures, inspect Cloudflare bot/WAF settings.

No special AI file, fabricated ratings, prices, reviews, or claims of official affiliation were added. Google says ordinary search eligibility and helpful content remain the foundation for AI features; llms.txt is not required. Visibility or citations in third-party AI systems are never guaranteed. Submit the updated sitemap in Google Search Console and Bing Webmaster Tools once ownership is verified.

## Link sharing previews

The homepage and guide include Open Graph image tags and X/Twitter large-image card tags in the initial HTML. The shared asset is dist/assets/social-preview-20261127.png, a 1200×630 PNG. Run scripts/build-social-preview.py with Pillow and macOS Impact/Arial fonts to regenerate it. scripts/build-seo.cjs maintains the tags on both pages. Use a new asset filename when changing the image; social platforms can cache existing page previews independently of the website.
