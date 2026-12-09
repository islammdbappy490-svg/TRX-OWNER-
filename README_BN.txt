TRX OWNER SHIHAB — Vercel Secure Admin Package

ফাইলসমূহ:
- index.html: মূল User Website; মূল ডিজাইন/ফিচার রাখা হয়েছে।
- admin.html: Admin login, website settings, maintenance control, VIP password change।
- app.js: readable source for client behavior; Vercel build app.obf.js তৈরি করে।
- api/vip-login.js: server-side VIP password verification।
- api/vip-password.js: Firebase Admin ID token যাচাই করে VIP password change।
- database.rules.json: Firebase RTDB rules।
- package.json / scripts/build.js: Vercel build ও JavaScript obfuscation।

Vercel deploy:
1. ZIP extract করে সব ফাইল GitHub repository root-এ upload করো। Repository Private রাখাই ভালো; readable source app.js repository-তে থাকবে।
2. Vercel-এ ওই repository Import করো। Framework Preset: Other; Build Command: npm run build; Output Directory: . ; Install Command: npm install.
3. Vercel Project Settings > Environment Variables-এ এই variables যোগ করো:
   FIREBASE_SERVICE_ACCOUNT_JSON = Firebase service account-এর সম্পূর্ণ JSON (private key-সহ)।
   FIREBASE_DATABASE_URL = https://trx-owner-default-rtdb.firebaseio.com
   INITIAL_VIP_PASSWORD = TRX6677
4. Firebase Console > Project Settings > Service accounts থেকে service account JSON তৈরি/ডাউনলোড করো। JSON-এর পুরো contents Environment Variable-এ বসাও। এই JSON কখনো HTML, GitHub বা ZIP public repository-তে রাখবে না।
5. Deploy করো। Admin: /admin.html

VIP Password:
- প্রথম successful VIP login-এ INITIAL_VIP_PASSWORD (TRX6677) bcrypt hash করে RTDB privateSettings/vipPasswordHash-এ সংরক্ষণ হবে।
- এরপর Vercel Environment Variables থেকে INITIAL_VIP_PASSWORD মুছে ফেলতে পারো; মুছলে redeploy করো।
- পরবর্তীতে Admin Panel > VIP Password Security থেকে বর্তমান পাসওয়ার্ড দিয়ে নতুন পাসওয়ার্ড সেট করো।
- Database Rules public users-কে privateSettings পড়তে/লিখতে দেয় না; Firebase Admin SDK backend দিয়ে hash access করে।
- Password update-এ Admin Firebase UID যাচাই করা হয়: OwzLVZk7kCgOCg9zlvAhNS2xzLR2

Firebase Database Rules:
database.rules.json-এর সম্পূর্ণ JSON Realtime Database > Rules-এ Publish করো। এতে siteConfig public-read, নির্দিষ্ট Admin UID-only write; অন্য path client access denied।

গুরুত্বপূর্ণ:
- Firebase service account key অত্যন্ত গোপন। GitHub-এ upload করবে না।
- Build শেষে readable app.js deployment output থেকে মুছে যাবে; তবে GitHub repository-তে source থাকবে, তাই repository Private রাখো। Obfuscation কোড পড়া কঠিন করে, কিন্তু শতভাগ source secrecy/security নয়।
- Signal generator মূল ফাইলের মতো random demo signal; বাস্তব prediction নয়।
- External iframe site embedding বন্ধ রাখলে background iframe নাও খুলতে পারে।
- এই package live Firebase/Vercel credentials দিয়ে deploy/test করা হয়নি। Deploy-এর পর login, settings, password change এবং maintenance mode পরীক্ষা করতে হবে।

Credits:
DEVELOPER BY CT
OWNER BAPPY
