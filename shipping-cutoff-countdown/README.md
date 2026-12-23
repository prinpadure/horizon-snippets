# Shipping cutoff countdown

A live countdown on your product pages: **"Order within 2d 04h 12m 09s for on-time delivery."** You can keep it hidden until the days before your deadline, and it switches to your own message (or disappears) once the cutoff passes. No app, no monthly fee.

- Tested on: Horizon 4.3.0
- Should also work in Dawn and other Online Store 2.0 themes (option A)
- Video: [Add a Shipping Countdown to Shopify (Free, No App)](https://youtu.be/sVxZ5mxNKlE)

## Option A: paste into a Custom Liquid block (any theme, about 2 minutes)

1. In the theme editor open a product page, choose **Add block → Custom Liquid**, and drag it above the buy buttons.
2. Paste the whole of [shipping-countdown-custom-liquid.liquid](shipping-countdown-custom-liquid.liquid).
3. Edit the five lines at the top: cutoff date, cutoff time, how many days before to start showing it, your message, and the message after the cutoff.
4. Save.

Use `[countdown]` in the message where the timer should appear. Write the date as `YYYY-MM-DD`. The example date is only a placeholder, so set your own. The bar shows right away by default; set `show_days_before` to `14` to show it only in the last two weeks.

## Option B: Horizon theme block with editor settings (about 1 minute)

This gives you a **Shipping countdown** block with settings for date, time, message, icon, colors and padding. It's one file.

1. In the theme editor choose **⋯ → Edit code**.
2. Create a new file in the **blocks** folder named `shipping-countdown.liquid`, and paste the whole of [shipping-countdown-block.liquid](shipping-countdown-block.liquid). Click **Save**.
3. Back in the theme editor, open a product page and choose **Add block → Shipping countdown**.

> [!NOTE]
> This only adds a new file and doesn't change Horizon's own files, so theme updates leave it alone.

<details>
<summary>Advanced: translatable version for developers</summary>

If your store is in several languages, use the split version instead. Its labels come from the theme's locale files.

1. Create `blocks/shipping-countdown.liquid` from [shipping-countdown.liquid](shipping-countdown.liquid).
2. Create `assets/shipping-countdown.js` from [shipping-countdown.js](shipping-countdown.js).
3. Add the keys in [locale-keys.json](locale-keys.json) to the matching groups in `locales/en.default.json` and `locales/en.default.schema.json`.

</details>

## How it works

- The cutoff is in **your store's time zone** (Settings → General). Shoppers see the time left from wherever they are.
- Liquid renders it on the page; a few lines of JavaScript keep it ticking. Pages Shopify has cached still show the right time.
- Screen readers hear "2 days 04 hours 12 minutes", not "2d 04h 12m".
- The time zone offset is taken when the page renders, so a cutoff on the far side of a daylight-saving change can be off by an hour. If your cutoff is after the next clock change, check the time again once the clocks have changed.

## Want it installed for you?

I install and customize Shopify snippets like this one, including daily dispatch cutoffs and holiday rules. [Book a 30-minute call](https://calendly.com/rares-holota/30min).
