# Free shipping bar

A progress bar that shows shoppers how close they are to free shipping: **"You are €20 away from free shipping 🚚"**. It fills up as the cart grows and switches to a success message. It shows under the header, on the cart page and in the cart drawer. No app, no monthly fee.

- Tested on: Horizon 4.3.0 and Dawn 16.2.0
- In other Online Store 2.0 themes it should work under the header and on the cart page, but may not appear in the cart drawer
- Video: _coming soon_

## Install (about 2 minutes)

1. In the theme editor, find **Header** in the sidebar and choose **Add section → Custom Liquid**. It has to be in the header area, because that is on every page.
2. Paste the whole of [free-shipping-bar.liquid](free-shipping-bar.liquid).
3. Drag the section below your header if it isn't there already.
4. Edit the lines at the top (see below) and save.
5. In **Settings → Shipping and delivery**, make sure you have a free shipping rate with the same minimum amount. The bar only shows the message; it doesn't create the rate.

> [!NOTE]
> This doesn't change any theme files.

## Settings

| Line | What it does |
|---|---|
| `free_shipping_from` | Order amount that gets free shipping, in your store's main currency |
| `empty_message` | Shown when the cart is empty |
| `progress_message` | Shown while the shopper is below the amount |
| `success_message` | Shown once they reach it |
| `bar_color` | Color of the bar |
| `show_on_every_page` | `true` shows it under the header on every page. `false` shows it only on the cart page and in the cart drawer |
| `other_currencies` | Amounts for other currencies you sell in, like `'USD:60, GBP:45'` |

Type `[amount]` in the messages where the money should appear.

## How it works

- Liquid works out the total and the message. After a cart change, a few lines of JavaScript ask Shopify for the updated bar.
- It counts the cart total after discounts, without items that don't ship, such as gift cards.
- If a shopper uses a currency you haven't given an amount for, the bar is hidden, so it never shows a wrong amount.
- If you use discount codes, place a test order to check that your shipping rate and the bar agree.

## Want it installed for you?

I install and customize Shopify snippets like this one. [Book a 30-minute call](https://calendly.com/rares-holota/30min).
