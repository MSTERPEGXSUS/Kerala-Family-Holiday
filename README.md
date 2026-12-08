# Kerala Family Escape (no login, shared Firestore sync)

This GitHub Pages site uses Firebase Firestore to sync planner notes across devices. There is no login. Anyone who can access the site can read and edit the shared planner.

## Firebase setup

1. Open the Firebase project `kerala-family-escape-i`.
2. Open **Firestore Database** and create the database if it does not already exist. Use the existing database if already created.
3. Open the **Rules** tab.
4. Replace the rules with the following and click **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /holidayPlanner/shared {
      allow read, write: if true;
    }
  }
}
```

These deliberately public rules allow anyone to read and edit this one planner document. Do not store sensitive information in it.

## Deploy

Upload all files and folders in this package to the root of the GitHub repository, replacing files with matching names. Commit to `main`. GitHub Pages should redeploy automatically.

Open `https://msterpegxsus.github.io/Kerala-Family-Holiday/` and test by adding a note. Open the same URL on another device to check that it appears there too.

Cloudflare Worker and Firebase Authentication are not used by this version.


## Install on iPhone for free

1. Open the published GitHub Pages address in **Safari** (not an in-app browser).
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Turn on **Open as Web App** if the option appears.
5. Tap **Add**. The Kerala Escape icon will appear on the Home Screen.

This is a free installable web app (PWA), not an App Store listing. Shared notes continue to sync through Firestore when online.


## Phone installation
- iPhone: open the site in Safari, tap Share, then Add to Home Screen.
- Android: open the site in Chrome and use Install app if offered, or Chrome menu > Install app / Add to Home screen.
- The Android install button appears when Chrome exposes its native install prompt. The site cannot silently install itself.
- The home page countdown counts down to 11 December 2026, displays TODAY on 11 December, and changes to a holiday message after the start date.


The install guide is displayed as an automatic on-page pop-up for visitors. It appears after a short delay and can be dismissed. It is hidden when the website is already running as an installed app.


## Apple Home Screen icon fix
The Apple touch icon is now a dedicated 180 × 180 PNG, linked using the full GitHub Pages project path and included as a PNG manifest fallback. After deploying, remove the old Home Screen shortcut and add the website again from Safari so iOS fetches the new icon.
