# Search discovery

The production homepage is https://thebestofsharktank.com/.

The initial HTML contains all 18 product cards, so content and affiliate links are available before JavaScript executes. The interactive app replaces those cards and enables filters, search, animations, and analytics.

After editing product data or card markup in dist/app.js, run:

    node scripts/build-seo.cjs

Commit both app.js and the generated index.html. Existing Cloudflare builds deploy dist/ from main.

The homepage includes a descriptive title, description, canonical URL, Open Graph tags, and WebSite structured data. robots.txt permits crawling and points to sitemap.xml. The sitemap contains only the canonical homepage; section anchors and filter states are not separate pages.

## Google Search Console

1. Add https://thebestofsharktank.com/ as a URL-prefix property.
2. Verify ownership using Google's HTML meta tag in index.html (or a supported DNS method).
3. Submit https://thebestofsharktank.com/sitemap.xml under Sitemaps.
4. Inspect https://thebestofsharktank.com/, test the live URL, and request indexing.
5. Use the Page indexing and Performance reports to check Google's actual indexing and query data.

Indexing and search placement are determined by Google. Neither this setup nor a submission guarantees inclusion, timing, or rankings.

## Outstanding domain routing

At the November 21, 2026 audit, the root domain served this site, while www.thebestofsharktank.com served Squarespace content. Configure a Cloudflare redirect from the www hostname to the equivalent https://thebestofsharktank.com URL (301 or 308, preserving path and query), with working proxied DNS and TLS for www. This cannot be fixed by changing static files deployed only to the root hostname.
