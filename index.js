const {onDocumentCreated}=require("firebase-functions/v2/firestore");
const admin=require("firebase-admin");admin.initializeApp();
exports.notifyMessage=onDocumentCreated("chats/{cid}/messages/{mid}",async(ev)=>{
  const m=ev.data.data(),to=ev.params.cid.split("_").find(x=>x!==m.uid),db=admin.firestore();
  const [r,s]=await Promise.all([db.doc("users/"+to).get(),db.doc("users/"+m.uid).get()]);
  const tokens=(r.data()||{}).fcmTokens||[];if(!tokens.length)return;
  const name=(s.data()||{}).displayName||"RBM Connect",body=m.img&&!m.text?"\ud83d\udcf7 Photo":(m.text||"").slice(0,120);
  const res=await admin.messaging().sendEachForMulticast({tokens,data:{title:name,body,chat:m.uid}});
  const bad=tokens.filter((_,i)=>!res.responses[i].success);
  if(bad.length)await db.doc("users/"+to).update({fcmTokens:admin.firestore.FieldValue.arrayRemove(...bad)});
});
