# TRX OWNER SHIHAB — Firebase Admin System

এই ZIP-এ আপনার দেওয়া মূল ওয়েবসাইটের ডিজাইন ও বিদ্যমান ফিচার অক্ষত রেখে Firebase Realtime Database-ভিত্তিক Live Settings যুক্ত করা হয়েছে।

## ZIP-এর ফাইল
- `index.html` — মূল User Website; Firebase থেকে Settings লাইভভাবে পড়ে।
- `admin.html` — Email/Password Admin Login এবং Settings Control Panel।
- `database.rules.json` — Realtime Database Security Rules।
- `README_BN.txt` — এই বাংলা নির্দেশিকা।

## ব্যবহৃত Firebase Project
- Project ID: `trx-owner`
- Database URL: `https://trx-owner-default-rtdb.firebaseio.com`
- অনুমোদিত Admin UID: `OwzLVZk7kCgOCg9zlvAhNS2xzLR2`

Firebase Web config ব্রাউজারে ব্যবহৃত হয়; API key গোপন পাসওয়ার্ড নয়। নিরাপত্তা Rules এবং Authentication দিয়ে প্রয়োগ করা হয়েছে।

## Firebase Console-এ একবারের সেটআপ

### 1. Authentication চালু
1. Firebase Console-এ `trx-owner` Project খুলুন।
2. **Authentication → Sign-in method**-এ যান।
3. **Email/Password** Enable করুন।
4. **Authentication → Users** থেকে Admin Email/Password user তৈরি করুন।
5. তৈরি হওয়া Admin user-এর UID অবশ্যই নিচের UID-এর সঙ্গে মিলতে হবে:
   `OwzLVZk7kCgOCg9zlvAhNS2xzLR2`

UID আলাদা হলে এই প্যাকেজের Rules-এ Admin UID পরিবর্তন করে একই UID বসাতে হবে। Admin UID কখনো অনুমান করবেন না।

### 2. Realtime Database Rules Publish
1. **Realtime Database → Rules** খুলুন।
2. এই ZIP-এর `database.rules.json` ফাইলের সম্পূর্ণ JSON Rules editor-এ বসান।
3. Publish চাপুন।

Rules-এ `siteConfig` সবাই পড়তে পারে, কিন্তু শুধু নির্দিষ্ট Admin UID লিখতে পারে। অন্য সব root-level path-এর read/write বন্ধ।

### 3. GitHub-এ নতুন Repository
1. নতুন GitHub Repository তৈরি করুন।
2. এই ZIP Extract করুন।
3. Extract করা চারটি ফাইল Repository-এর root folder-এ Upload/Commit করুন।
4. ফাইলের নাম `index.html`, `admin.html`, `database.rules.json`, `README_BN.txt` ঠিক রাখুন।

### 4. Hosting Deploy
GitHub Repository-টি Vercel-এ Import করে Deploy করুন। Static site হিসেবে আলাদা build command প্রয়োজন নেই; Root Directory-তে এই HTML ফাইলগুলো রাখুন।

Deploy হলে:
- User Website: `https://আপনার-ডোমেইন/`
- Admin Panel: `https://আপনার-ডোমেইন/admin.html`

## Admin Panel ব্যবহার
1. `/admin.html` খুলুন।
2. Firebase Authentication-এ তৈরি করা Admin Email ও Password দিয়ে Login করুন।
3. Site Title, Telegram URL, Background URL পরিবর্তন করুন।
4. Maintenance Mode চালু/বন্ধ করুন এবং প্রয়োজন হলে Maintenance Message লিখুন।
5. VIP Panel দেখানোর পুরোনো অপশনও রাখা হয়েছে।
6. **SAVE SETTINGS** চাপুন।

`index.html` Realtime Database-এর `siteConfig`-এ Live Listener চালায়; Website পুনরায় Load না করেও Settings আপডেট হওয়ার কথা।

## গুরুত্বপূর্ণ নিরাপত্তা নোট
- Browser-এর Firebase config এবং API key ওয়েবসাইটের সোর্সে দেখা যায়—এটি স্বাভাবিক।
- Admin UID-এর যাচাই `admin.html`-এ করা হয়েছে, তবে আসল নিরাপত্তা Firebase Database Rules প্রয়োগ করে।
- Firebase Authentication-এ শুধু নির্দিষ্ট UID-এর Admin account-ই write করতে পারবে।
- পুরোনো VIP password `TRX6677` মূল HTML-এ client-side ছিল। এটি Firebase Admin Login-এর সমতুল্য নিরাপত্তা নয়; VIP password source থেকে দেখা বা bypass করা সম্ভব। এই প্যাকেজ সেটিকে নতুন authentication system দিয়ে প্রতিস্থাপন করছে না।
- Background URL অবশ্যই `https://` বা `http://` দিয়ে শুরু হতে হবে। বাইরের ওয়েবসাইট iframe embed বন্ধ করে রাখলে সেটি iframe-এ নাও খুলতে পারে।
- Maintenance Mode User Website-এর iframe-এর ওপর একটি maintenance screen দেখায়; Admin Panel আলাদা URL-এ চালু থাকবে।
- `panelEnabled` বন্ধ করলে User Website-এর VIP panel লুকানো হবে।
- বর্তমান signal generator আগের ফাইলের মতোই random demo signal; এটি বাস্তব বা নিশ্চিত prediction নয়।

## দ্রুত পরীক্ষা
1. Admin Panel-এ Login করুন।
2. Site Title বা Telegram URL পরিবর্তন করে Save করুন।
3. অন্য Browser tab-এ User Website খুলে দেখুন—পরিবর্তন লাইভ আসছে কি না।
4. Maintenance Mode চালু করে Save করলে User Website-এ maintenance screen দেখা উচিত।
5. Admin Logout করে আবার Save করার চেষ্টা করলে সেটিংস পরিবর্তন হওয়া উচিত নয়।
