Simple Store — Honey, Oil, Cheese

Quick setup

- Open index.html in a browser.
- Replace the placeholder merchant WhatsApp number in `script.js` (`merchantNumber`) with your real number in international format without `+` or spaces. Example: for +212600000000 use `212600000000`.


How checkout works

When the user checks out the page opens WhatsApp (web or app) with a prefilled order message including items, total, and optional name/address collected via prompts.

Features added

- Categories: filter products by category using the tabs above the product list.
- Top Sales: a small Top Sales bar shows the three best-selling items for quick access.
- Product images: inline SVG images are provided in the `images/` folder.

Notes

- This is a simple client-side demo. For production, validate orders server-side and integrate a proper payment gateway.

