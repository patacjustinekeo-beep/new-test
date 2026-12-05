// Run LOCALLY only: put your service account key at ./serviceAccount.json (never commit it).
// 1) Register on the site with the owner email and verify it. 2) npm run set-admin
import admin from 'firebase-admin';import {readFileSync} from 'fs';
const EMAIL='patacjustinekeo@gmail.com';
admin.initializeApp({credential:admin.credential.cert(JSON.parse(readFileSync('./serviceAccount.json','utf8')))});
const u=await admin.auth().getUserByEmail(EMAIL);
if(!u.emailVerified){console.error('Verify the email first.');process.exit(1)}
await admin.auth().setCustomUserClaims(u.uid,{admin:true});
await admin.firestore().doc(`users/${u.uid}`).set({role:'admin'},{merge:true});
console.log('Admin claim set. Sign out and in again.');
