// Weekly tidy-up so the free database never fills with old junk. Deletes: personal inbox messages older than 90 days,
// error logs older than 30 days, push tokens not refreshed for 120 days. Never touches results, fees, attendance or users.
export const DAY=864e5;
export function cutoffs(now=Date.now()){return{inbox:now-90*DAY,errLog:now-30*DAY,tokens:now-120*DAY};}
async function purge(db,q,label){let n=0;for(;;){const s=await q.limit(300).get();if(s.empty)break;const b=db.batch();s.docs.forEach(d=>b.delete(d.ref));await b.commit();n+=s.size;if(s.size<300)break;}console.log(label,'deleted',n);return n;}
async function main(){const admin=(await import('firebase-admin')).default;
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))});const db=admin.firestore(),c=cutoffs();
  await purge(db,db.collectionGroup('inbox').where('at','<',c.inbox),'inbox');
  await purge(db,db.collection('errLog').where('at','<',c.errLog),'errLog');
  await purge(db,db.collection('push_tokens').where('at','<',c.tokens),'push_tokens');}
if(process.argv[1]&&process.argv[1].endsWith('cleanup.mjs'))main().catch(e=>{console.error(e);process.exit(1);});
