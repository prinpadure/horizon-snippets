# Product badges: New, Pre-order, Coming soon

Horizon only shows "Sold out" and "Sale" on product cards. This snippet adds **Pre-order**, **Coming soon** and **New** badges without an app.

- Tested on: Horizon 4.3.0
- Video: _link coming soon_

## Install (about 3 minutes)

1. In the theme editor choose **Edit code** and create `snippets/custom-product-badge.liquid`. Paste the contents of [custom-product-badge.liquid](custom-product-badge.liquid).
2. Open `blocks/_product-card-gallery.liquid`. Replace the whole `{%- if product.available == false or product.compare_at_price > product.price -%} ... {%- endif -%}` badge block with:

   ```liquid
   {% render 'custom-product-badge', product: product %}
   ```
3. Edit the values at the top of the snippet (tags, number of days for "New", and label text).
4. Tag products with `pre-order` or `coming-soon` to see the badges.

> [!NOTE]
> Step 2 edits a theme file. Shopify theme updates can overwrite it. Keep this snippet file, and repeat step 2 after an update.

## How it works

- Priority: Sold out, then Pre-order, then Coming soon, then Sale, then New.
- "New" compares `product.published_at` with the current time. It shows for the number of days you set.
- It reuses Horizon's badge classes (`product-badges`, `color-custom-badge-*`) and settings, so the badge matches your theme's position, radius and font.
- Pre-order, coming soon and new badges use the "Sale badge" colors. Change them in the theme editor under Theme settings > Badges.

## Want it installed for you?

I install and customize Horizon snippets for Shopify stores. [Book a 30-minute call](https://calendly.com/rares-holota/30min).
