TRX OWNER SHIHAB — Firebase Ready Files

ফাইল:
- index.html: আগের TRX OWNER SHIHAB ডিজাইন, Firebase Realtime Database থেকে siteConfig পড়ে।
- admin.html: Firebase Email/Password দিয়ে Admin login এবং siteConfig পরিবর্তনের প্যানেল।
- database.rules.json: আপনার Admin UID দিয়ে Rules।

সেটআপ:
1) Firebase Console → Realtime Database → Rules-এ database.rules.json-এর rules বসিয়ে Publish করুন।
2) Firebase Authentication → Sign-in method-এ Email/Password Enabled রাখুন।
3) Firebase Authentication → Users-এ Admin user থাকতে হবে; UID অবশ্যই:
   OwzLVZk7kCgOCg9zlvAhNS2xzLR2
4) GitHub repository-তে index.html, admin.html, database.rules.json আপলোড করুন।
5) Vercel-এ ওই GitHub repository Import/Deploy করুন।
6) Website: deployed URL/
   Admin: deployed URL/admin.html
7) Admin login করে Website Title, Telegram URL, Background URL, Maintenance Message এবং Panel Enabled পরিবর্তন করে SAVE SETTINGS চাপুন।

গুরুত্বপূর্ণ:
- Database-এ শুধু siteConfig রাখা হচ্ছে; password বা secret রাখা হচ্ছে না।
- আগের VIP password TRX6677 HTML/JavaScript-এ client-side ছিল; এটি নিরাপদ authentication নয় এবং source দেখা/পরিবর্তন করে bypass করা সম্ভব। বাস্তব নিরাপত্তার জন্য প্রত্যেক VIP ব্যবহারকারীর Firebase Authentication এবং server-side authorization দরকার।
- বর্তমান signal generator আগের ফাইলের মতোই random demo signal; এটি বাস্তব/নিশ্চিত prediction নয়।
- Firebase Web API key browser config-এ দেখা যায়; নিরাপত্তা Firebase Rules ও Authentication দিয়ে করতে হবে।
