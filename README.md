# A Little Surprise

A mobile-first, client-side interactive birthday storybook surprise for **Dharani**, guided by the cartoon Krishna artwork supplied in the local `pet` project. The nine-scene journey includes name verification, a 22-second cinematic, an interactive Vrindavan garden, a birthday reveal from **Keshav**, a butterfly choice, an optional rating, an optional one-word response, and a complete replay.

All interactions, animation state, responses, and audio remain only in the visitor's current browser session. Nothing is stored, tracked, or sent to a server.

## 1. Install Dependencies

1. Install **Node.js 22** (or newer).
2. Open a terminal inside this project folder (`kinderjoy`) and run:

```bash
npm install
```

## 2. Run Locally

Start the local development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`) to preview the story.

## 3. Build the Production Version

Generate the optimized static bundle inside `dist/`:

```bash
npm run build
npm run preview
```

## 4. Upload to GitHub

1. Create a new repository on GitHub (do not publish until you are ready to share the surprise).
2. Initialize/push this folder to the `main` branch:

```bash
git init
git add .
git commit -m "Initial commit: A Little Surprise"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 5. Configure GitHub Pages

1. On GitHub, open your repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) will automatically build and deploy `dist/` on every push to `main`.

## 6. Obtain the Public Website URL

1. Open the **Actions** tab in your repository and wait for **Deploy to GitHub Pages** to complete.
2. Copy the deployed URL shown in the workflow summary (typically `https://YOUR-USERNAME.github.io/YOUR-REPO/`).
3. Note: A GitHub Pages site is publicly accessible to anyone who has the URL (it does not use login or password protection). Search-engine indexing is discouraged with `<meta name="robots" content="noindex, nofollow" />`.

## 7. Generate a Printable QR Code

> Always generate the QR code from your **deployed public GitHub Pages URL**, never from `localhost`.

1. Open your deployed GitHub Pages URL in desktop Chrome or Edge.
2. Click the **Share** icon in the address bar and choose **Create QR code** (or use an offline QR generator with no redirect tracking).
3. Download the QR code PNG and place it on your gift card at roughly **3 × 3 cm** or larger with a clean white margin around the border.

## 8. Test on Android & iPhone

Before printing the final gift card, scan a test print on both Android Chrome and iPhone Safari to verify:
- The full deployed URL opens cleanly with no horizontal scrolling.
- Flute music starts **off by default** and toggles smoothly when tapped.
- Name verification accepts `Dharani` case-insensitively and shows the intended retry message for other names.
- The cinematic can finish naturally, be skipped, or replayed before entering the garden.
- Garden objects react to touch/click, both butterfly paths work, and the rating/one-word scenes can be completed or skipped.
- **Experience It Again** returns to a clean name screen and resets every local choice.

## 9. Update After Deployment

Edit files locally, test with `npm run build`, then commit and push to `main`:

```bash
git add .
git commit -m "Update storybook"
git push
```

GitHub Actions will automatically redeploy the updated site within a minute or two.

## Assets & Audio

- **Characters**: Exact transparent Krishna artwork copied from `pet/assets/` into `public/assets/creation/`. The original `pet` files are not changed.
- **Environments**: Custom Vrindavan plates in `public/assets/backgrounds/` (`vrindavan-night-wide.webp`, `vrindavan-night-portrait.webp`, `vrindavan-twilight-garden.webp`, `vrindavan-golden-garden.webp`).
- **Fonts**: Bundled locally via `@fontsource` (`Cinzel Decorative`, `Cormorant Garamond`, `Playfair Display`, `Poppins`, `Great Vibes`).
- **Bansuri & Chimes**: The flute interaction uses a local public-domain bansuri recording by Prithoo from Wikimedia Commons; small interface chimes remain locally synthesized. Nothing plays before an explicit visitor action. See `public/assets/audio/LICENSE.txt`.

## Current Artwork Limitation

The supplied Krishna files are flattened PNG sprites rather than a layered character rig. The site animates them with frame selection, walking, breathing, waving, camera movement, light, particles, and scene transitions. Independent eye blinks, finger motion, hair motion, and cloth deformation would require new layered artwork or additional frame-by-frame assets.
