# Wortwelt website

The game as a website. Players can try the first village for free, then pay **$10 once** for the rest.

**What it costs you:** only the domain, about $10 a year. Everything else is free:

- **Cloudflare Pages** hosts the site and runs the licence check on its free plan.
- **Polar** has no monthly fee on its Starter plan. It keeps 5% + 50¢ of each sale (plus 1.5% for cards from outside the US) and handles card payments, VAT and sales tax worldwide. You receive about $9 per sale, minus small payout fees.

```
game/                   the game itself (the version that runs as a Claude artifact)
courses/es/             the Spanish course: words, sentences, grammar, language rules, screen texts
public/                 the website
  index.html            landing page
  play/                 the game (index.html, data files, config.js, platform.js)
  es/                   the Spanish course (made by courses/build.mjs – don't edit it by hand)
  privacy.html, terms.html, credits.html, imprint.html
functions/api/license.js  checks licence keys with Polar
wrangler.toml           Cloudflare settings (your store and product IDs go here)
update-game.sh          copies the game from game/ into public/play, adapted for the website
test/                   tests
```

## 1. Polar (selling)

> This used to be Lemon Squeezy, but it closed to new sellers on 16 November 2026 and stops all payments on 31 March 2027.

1. Sign up at polar.sh and create an organization. To get paid, complete the account review and connect a payout account.
2. Create a product named **Wortwelt** with a **one-time** price of **$10**.
3. Add a **License Keys** benefit to it:
   - set the activation limit to **3** (devices per buyer);
   - set no expiry.
4. Create a **checkout link** for the product.
5. Note three things:
   - **Organization ID:** Settings → Identifiers.
   - **Benefit ID:** the ID of the License Keys benefit.
   - **Checkout link:** from step 4.

## 2. Put your details in

- **`public/play/config.js`:** your checkout link. You can also change how many villages are free (`free: 1` means only Lindenau, the first 100 words).
- **`wrangler.toml`:** your `POLAR_ORG_ID` and `POLAR_BENEFIT_ID`.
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

Don't test with your own real card: Polar flags that as card testing. Its sandbox is a separate copy of the shop with its own account.

1. Sign up at **sandbox.polar.sh** and repeat step 1 there.
2. Put the sandbox checkout link in `config.js` and the sandbox IDs in `wrangler.toml`, remove the `#` in front of `POLAR_SANDBOX = "1"`, then run `npm run deploy`.
3. Buy the game on your site with the test card `4242 4242 4242 4242` (any future date, any CVC). Copy the licence key.
4. Play the free village, walk out of it, and enter the key. The road should open.
5. Put the real link and IDs back, put the `#` back in front of `POLAR_SANDBOX`, and run `npm run deploy`.

## The Spanish course (free beta)

It runs on the same game engine as German, at `/es/`. So far the first three villages are finished: 600 words. Nothing is sold there, and its progress is saved separately from German.

- **Change content:** edit the files in `courses/es/`, then run `npm run build:es`. The build checks that every sentence uses only words the course teaches, and stops if any German is left on screen.
- **After changing the German game** (`game/`): run `npm run build:es` too. If a changed part no longer fits, the build names it.
- **Test it:** `npm run test:es`.
- **Before you sell it:** have a native speaker read it through.

## Good to know

- **No accounts.** Progress is saved in the player's browser. The backup file (Pass → Sichern / Laden) moves it to another device. The licence key works on up to 3 devices; to free a device, remove that activation from the licence key in Polar.
- **Refunds:** when you refund an order in Polar, also choose to **revoke benefits**; that is what disables the key. The game re-checks the key about once a week and locks the paid villages again.
- **No AI on the website.** AI would be billed per use, so the website version uses the game's built-in checks for conversations and writing (the same ones the artifact uses when AI isn't available). The villager chats use their scripted conversations.
- **The unlock happens in the browser,** so someone who knows web development could get around it. That is normal for small one-time-purchase web games. The key check stops casual key sharing, and the price is low enough that most people simply pay.
- **Speaking** uses the browser's own speech recognition: Chrome, Edge and Safari have it, Firefox doesn't. Voices use the computer's or phone's German voices.
- **Word list licence:** the word ranking comes from FrequencyWords (CC BY-SA 4.0). The credits page gives the attribution and shares the adapted list (`play/words.js`) under the same licence, as that licence requires. This doesn't affect selling the game.
- **Font:** Pixelify Sans (with clearer digits from VT323 and Jersey 10, set in `public/fonts/pixelify.css`) is hosted on your own site instead of loaded from Google, so no visitor data goes to Google.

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

runs the licence-check tests (Polar is faked).

```bash
node test/browser.mjs
```

plays the free village, the paywall, a wrong key, a good key, a refund and a phone visit in a real browser. It needs Playwright: `npm i -D playwright && npx playwright install chromium`.

```bash
npm run dev
```

runs the site on your computer at http://localhost:8788.
