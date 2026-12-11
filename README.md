# Halea website

A static landing page: HTML, CSS and vanilla JavaScript. No build step, no Node.js, no backend.

```
halea-website/
├── index.html          Landing page (built from index.src.html, see below)
├── privacy.html        Waitlist privacy policy (draft, get it reviewed)
├── 404.html            Page-not-found page (wired up in .htaccess)
├── .htaccess           Caching, compression, optional HTTPS redirect (Apache/LiteSpeed)
├── robots.txt
├── css/style.css
├── js/script.js        Menu, scroll effects, waitlist form
└── assets/
    ├── images/         Logos (SVG), photos (WebP), og-image.jpg for link previews
    ├── icons/          Favicons and Apple touch icon
    └── fonts/          Poppins, self-hosted (SIL Open Font License)
```

---

## 1. Run it locally

**Quickest:** double-click `preview-windows.bat` (Windows) or `preview-mac.command` (Mac).
It opens the site in your browser on a free address, always shows this folder's latest files,
and never uses old cached copies. Close the black window to stop it.
(You don't need to upload preview-windows.bat, preview-mac.command or preview.py to your hosting.)

Opening `index.html` directly by double-clicking won't load the Poppins font, because
browsers block font files opened that way.

If the halo doesn't move at all, your computer has animations turned off, and the site
respects that setting. Windows: Settings > Accessibility > Visual effects > Animation effects.
Mac: System Settings > Accessibility > Display > Reduce motion.

**Or by hand:**

From inside the `halea-website` folder, run one of these:

```
python -m http.server 8000
```
(on some machines it's `python3` or `py`)

or, if you have Node installed:

```
npx serve .
```

Then open http://localhost:8000 in your browser. Stop the server with Ctrl + C.

Any edit you make to the HTML, CSS or JS shows up when you refresh the page.

---

## 2. Connect the waitlist (Brevo)

The form posts to a Brevo form. Until you add the URL, the form shows
"The waitlist isn't connected yet."

1. In Brevo, go to **Contacts > Settings > Contact attributes** and create a text
   attribute called `ROLE`.
2. Create a list, e.g. "Halea waitlist".
3. Go to **Contacts > Forms > Create a subscription form**. Add the **Email** field
   and the **ROLE** field, choose your list, turn on double opt-in if you want it
   (recommended for UK GDPR), and save.
4. On the "Share" step, choose **Embed** and copy the HTML. Find the `action="..."`
   inside the `<form>` tag. It looks like
   `https://xxxxxxxx.sibforms.com/serve/MUIFA...`
5. Open `js/script.js` and paste it here:
   ```js
   var WAITLIST_ENDPOINT = "https://xxxxxxxx.sibforms.com/serve/MUIFA...";
   ```
6. Test it with your own email and check the contact appears in the Brevo list.

The form sends `EMAIL`, `ROLE` (hair-lover / stylist / salon) and `OPT_IN`.
Brevo doesn't return a readable reply to other websites, so the page shows the
success message once the request is sent. Always check one real sign-up arrives
in Brevo after going live.

---

## 3. Deploy to Namecheap (Stellar Plus, cPanel)

1. **Zip the contents** of `halea-website` (select the files and folders inside it,
   not the folder itself), so `index.html` sits at the top of the zip.
   Make sure `.htaccess` is included. It's a hidden file: on Mac press
   Cmd + Shift + . in Finder to see it; on Windows enable "Hidden items" in File Explorer.
2. Log in to Namecheap > **Hosting List** > **Go to cPanel**.
3. Open **File Manager** and go to `public_html` (or the folder for your domain if
   it's an add-on domain). Remove the placeholder `default.html` / `index.html`
   if there is one.
4. Click **Upload**, upload your zip, then back in File Manager right-click it >
   **Extract**. Delete the zip afterwards.
5. In File Manager, click **Settings** (top right) and tick **Show Hidden Files**
   to confirm `.htaccess` is there.
6. Visit your domain. Hard refresh (Ctrl + Shift + R) if you see an old page.

### Turn on HTTPS
1. cPanel > **SSL/TLS Status** > run AutoSSL for your domain (or install the
   PositiveSSL certificate from your Namecheap dashboard).
2. Once `https://yourdomain` loads with a padlock, open `.htaccess` in File
   Manager and remove the `#` from the three "Force HTTPS" lines.

### After you have the domain
Update these in `index.html`:
- Add `<link rel="canonical" href="https://yourdomain/">` in the `<head>`.
- Change `og:image` to the full URL, e.g. `https://yourdomain/assets/images/og-image.jpg`
  (link previews on WhatsApp, LinkedIn etc. need a full URL).
- Add `"url": "https://yourdomain"` to the JSON-LD block.

To update the site later: upload the changed files to the same place in
`public_html`, overwriting the old ones.

---

## 4. Things to fill in or check before launch

- **Photos:** the photos come from the designer's brand guidelines PDF.
  Confirm with the designer that Halea has the right to use them on the website
  (they may be stock or mood-board images). They also all show lighter skin and
  looser hair textures. Add photography of coily, kinky and locs textures and a
  wider range of skin tones before launch. To swap a photo, replace the file in
  `assets/images/` with the same name, or change the `src` in `index.html`.
- **Social links:** in the footer, add the Instagram, TikTok and Pinterest URLs,
  then remove `hidden` from `<ul class="footer__social" ... hidden>`.
- **Contact email:** the footer and privacy page use `support@halea.app`.
  Make sure that inbox works before going live.
- **Privacy policy:** `privacy.html` is a plain-English draft for the waitlist.
  Have it reviewed, and confirm the Brevo details match your setup.

---

## 5. Editing the page

`index.html` contains the Halea name drawn inline twice (on the cover and in the
waitlist section), which makes the file long. If you edit text, edit `index.html`
directly; `index.src.html` is the same page with the long logo code replaced by
`{{LOGO}}`, kept only for easier reading. You don't need to upload `index.src.html`.

- **Photos:** `orchid-full.webp` is the cover. `wind.webp` and `wind-cut.webp` are the
  stylist photo and its cut-out (the cut-out is what makes her hair break out of the frame;
  both must be the same size). Replace both together if you change that photo.

---

## 6. Privacy policy, terms and account deletion

- `privacy.html` covers the app and the website. `terms.html` is the terms of use.
  `delete-account.html` is the web route for deleting an account without the app
  (Google Play asks for this link in the Data safety form).
- These pages are built by a small script, so if Claude updates them again it regenerates
  all three. If you edit them by hand, tell Claude so your edits are kept.
