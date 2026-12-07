# Webbins
1. `npm install`  2. `npm run dev` (Codespaces: open the forwarded port 5173)
3. Firebase console (project webbins-3a31c): enable Authentication > Email/Password AND Email link (passwordless); add your Codespaces domain under Authentication > Settings > Authorized domains; create Firestore (paste firestore.rules) and Storage (paste storage.rules; Storage may require the Blaze plan).
Owner: patacjustinekeo@gmail.com logs in on the Login page; a sign-in link is emailed. Open it in the same browser.

## Extras
- **Email notifications:** install the Firebase extension "Trigger Email from Firestore" (collection: `mail`) and connect your SMTP. Without it, notifications are in-app only.
- **Daily backup:** see `functions/index.js` (Blaze plan). Deploy with `firebase deploy --only functions`.
- Re-paste `firestore.rules` and `storage.rules` after every update.
