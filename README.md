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
