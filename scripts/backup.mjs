// Weekly backup of the whole Firestore database to ./backup/*.ndjson.gz (uploaded by the workflow as a private artifact).
// Needs the secret FIREBASE_SERVICE_ACCOUNT. Skips push tokens (they are re-created automatically) and personal inboxes.
import fs from 'node:fs';import zlib from 'node:zlib';
export const SKIP_COLL=new Set(['push_tokens','inbox']);
export function ser(v){return JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&typeof x.toDate==='function'?{__ts:x.toDate().toISOString()}:x);}
async function dump(colRef,out,stat){const snap=await colRef.get();
  for(const d of snap.docs){out.write(ser({path:d.ref.path,data:d.data()})+'\n');stat.docs++;
    const subs=await d.ref.listCollections();for(const c of subs){if(SKIP_COLL.has(c.id))continue;await dump(c,out,stat);}}}
async function main(){const admin=(await import('firebase-admin')).default;
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))});const db=admin.firestore();
  fs.mkdirSync('backup',{recursive:true});const cols=(await db.listCollections()).filter(c=>!SKIP_COLL.has(c.id));let total=0;
  for(const c of cols){const gz=zlib.createGzip(),w=fs.createWriteStream(`backup/${c.id}.ndjson.gz`);gz.pipe(w);const stat={docs:0};
    await dump(c,{write:s=>gz.write(s)},stat);gz.end();await new Promise(r=>w.on('finish',r));console.log(c.id,stat.docs);total+=stat.docs;}
  console.log('backup done, documents:',total);}
if(process.argv[1]&&process.argv[1].endsWith('backup.mjs'))main().catch(e=>{console.error(e);process.exit(1);});
