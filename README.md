# A Little Universe for You — 2027

A responsive New Year surprise website made with plain HTML, CSS and JavaScript. No build tools, login, backend or paid assets are required.

## Files
- `index.html` — all page content and sections
- `style.css` — responsive midnight-blue and gold visual design
- `script.js` — star field, envelope, wishes, fireworks, and optional ambient audio

## Personalise the letter
Open `script.js` and edit the `PERSONAL` object near the top:
```js
const PERSONAL = {
  recipient: "someone wonderful",
  letter: "Write your own personal message here."
};
```
You can also edit the other text directly in `index.html`.

## Test locally
Open `index.html` in a modern browser. For best results, use VS Code with the Live Server extension, then choose **Go Live**. The website does not require a server for its basic functionality.

## Publish free with GitHub Pages
1. Sign in at https://github.com/ and create a **public** repository, for example `little-universe-2027`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root (not inside another folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to deploy. Your public address will be shown in the Pages settings, usually `https://YOUR-USERNAME.github.io/little-universe-2027/`.

## Notes
- The background music is an original, gentle sequence generated with the Web Audio API. It starts only after the visitor taps Play, as browsers block autoplay.
- Google Fonts are loaded from Google Fonts; if unavailable, elegant system font fallbacks are used.
- The star field and fireworks are drawn in code, so there are no image asset paths to break after deployment.
- This is a static site. Do not put private information in the public repository.


## Music and browser autoplay
The page attempts to start its original, in-browser romantic instrumental music when it loads.
Browsers often block sound before a visitor interacts with the page. If that happens, the music
starts on the visitor's first tap/click or when they press **Play music**. This is a browser
security rule, not a website error. The moonlit couple illustration, click-heart animations,
and expanded fireworks are included in this edition.


Music note: the site creates an original Hindi-film-romance-inspired instrumental (flute-like lead, plucked-string tones and a soft pulse) in the browser. It is not a recording of an existing Hindi song. Browsers may block autoplay; the music starts on the first tap or key press if autoplay is blocked. The existing “Step inside” button now has a cinematic transition into the next section.
