# Webbins — Phase 1 foundation
Run in GitHub Codespaces: `cp .env.example .env.local && npm install && npm run dev`
Deploy rules: `npx firebase deploy --only firestore:rules,storage`
## Activate the owner account (secure)
1. Register on the site with patacjustinekeo@gmail.com and verify the email.
2. Firebase Console > Project settings > Service accounts > generate key, save as `serviceAccount.json` (git-ignored, local only).
3. `npm run set-admin`, then sign out and in. Admin access comes only from the server-set claim.
## Built so far
Brand/logo/favicon, design tokens, lazy routes, responsive homepage, Firebase module (lazy analytics), claim-based role routing, Firestore + Storage rules, admin setup script.
## Phase 2-3 added
Services, Portfolio, Pricing (Firestore-backed with loading/empty/error states), About, Contact (validation, honeypot, 60s cooldown), Login, Register, Forgot password, email verification on signup.
## How to run (GitHub Codespaces)
1. Unzip, push the `webbins` folder to a GitHub repo, open it in a Codespace.
2. `cp .env.example .env.local` and set your Firebase project values (see note below).
3. `npm install` then `npm run dev`; open the forwarded port 5173.
4. Firebase Console: enable Authentication > Email/Password, create Firestore and Storage.
5. Deploy rules: `npx firebase-tools login --no-localhost`, `npx firebase-tools use <project-id>`, `npx firebase-tools deploy --only firestore:rules,storage`.
6. Owner setup: register with the owner email, verify it, then follow "Activate the owner account".
Use ONE Firebase project per business; do not share one with the cake business unless you want shared data.
## Firebase project
This build is wired to project webbins-3a31c (.env.example and .firebaserc). Run `cp .env.example .env.local`, then deploy rules with `npx firebase-tools deploy --only firestore:rules,storage` (no `use` step needed).
## Phase 13 added
Project milestones: owner adds milestones to a project and ticks them off; customers see each as Done or To do on their project card. Redeploy rules.
## Phase 12 added
Website content editor (homepage text, About intro and skills, contact email, social links; stored in siteContent/main), Google sign-in (enable the Google provider in Firebase Authentication), print/save-as-PDF for quotes and invoices, 404 page. Fixed syntax and missing-import errors in App.tsx.
## Not built
calendar controls for available times, file uploads beyond photos (needs Storage), email notifications (needs Cloud Functions, paid plan), maintenance mode, pagination.
## Phase 11 added
Customers approve final delivery or request revisions when a project is in Client Review; customers review completed projects (one per project); owner approves, hides or deletes reviews; approved reviews appear on the homepage (section hidden when none). Redeploy rules.
## Phase 10 added
Chat photos: images are shrunk in the browser (max 900px, JPEG) and stored inside the message, so no paid Storage plan is needed. Profile: change password by email. Redeploy rules. Non-image files (zips, PDFs) still need Firebase Storage, which Google may require the paid Blaze plan for.
## Phase 9 added
In-app notifications for customers (new quotation, invoice, payment, project update, request status, appointment approval) with unread badge and mark-as-read; owner overview shows recorded revenue and a 6-month payments chart. Fixed: recording a payment showed an error after saving. Redeploy rules.
## Phase 8 added
Appointments (hourly slots, one booking per slot, owner approves with meeting link, either side can free a slot) and project updates posted by the owner that show on the customer's project card. tsconfig now includes DOM.Iterable; `npm run build` no longer type-checks (use `npm run typecheck`). Redeploy rules.
## Phase 7 added
Invoices: owner creates invoices and records payments (balance, partial/paid status, overdue shown automatically); customers see invoices and payment history read-only. Only the owner can mark money received.
## Phase 6 added
Real-time private messaging (one thread per customer, unread flags) and quotations (owner builds itemized quotes with discount and terms; customer accepts, declines or requests changes; owner converts accepted quotes into projects). Redeploy rules.
## Phase 5 added
Owner dashboard: overview counts, customers (search, suspend flag), request review with status and approve-to-project, projects (status, progress), managers for services (starter list), pricing packages, portfolio.
## Phase 4 added
Customer dashboard: overview (live counts), my projects, request a website (draft, submit, edit, cancel), profile, email verification banner, mobile drawer.
## Next phases
owner dashboard, messaging, quotations, invoices, appointments.
