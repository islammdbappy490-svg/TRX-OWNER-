const admin=require('../lib/firebase-admin');const bcrypt=require('bcryptjs');
const ADMIN_UID='5qzsjGgR1ubF7AwTm6aiQ8hn6bu1';
module.exports=async function(req,res){
 if(req.method!=='POST')return res.status(405).json({ok:false,message:'Method not allowed'});
 try{
  const header=req.headers.authorization||'';if(!header.startsWith('Bearer '))return res.status(401).json({ok:false,message:'Admin login প্রয়োজন।'});
  const decoded=await admin.auth().verifyIdToken(header.slice(7));if(decoded.uid!==ADMIN_UID)return res.status(403).json({ok:false,message:'অনুমোদিত Admin নন।'});
  const body=req.body||{},current=String(body.currentPassword||''),next=String(body.newPassword||'');
  if(next.length<8||next.length>128)return res.status(400).json({ok:false,message:'নতুন পাসওয়ার্ড ৮ থেকে ১২৮ অক্ষরের হতে হবে।'});
  const ref=admin.database().ref('privateSettings/vipPasswordHash');let snap=await ref.once('value'),hash=snap.val();
  if(hash){if(!await bcrypt.compare(current,hash))return res.status(400).json({ok:false,message:'বর্তমান VIP Password ভুল।'});}
  else {const initial=process.env.INITIAL_VIP_PASSWORD;if(!initial||current!==initial)return res.status(400).json({ok:false,message:'বর্তমান VIP Password ভুল বা initial password configure করা নেই।'});}
  await ref.set(await bcrypt.hash(next,12));return res.status(200).json({ok:true});
 }catch(e){console.error(e);return res.status(500).json({ok:false,message:'Password update failed'});}
};
