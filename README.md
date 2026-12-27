# CITTRANSHU SARMA NFC + QR digital card

A static, mobile-first profile card with no login or external JavaScript dependencies. The transparent portrait and supplied platform marks are bundled locally as WebP files.

## Publish

Upload `index.html`, `styles.css`, `script.js`, `profile-photo.webp`, and the four `logo-*.webp` assets to the root of a GitHub repository. Then open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. Use the resulting HTTPS URL for both the NFC tag and QR code.

GitHub Pages controls its CDN caching headers; this repository cannot set custom response headers. The LinkedIn button currently opens a name search until you replace its URL in `script.js` with your direct profile URL.
