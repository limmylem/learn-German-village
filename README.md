# Wortwelt website

The game as a website. Players can try the first village for free, then pay **$10 once** for the rest.

**What it costs you:** only the domain, about $10 a year. Everything else is free:

- **Cloudflare Pages** hosts the site and runs the licence check on its free plan.
- **Lemon Squeezy** has no monthly fee. It keeps about 5% + 50¢ of each sale and handles card payments, VAT and sales tax worldwide. You receive about $9 per sale.

```
game/                   the game itself (the version that runs as a Claude artifact)
public/                 the website
  index.html            landing page
  play/                 the game (index.html, data files, config.js, platform.js)
  privacy.html, terms.html, credits.html, imprint.html
functions/api/license.js  checks licence keys with Lemon Squeezy
wrangler.toml           Cloudflare settings (your store and product IDs go here)
update-game.sh          copies the game from game/ into public/play, adapted for the website
test/                   tests
```

## 1. Lemon Squeezy (selling)

1. Sign up at lemonsqueezy.com and create a store. To get paid, finish the identity check and add your payout details.
2. Create a product named **Wortwelt**:
   - set the price to **$10** as a **single payment**;
   - turn on **Generate license keys**;
   - set the activation limit to **3** (devices per buyer);
   - set keys to **never expire**.
3. Note three things:
   - **Store ID:** Settings → Stores. It is the number next to your store.
   - **Product ID:** the number in the product page's address, or use "Copy ID".
   - **Checkout link:** the product's **Share** button.
4. Optional: in the product's confirmation email, add a line such as "Enter your licence key in the game when you leave the first village".

> I couldn't open Lemon Squeezy's documentation from here, so this setup follows their official JavaScript library (v4). If any screen looks different, the parts that matter are the store ID, the product ID, the checkout link and licence keys being turned on.

## 2. Put your details in

- **`public/play/config.js`:** your checkout link. You can also change how many villages are free (`free: 1` means only Lindenau, the first 100 words).
- **`wrangler.toml`:** your `LS_STORE_ID` and `LS_PRODUCT_ID`.
- **`privacy.html`, `terms.html`, `imprint.html`, `credits.html`:** replace every `[YOUR NAME]`, `[YOUR EMAIL]`, `[YOUR ADDRESS]`, `[DATE]` and `[YEAR]`. In `terms.html`, check that the refund period (`[14]` days) and device limit (`[3]`) match what you chose.

## 3. Put it online (Cloudflare, free)

You need Node.js (nodejs.org, the LTS version) on your computer. In this folder, run:

```bash
npm install
```

```bash
npx wrangler login
```

```bash
npx wrangler pages project create wortwelt --production-branch main
```

```bash
npm run deploy
```

Wrangler prints the site's address, which looks like `https://wortwelt.pages.dev`. Run `npm run deploy` again whenever you change something.

## 4. Your domain

The cheapest place is Cloudflare itself (Dashboard → Domain Registration). It sells at cost, about $10 a year for a `.com`. Then go to Workers & Pages → wortwelt → **Custom domains** → add your domain. Cloudflare sets everything up, including HTTPS.

## 5. Test a purchase before going live

1. In Lemon Squeezy, switch on **Test mode**.
2. In `wrangler.toml`, remove the `#` in front of `ALLOW_TEST_KEYS = "1"`, then run `npm run deploy`.
3. Buy the game on your site with the test card `4242 4242 4242 4242` (any future date, any CVC). Copy the licence key from the email or order page.
4. Play the free village, walk out of it, and enter the key. The road should open.
5. Put the `#` back in front of `ALLOW_TEST_KEYS`, turn test mode off, and run `npm run deploy`.

## Good to know

- **No accounts.** Progress is saved in the player's browser. The backup file (Pass → Sichern / Laden) moves it to another device. The licence key works on up to 3 devices; to free a device, deactivate it in Lemon Squeezy (Orders → the order → License key).
- **Refunds:** refunding an order in Lemon Squeezy disables the key. The game re-checks the key about once a week and locks the paid villages again.
- **No AI on the website.** AI would be billed per use, so the website version uses the game's built-in checks for conversations and writing (the same ones the artifact uses when AI isn't available). The villager chats use their scripted conversations.
- **The unlock happens in the browser,** so someone who knows web development could get around it. That is normal for small one-time-purchase web games. The key check stops casual key sharing, and the price is low enough that most people simply pay.
- **Speaking** uses the browser's own speech recognition: Chrome, Edge and Safari have it, Firefox doesn't. Voices use the computer's or phone's German voices.
- **Word list licence:** the word ranking comes from FrequencyWords (CC BY-SA 4.0). The credits page gives the attribution and shares the adapted list (`play/words.js`) under the same licence, as that licence requires. This doesn't affect selling the game.
- **Font:** Pixelify Sans is hosted on your own site instead of loaded from Google, so no visitor data goes to Google.

## Updating the game

The game's source is in `game/`. After changing it (or after downloading a newer version of the artifact's files into `game/`), run:

```bash
./update-game.sh game
```

Then run `npm run deploy`.

## Tests

```bash
npm test
```

runs the licence-check tests (Lemon Squeezy is faked).

```bash
node test/browser.mjs
```

plays the free village, the paywall, a wrong key, a good key, a refund and a phone visit in a real browser. It needs Playwright: `npm i -D playwright && npx playwright install chromium`.

```bash
npm run dev
```

runs the site on your computer at http://localhost:8788.
