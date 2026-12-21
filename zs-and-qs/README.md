# Zs and Qs brand kit

## Brand positioning and copy

Zs and Qs is a sleep-support drink mix designed to cue the body to wind down before sleep, whenever that happens. Our initial audience is night-shift nurses, who may be preparing for sleep in the morning or during the day.

- Use "sleep ritual", "wind-down routine", "before sleep" and "whenever your shift ends".
- Avoid time-of-day assumptions in customer-facing copy, such as "nightly ritual", "every night", or "before bed tonight".
- Prelaunch line: "A new sleep ritual is coming soon."
- Core message: "Give your body a cue that it’s time to wind down, whenever your day ends."

## What's here

- `site/` is a working home page in plain HTML and CSS. Nothing to install or build.
- `brand/` is for everyone else: logos, zebra, sun and pattern as SVG and PNG, plus a color and font sheet.

## Put the site in your GitHub repo

1. Copy everything **inside** `site/` to the top level of your repo, so `index.html` sits at the root.
2. Commit and push.
3. To share a preview, open the repo on GitHub, then Settings > Pages, and deploy from your main branch, root folder. On a free GitHub plan the repo must be public.

GitHub Pages isn't meant for online shops. Before you start selling, connect the repo to a regular host such as Netlify or Cloudflare Pages.

To preview it first, open `site/index.html` in a browser.

## Before you launch

- Replace `[YOUR PRICE]` in `index.html`.
- Connect the "Add to cart" button to a checkout. Right now it does nothing.
- Confirm the ingredient list. "Glycine" is a guess.
- Get a label and claims review.

## Making new pages

Link `css/brand.css` first. It has every color, font, spacing step and component.

```html
<link rel="stylesheet" href="css/brand.css">

<a class="zq-button" href="/shop">Shop the mix</a>
<span class="zq-tag">Sugar-free</span>
<div class="zq-card zq-card--night">
  <h3>Your day's done.</h3>
  <p>Catch up with the group chat later.</p>
</div>
```

Use the names, not the codes, in your own CSS: `color: var(--espresso)`, `background: var(--twilight)`.

## Which logo file

- On ivory, sand or white: `logo-on-light`, `wordmark-espresso`, `zebra-on-light`
- On purple or brown: `logo-on-dark`, `wordmark-ivory`, `zebra-on-color`
- Favicon or profile picture: `badge-espresso`, `badge-terracotta`

SVG stays sharp at any size, so send those to printers and developers. PNG is for places that won't take SVG. The pattern has a clear background, so set the color behind it.

## Fonts

Corben and Figtree are free to use, including commercially, under the SIL Open Font License. The license files are in `site/fonts/`. To use them in design apps, download both from Google Fonts.
