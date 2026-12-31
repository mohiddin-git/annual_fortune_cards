# The Annual Fortune — 2027 edition

A responsive, static fortune-card website with 500 original fortunes, 20 illustrated moods, and personalized New Year wishes on the site and downloadable cards. It uses HTML, CSS, JavaScript, and Canvas only. No account, API, database, analytics, build step, or third-party asset is required.

## Publish on GitHub Pages

1. Create a new GitHub repository, e.g. `annual-fortune` (public is the simplest option).
2. Extract the release ZIP. Upload the **contents** of the extracted `fortune-cards` folder to the root of the repository, so `index.html` is at the top level. Commit to the `main` branch.
3. Open the repository's **Settings > Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Once GitHub finishes deployment, open the Pages URL shown in Settings (typically `https://YOUR-USERNAME.github.io/annual-fortune/`). Share that link.

## Upload using Git (terminal)

Create an empty public repository named `annual-fortune` on GitHub (do not initialize it with a README, license, or .gitignore). In the extracted `fortune-cards` directory, run:

```bash
git init
git add .
git commit -m "Launch Annual Fortune"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/annual-fortune.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Then enable GitHub Pages as described above. For later updates, use `git add .`, `git commit -m "Update application"`, and `git push`.

## Run locally

Open `index.html` in a recent browser, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## How it works

- The user enters first name, last name and birth date. The names are normalized for case, Unicode compatibility and extra spaces, and the date is used in ISO format. An FNV-1a 64-bit hash of a versioned seed, the fixed edition year (2027), and these normalized inputs selects an index from 0 to 499. The same inputs yield the same card across reloads and devices for that year. The 2027 edition stays fixed regardless of the visitor’s device date. A future edition may coincidentally select the same card. Different people may share a card (there are only 500), but the full entered name is printed on each personalized image. This is repeatable pseudo-random selection, not a claim of unique allocation or real divination.
- The deck is composed of 20 themes with 25 cards each. Each card has its own title, message, number, seeded ornamental geometry and star arrangement, plus a mood-specific central illustration and palette. The download is a 1080 x 1440 PNG, rendered locally with Canvas. No date of birth is printed on the card. The download filename contains the year and card number rather than the user's name. The card includes a Happy New Year greeting, the recipient's full name, festive firework ornaments, and a wish for joy, good health and new beginnings. The greeting follows the same calendar year as the fortune.
- No personal details are stored by the application or transmitted to a backend. Browser autofill, downloaded files, and hosting access logs are controlled separately by the browser/host.
- The edition year is fixed at 2027 in `app.js` (`EDITION_YEAR`). The visitor’s actual device date is used only for birth-date validation. For a future release, update the edition constant and the fallback year labels in `index.html`. To preserve annual draws, **do not reorder, insert, or remove deck entries, change the hash algorithm, or change normalization** after launch. You may change visual styles without changing selection. If changing fortune texts, be aware the meaning of an existing draw can change.
- This is for entertainment and reflection, not factual prediction or professional advice.

## Files

- `index.html`: form, reading area, and accessible controls.
- `styles.css`: responsive design, 3D flip, hover tilt, foil sheen, reduced-motion support.
- `fortunes.js`: stable 500-card deck, deterministic selection and date validation.
- `art.js`: original programmatic illustrations and PNG rendering.
- `app.js`: reveal, reset, validation and download interaction.
- `tests/deck.test.js`: automated deck and hashing checks (`node --test tests/deck.test.js`).
- `.nojekyll`: disables unnecessary Jekyll processing on GitHub Pages.

## Customization

Change the website name in `index.html`, colors in `styles.css`, and card artwork in `art.js`. Preserve stable deck indices to keep returning visitors' card assignments unchanged. Card names use browser-installed fonts; exact glyph rendering may vary across devices. Use modern browsers supporting Canvas, BigInt, and `Path2D`.
