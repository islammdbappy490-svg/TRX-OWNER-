const admin=require('../lib/firebase-admin');const bcrypt=require('bcryptjs');
module.exports=async function(req,res){
 if(req.method!=='POST')return res.status(405).json({ok:false,message:'Method not allowed'});
 try{
  const password=String((req.body||{}).password||'');if(!password||password.length>200)return res.status(400).json({ok:false,message:'পাসওয়ার্ড লিখুন।'});
  const ref=admin.database().ref('privateSettings/vipPasswordHash');let snap=await ref.once('value'),hash=snap.val();
  if(!hash){
   const initial=process.env.INITIAL_VIP_PASSWORD;if(!initial)return res.status(503).json({ok:false,message:'VIP password setup হয়নি। Admin-কে INITIAL_VIP_PASSWORD সেট করতে হবে।'});
   if(password!==initial)return res.status(401).json({ok:false,message:'ভুল পাসওয়ার্ড।'});
   hash=await bcrypt.hash(initial,12);await ref.transaction(v=>v||hash);
   snap=await ref.once('value');hash=snap.val();
  }
  const ok=await bcrypt.compare(password,hash);if(!ok)return res.status(401).json({ok:false,message:'ভুল পাসওয়ার্ড।'});
  return res.status(200).json({ok:true});
 }catch(e){console.error(e);return res.status(500).json({ok:false,message:'Server error'});}
};
