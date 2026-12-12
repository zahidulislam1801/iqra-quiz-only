// Sends web push alerts (Firebase Cloud Messaging) for the IQRA app. Free: runs in GitHub Actions.
//   node scripts/send-push.mjs inbox       every 10 min: new bell messages (results, fees, notices) -> phone alerts
//   node scripts/send-push.mjs reminders   once a day: homework due tomorrow, fee due soon / overdue
// Needs the secret FIREBASE_SERVICE_ACCOUNT (the service-account JSON text).
export const PUSH_TYPES=['result','fee','homework','notice','profile'];
const BD=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
export function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
/* which new inbox docs deserve a phone alert */
export function wantPush(x){if(!x||x.read||!x.title)return false;if(x.exp&&x.exp<Date.now())return false;
  if(x.type==='notice')return x.os===true||x.lvl==='important'||x.lvl==='urgent';return PUSH_TYPES.includes(x.type);}
/* msgs: [{uid,title,body}] ; tokens: {uid:{token}} -> [{token,uid,title,body}] (one alert per user per run is merged when many) */
export function planInbox(items,tokens){const by={};for(const it of items){if(!wantPush(it.data))continue;(by[it.uid]=by[it.uid]||[]).push(it.data);}
  const out=[];for(const uid of Object.keys(by)){const t=tokens[uid]&&tokens[uid].token;if(!t)continue;const a=by[uid].sort((x,y)=>(y.at||0)-(x.at||0));
    if(a.length===1)out.push({uid,token:t,title:a[0].title,body:String(a[0].body||'').slice(0,160)});
    else out.push({uid,token:t,title:(tokens[uid].lang==='bn'?BD(a.length)+'টি নতুন বার্তা':a.length+' new messages'),body:a.slice(0,3).map(x=>x.title).join(' · ')});}
  return out;}
/* daily reminders */
export function planReminders({today,homework,fees,insts,tokens}){const out=[],T=new Date(today+'T00:00:00'),tm=ymd(new Date(T.getTime()+864e5));
  const byInst={};for(const i of insts)byInst[i.id]=i;
  for(const h of homework){if(h.due!==tm)continue;
    for(const [uid,tk] of Object.entries(tokens)){if(tk.role!=='student'||(h.cls&&tk.cls!==h.cls)||(h.instId&&tk.instId&&tk.instId!==h.instId))continue;
      out.push({uid,token:tk.token,title:tk.lang==='bn'?'হোমওয়ার্ক কাল জমা':'Homework due tomorrow',body:String(h.title||'').slice(0,120)});}}
  for(const f of fees){const tk=tokens[f.uid];if(!tk)continue;const inst=byInst[f.instId]||{},plan=inst.plan||{},dd=plan.dueDay||10,paid=(f.pays||[]).reduce((a,p)=>a+(+p.amt||0),0),bal=(f.due||0)-(f.disc||0)-paid;if(bal<=0)continue;
    const dueDate=f.ym+'-'+String(dd).padStart(2,'0'),dueT=new Date(dueDate+'T00:00:00'),diff=Math.round((T-dueT)/864e5);
    if(diff===-2||diff===1||diff===7){const bn=tk.lang==='bn';out.push({uid:f.uid,token:tk.token,title:bn?'ফি রিমাইন্ডার':'Fee reminder',body:bn?(diff<0?'ফি জমার শেষ তারিখ ২ দিন পর। বাকি ৳'+BD(bal):'ফি বকেয়া আছে। বাকি ৳'+BD(bal)):(diff<0?'Fee is due in 2 days. Balance ৳'+bal:'Fee is overdue. Balance ৳'+bal)});}}
  return out;}
export async function deliver(messaging,plan,dropToken){let sent=0,bad=0;for(let i=0;i<plan.length;i+=400){const part=plan.slice(i,i+400);
  const r=await messaging.sendEach(part.map(p=>({token:p.token,data:{title:p.title,body:p.body,url:'./'},webpush:{headers:{Urgency:'high',TTL:'86400'}}})));
  r.responses.forEach((x,k)=>{if(x.success)sent++;else{bad++;const c=x.error&&x.error.code;if(c==='messaging/registration-token-not-registered'||c==='messaging/invalid-registration-token')dropToken&&dropToken(part[k].uid);}});}
  return {sent,bad};}
async function main(){const mode=process.argv[2];const admin=(await import('firebase-admin')).default;
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))});const db=admin.firestore(),ms=admin.messaging();
  const drop=uid=>db.collection('push_tokens').doc(uid).delete().catch(()=>{});let plan=[];
  if(mode==='inbox'){const st=db.collection('system').doc('pushState'),s=await st.get(),since=(s.exists&&s.data().inboxAt)||Date.now()-30*60e3,now=Date.now();
    const snap=await db.collectionGroup('inbox').where('at','>',since).get(),items=[];snap.forEach(d=>{const uid=d.ref.parent.parent.id;items.push({uid,data:d.data()});});
    /* free-plan friendly: when nothing is new we read nothing else; otherwise only the tokens of the people who need an alert */
    const want=[...new Set(items.filter(it=>wantPush(it.data)).map(it=>it.uid))],tokens={};
    if(want.length){const docs=await db.getAll(...want.map(u=>db.collection('push_tokens').doc(u)));docs.forEach(d=>{if(d.exists&&d.data().token)tokens[d.id]=d.data();});}
    plan=planInbox(items,tokens);const r=plan.length?await deliver(ms,plan,drop):{sent:0,bad:0};await st.set({inboxAt:now},{merge:true});console.log('inbox',items.length,'new ->',r);}
  else if(mode==='reminders'){const tokens={};(await db.collection('push_tokens').get()).forEach(d=>{const x=d.data();if(x.token)tokens[d.id]=x;});
    const now=new Date(Date.now()+6*3600e3),today=ymd(new Date(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate())),st=db.collection('system').doc('pushState'),s=await st.get();
    if(s.exists&&s.data().remDate===today){console.log('already sent today');return;}
    const tm=ymd(new Date(new Date(today+'T00:00:00').getTime()+864e5)),ym=today.slice(0,7),pm=ymd(new Date(new Date(today+'T00:00:00').getTime()-31*864e5)).slice(0,7);
    const homework=[];(await db.collection('homework').where('due','==',tm).get()).forEach(d=>homework.push(d.data()));
    const fees=[];for(const m of [ym,pm])(await db.collection('fees').where('ym','==',m).get()).forEach(d=>fees.push(d.data()));
    const insts=[];(await db.collection('institutions').get()).forEach(d=>insts.push({id:d.id,...d.data()}));
    plan=planReminders({today,homework,fees,insts,tokens});const r=await deliver(ms,plan,drop);await st.set({remDate:today},{merge:true});console.log('reminders ->',r);}
  else {console.log('usage: inbox | reminders');process.exit(1);}}
if(process.argv[1]&&process.argv[1].endsWith('send-push.mjs'))main().catch(e=>{console.error(e);process.exit(1);});
