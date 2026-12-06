# Kerala Family Escape

A mobile-friendly holiday planner for 11–30 December 2026.

## Files
- `index.html`, `styles.css`, `app.js`: website.
- `manifest.json`, `service-worker.js`, `assets/icon.svg`: installable PWA files.
- `worker.js`: Cloudflare Worker API for shared PIN login and shared planner data.

## Architecture
The website is hosted on GitHub Pages. A separate Cloudflare Worker checks the family PIN and stores shared notes in Cloudflare Workers KV. This version does not use Firebase; leave the Firebase project untouched until the new site is tested.

Cloudflare KV free-tier published allowance includes 100,000 reads/day and 1,000 writes/day. Limits reset daily; if exceeded, operations may fail until reset. See https://developers.cloudflare.com/kv/platform/pricing/.

## A. Publish the website
1. Create a new public GitHub repository.
2. Upload every file and folder from this package, preserving the structure.
3. Open repository Settings → Pages.
4. Choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
5. Wait for the Pages URL to appear.

## B. Configure Cloudflare storage
1. In Cloudflare, open Workers & Pages → Storage & databases → KV.
2. Create a KV namespace called `KERALA_FAMILY_DATA`.
3. Open your Worker and go to Settings → Bindings.
4. Add a KV namespace binding with variable name `FAMILY_DATA`, selecting `KERALA_FAMILY_DATA`.
5. Save/deploy.

## C. Configure Worker secrets
Add these under Worker Settings → Variables and Secrets as **Secrets**:
- `FAMILY_PIN`: the family PIN you choose.
- `SESSION_SECRET`: a newly generated random value of at least 32 random bytes.

IMPORTANT: The old session secret previously entered during setup was exposed in the chat. Replace it with a new random secret. Never put secrets in GitHub, source code, screenshots or chat. A four-digit PIN is convenient but weak; this service is suitable only for a low-sensitivity family trip planner.

## D. Deploy Worker code
1. Open the Worker and choose Edit code.
2. Replace the starter code with the complete contents of `worker.js`.
3. Save and deploy.
4. Visit `https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev/api/health`. It should return `{"ok":true,...}`.

## E. Connect the website
1. Copy your exact Worker URL.
2. Open `app.js` in GitHub.
3. Replace the `API_BASE` placeholder with the Worker URL, without a trailing slash.
4. Commit the change and wait for GitHub Pages to update.

## F. Test
1. Open the GitHub Pages URL.
2. Sign in with family name `Kerala Family` and the PIN configured in Cloudflare.
3. Add a test note and click Save family notes.
4. Open the site on another device and confirm the note appears.

## Install on iPhone/iPad
Open the Pages URL in Safari → Share → Add to Home Screen → Add. This is a web app (PWA), not a native App Store app.

## Notes
The planner stores a local copy and syncs to Cloudflare KV. KV is eventually consistent, so a change can take a short time to appear on another device. Avoid simultaneous edits to the same note. Confirm flight tickets, accommodation, opening times and transfers with providers.
