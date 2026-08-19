# Daily Nutrition Log

A private, free, no-login nutrition tracker. Search a food, log how many grams you ate,
and watch calories/protein/fiber/calcium/iron/vitamins add up for the day. Everything is
stored only in your own browser. No RDA/"recommended daily amount" is shown — any goal you
see is a number you typed in yourself, in Settings. Includes a light/dark mode toggle.

## Running it locally
No build step needed — it's plain HTML/CSS/JS (no ES modules), so you can just
double-click `index.html` and it works directly, no local server required.
If you'd rather serve it (optional):

```
npx serve .
```
then visit the printed local URL.

## Deploying to Cloudflare Pages (free)

**Option A — no GitHub, drag and drop (fastest):**
1. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Drag this whole folder in (or a zip of it).
3. Click **Deploy**. You'll get a free `*.pages.dev` URL immediately.

**Option B — connect a GitHub repo (auto-redeploys on every push):**
1. Push this folder to a new GitHub repo.
2. In Cloudflare dashboard: **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pick the repo. Framework preset: **None**. Build command: *(leave blank)*. Build output
   directory: `/` (project root).
4. Deploy. Every future `git push` auto-updates the live site — still free.

## Optional: USDA FoodData Central API key
The built-in list covers ~95 common Indian and everyday foods. To search a much larger
database for anything not in that list:
1. Get a free key at https://api.data.gov/signup/ (instant, no cost, no card).
2. In the app, open **Settings**, paste the key, click **Save key**.
3. Use the **Search USDA too** button next to the search bar.

The key is stored only in your browser and used to call USDA's public API directly from
your browser — it never passes through any server of ours.

## Notes / limits
- Data is stored in `localStorage`, so it's tied to one browser on one device. Clearing
  browser data or switching devices loses the log. There's a **Clear all my data** button
  in Settings if you want a fresh start.
- Nutrient values (both the bundled list and anything typed in as a custom food) are
  approximate estimates for personal tracking, not medical or dietary advice.
- USDA "Branded" food entries are sometimes reported per serving rather than per 100g;
  double-check the numbers look sane before logging a lot of a USDA-sourced item.

## Using it on mobile — and turning it into an Android app
This is now a basic **installable web app (PWA)**: once it's hosted on Cloudflare Pages
(not just opened as a local file), visiting it on an Android phone in Chrome will offer
"Add to Home Screen" / "Install app" — it gets its own icon and opens without browser
chrome, like a real app. It also caches itself so it opens even with no signal.

If you later want an actual **Android app in the Play Store**, you don't need to rewrite
anything — two well-worn paths wrap this same code as-is:
- **TWA (Trusted Web Activity)** via Google's Bubblewrap tool — takes an installed PWA and
  packages it as a real `.apk`/`.aab` for the Play Store. This is the standard way sites
  become "real" Android apps with minimal extra code.
- **Capacitor** (by the Ionic team) — wraps the same HTML/CSS/JS in a native shell, with
  access to native device features later if you ever want them.

Either path reuses everything already built here.

