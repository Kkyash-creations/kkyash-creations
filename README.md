# KKYASH creations — CRAFTING JOYS

A dependency-free static website built with HTML, CSS and vanilla JavaScript.

Open `index.html` directly in a modern browser. No installation, backend or build is required. Upload `index.html`, `styles.css`, `script.js` and the `assets/` folder together to any static host.

## Contact configuration

Edit `REPLACE_WITH_WHATSAPP_NUMBER` and `REPLACE_WITH_INSTAGRAM_HANDLE` at the top of `script.js`. WhatsApp uses international digits: the supplied number is assumed to be Indian and configured as `917095697211`. Update the visible footer contact text and HTML fallback links too if changing contacts.

WhatsApp messages include the selected product and inquiry details. Instagram uses an explicit copy-message dialog followed by the profile link; it does not promise unsupported prefilled DMs. Clipboard access may be unavailable on local files; manual selection/copy remains available.

No prices, discounts, delivery promises or testimonials have been invented. Six catalog products use supplied branded images in `assets/products/`, mapped by product name in `script.js`. The hero retains CSS illustrations. Supplied images are shown in full without cropping, with lazy loading and descriptive alt text. Georgia and Segoe UI/system fonts keep the page independent of external font services.

## Verification

The catalog has two categories: **Personalised Keepsakes** (six existing products) and **Stickers** (customised book, laptop, and car/bike stickers). Sticker prices, sizes and material specifications have not been supplied; customers can inquire in chat. Sticker images are temporary AI-generated illustrative mockups, labelled on the cards, rather than final product photographs. All nine products are available in the order builder.

Run `node --check script.js`, `node verify.cjs` and `git diff --check`.

`verify.cjs` uses a minimal DOM double to check catalog filtering, search, message generation, inquiry encoding, quantity guards and anchors. It does not replace real-browser visual or accessibility testing. There is no package.json, build system, lint tool or typecheck configuration.

Before launch, review on mobile and desktop, confirm the WhatsApp number, and send a test inquiry on both platforms. No site has been deployed by this repository change.
