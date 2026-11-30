# Kerala Family Escape: Firebase + iPad app setup

## What this version includes

- A family sign-in panel on the website.
- Firebase Authentication using email and password.
- Cloud Firestore shared notes. When an approved family member signs in, notes typed into the planner are saved to the same shared trip document and appear on other signed-in devices.
- The bottom navigation is always visible on touch devices, including iPad in portrait and landscape.
- A PWA manifest and service worker so the site can be added to the iPad Home Screen and open in its own app-style window.

**Important:** Firebase is prepared in the code, but it is not connected to your actual Firebase project until you add your project's web config, create the database, create the family accounts and publish the security rules. The local notes still work before that.

## Part 1: Create your Firebase project

1. Open https://console.firebase.google.com/ and sign in to the Google account that will own the project.
2. Create a project named `kerala-family-escape` (or another name).
3. In Project Overview, click the Web icon `</>` to register a web app. Give it a nickname such as `Kerala Family Website`.
4. Firebase will show a `firebaseConfig` object. Copy the values.
5. In GitHub, open `index.html`, find `const firebaseConfig = {`, and replace every `PASTE_..._HERE` value with the matching value from Firebase. Keep the quotation marks. Do not paste the whole `const firebaseConfig` block twice.

The Firebase web config is designed to be included in a web app. It is not a password. The security rules and Authentication accounts are what protect the trip notes. Never put a service-account private key in this website.

## Part 2: Turn on family sign-in

1. In Firebase Console, open **Build → Authentication → Get started**.
2. Open **Sign-in method**.
3. Enable **Email/Password**, then save.
4. Open the **Users** tab and use **Add user** to create an account for each family member who should access the shared notes.
5. Do not add a public sign-up form. Only accounts you create should be able to sign in.
6. For each account, copy its **User UID** from the Users list. You will need these UIDs for the Firestore rules.

Use strong, unique passwords and share them privately with the relevant family members. Do not put passwords in GitHub or in the website code.

## Part 3: Create Firestore and lock it down

1. In Firebase Console, open **Build → Firestore Database → Create database**.
2. Choose **Production mode**. Select a location close to where the family will use the app, then create the database.
3. Open the **Rules** tab.
4. Open the `firestore.rules` file in this package. Replace the three example UID strings with the real UIDs copied from Authentication. Add or remove lines so the list contains exactly the family accounts you created.
5. Copy the finished rules into the Firebase Rules editor and click **Publish**.

Do not use `allow read, write: if true;` and do not leave a rule that lets every signed-in user access the data. The supplied rule limits access to the listed family UIDs and the single trip document.

## Part 4: Publish the website

1. In your GitHub repository, replace `index.html`, `manifest.json`, `service-worker.js` and `icon.svg` with the matching files in this package.
2. Add the new `firestore.rules` file to the repository as well. It is a reference copy; publish its contents in Firebase Console as described above.
3. Commit the changes.
4. Open the GitHub Pages website over its `https://` address.
5. Wait for GitHub Pages to publish, then refresh the page. Sign in using one of the family accounts.
6. Test by adding a note on one device, then signing in on another device. The note should appear there too.

## Part 5: Make it look and open like an app on iPad

Use Safari on the iPad, not an in-app browser:

1. Open the published GitHub Pages website in **Safari**.
2. Tap the **Share** button (the square with the upward arrow).
3. Scroll down and tap **Add to Home Screen**.
4. Set the name to `Kerala Escape`.
5. If the option **Open as Web App** appears, turn it on.
6. Tap **Add**.
7. Return to the iPad Home Screen and open the new Kerala Escape icon. It should launch in a standalone app-style window with the bottom navigation at the bottom.

On iPhone, use the same Safari → Share → Add to Home Screen steps.

## If it does not look app-like

- Make sure you opened the site in Safari and added it from Safari, not from another browser.
- Check that GitHub Pages uses HTTPS.
- Delete the old Home Screen shortcut and add it again after the new files have published.
- Close the app-style window fully and reopen it to load the updated version.
- If the old layout remains cached, refresh the site in Safari once, then reopen the Home Screen shortcut.

## Notes and privacy

- The website itself is public if the GitHub repository is public. Do not put passport numbers, booking references, private addresses, phone numbers or other sensitive travel details on the public pages.
- The family notes are stored in Firestore and restricted by the UIDs in your rules. Keep the UID list current.
- Firebase's web config is not a secret, but passwords and service-account keys are.
- The app saves notes locally even before Firebase is configured. Shared cloud sync starts only after all Firebase steps are completed and a family member signs in.
- This is a Progressive Web App (PWA), not a native App Store app. It can still have an app icon and standalone launch experience on iPad.

## Official Firebase guides

- Add Firebase to a web app: https://firebase.google.com/docs/web/setup
- Email/password sign-in: https://firebase.google.com/docs/auth/web/password-auth
- Firestore security rules: https://firebase.google.com/docs/firestore/security/get-started
