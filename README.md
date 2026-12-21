# Zs and Qs

A minimal prelaunch storefront with email capture, an expandable journal, and a clean path to a headless Shopify storefront.

## Local development
Install dependencies with `npm install`. Create a Cloudflare D1 database using `npx wrangler d1 create zs-and-qs`, put the returned database ID into wrangler.jsonc, apply the migration locally using `npx wrangler d1 migrations apply zs-and-qs --local`, then run `npm run dev`.

## Hosting
Apply the production migration with `npm run db:migrate` and deploy with `npm run deploy`. Add zsandqs.com as a custom domain in the Cloudflare Worker dashboard. Cloudflare requires control of the domain's DNS for a Worker custom domain.

## Email list
Subscribers are stored in the D1 database and deduplicated by email address. View or export them using the Cloudflare D1 dashboard. Connect an email provider before sending marketing messages so unsubscribe requests are supported.

## Journal
Add public/blog/<slug>/index.html for each article and include its canonical URL in public/sitemap.xml and a link on the journal index. Articles are served as crawlable HTML.
