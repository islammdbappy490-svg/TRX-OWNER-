TRX OWNER SHIHAB — Vercel Build Fix

এই ZIP-এ যা ঠিক করা হয়েছে:
1) package.json-এর build command: node build.js
2) build.js এখন public/ তৈরি করে এবং index.html, admin.html ও app.obf.js সেখানে রাখে।
3) Vercel outputDirectory public নির্ধারণ করা হয়েছে।
4) API ফাইলগুলো Vercel-এর প্রচলিত api/ directory-তে রাখা হয়েছে; Firebase Admin helper আলাদা lib/ directory-তে রাখা হয়েছে:
   /api/vip-login
   /api/vip-password
5) vip-password API-তে নতুন Admin UID বসানো হয়েছে।
6) app.js source ফাইল build-এর সময় মুছে ফেলা হয় না; এটি public output-এ কপি হয় না।

Vercel-এ প্রয়োজনীয় Environment Variables:
- FIREBASE_SERVICE_ACCOUNT_JSON = Firebase Admin SDK service-account JSON-এর সম্পূর্ণ JSON string
- FIREBASE_DATABASE_URL = https://trx-owner-default-rtdb.firebaseio.com
- INITIAL_VIP_PASSWORD = TRX6677

গুরুত্বপূর্ণ:
- Service Account JSON কখনো GitHub বা ZIP-এ যোগ করবেন না। Vercel Project > Settings > Environment Variables-এ দিন।
- FIREBASE_SERVICE_ACCOUNT_JSON-এর জন্য Firebase Console > Project Settings > Service Accounts থেকে private key JSON তৈরি করতে হয়।
- INITIAL_VIP_PASSWORD শুধু প্রথম VIP password hash তৈরি হওয়ার আগে প্রয়োজন। Hash তৈরি হয়ে গেলে এটি পরিবর্তন/মুছে ফেলার আগে নিশ্চিত হোন যে VIP password পরিবর্তন API ঠিকমতো কাজ করছে।
- Firebase Realtime Database Rules-এ প্রদত্ত নতুন Admin UID অনুমোদিত আছে কি না যাচাই করুন।
- Deploy-এর পর / এবং /admin.html খুলে পরীক্ষা করুন।

এই ZIP-এ কোনো Firebase service-account private key রাখা হয়নি।
