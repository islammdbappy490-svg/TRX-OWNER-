const admin=require('firebase-admin');
if(!admin.apps.length){
 const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
 if(!raw) throw new Error('Missing FIREBASE_SERVICE_ACCOUNT_JSON');
 admin.initializeApp({credential:admin.credential.cert(JSON.parse(raw)),databaseURL:process.env.FIREBASE_DATABASE_URL||'https://trx-owner-default-rtdb.firebaseio.com'});
}
module.exports=admin;
