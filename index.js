const {onCall,HttpsError}=require("firebase-functions/v2/https");
const admin=require("firebase-admin");admin.initializeApp();const db=admin.firestore();
exports.claimDailyGift=onCall(async(req)=>{
  if(!req.auth)throw new HttpsError("unauthenticated","Login karo");
  const uid=req.auth.uid,uref=db.doc("users/"+uid),wref=db.doc("wallets/"+uid);
  return db.runTransaction(async t=>{
    const cfg=(await t.get(db.doc("appSettings/main"))).data()||{};
    const rewards=cfg.rewards||[100,200,500,600,1000,5000];
    if(cfg.enabled===false)throw new HttpsError("failed-precondition","Gift band hai");
    const u=(await t.get(uref)).data();if(!u||u.suspended)throw new HttpsError("permission-denied","Account allowed nahi");
    const now=Date.now(),last=u.lastClaim?u.lastClaim.toMillis():0;
    if(now-last<864e5)throw new HttpsError("failed-precondition","Aaj claim ho chuka");
    const streak=(last&&now-last<1728e5)?(u.giftDay||0):0;
    const coins=rewards[streak%rewards.length];
    const w=(await t.get(wref)).data()||{coins:0,total:0};
    t.set(wref,{coins:(w.coins||0)+coins,total:(w.total||0)+coins});
    t.update(uref,{giftDay:streak+1,lastClaim:admin.firestore.Timestamp.now()});
    t.set(db.collection("transactions").doc(),{uid,type:"Daily Gift",coins,ts:admin.firestore.Timestamp.now()});
    return {coins};
  });
});
