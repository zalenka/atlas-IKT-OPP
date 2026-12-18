/* Preveri podatke atlasa: podvojene id-je, manjkajoča polja in neveljavne povezave.
   Uporaba: node orodja/preveri.js */
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.argv[2]||path.join(__dirname,"..");
const ctx={window:{},console};ctx.window=ctx;vm.createContext(ctx);
const files=['poglavja','p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','poti'].map(f=>path.join(root,'data',f+'.js'));
for(const f of files) vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
vm.runInContext(fs.readFileSync(path.join(root,'assets/poskusi.js'),'utf8'),ctx);
const A=ctx.ATLAS, ids=new Map(); let err=0;
const E=m=>{console.log('NAPAKA:',m);err++;};
for(const c of A.pojmi){ if(ids.has(c.id))E('podvojen '+c.id); ids.set(c.id,c);
  for(const k of ['id','p','s','t','d','r','pr','past','vir']) if(!c[k]) E(`manjka ${k} pri ${c.id}`);
  const ch=A.poglavja.find(p=>p.id===c.p); if(!ch) E('poglavje '+c.id); else if(!ch.skupine.find(s=>s.id===c.s)) E('skupina '+c.id);
  if(c.poskus && !ctx.POSKUSI[c.poskus]) E('poskus '+c.poskus);
}
for(const c of A.pojmi){ for(const r of c.rel||[]) if(!ids.has(r)) E(`${c.id} → ${r}`);
  const txt=JSON.stringify(c); for(const m of txt.matchAll(/#\/pojem\/([a-z0-9-]+)/g)) if(!ids.has(m[1])) E(`povezava v besedilu ${c.id} → ${m[1]}`);
  if(/'/.test(c.d)) {} }
for(const p of A.poti) for(const k of p.koraki) if(!ids.has(k)) E(`pot ${p.id} → ${k}`);
for(const p of A.primeri) for(const k of p.pojmi||[]) if(!ids.has(k)) E(`primer ${p.ime} → ${k}`);
// orphan: concepts without any links in or out
const inn=new Map(); for(const c of A.pojmi) for(const r of c.rel||[]) inn.set(r,(inn.get(r)||0)+1);
const orph=A.pojmi.filter(c=>!(c.rel||[]).length && !inn.get(c.id)).map(c=>c.id);
if(orph.length) console.log('Brez povezav:',orph.join(', '));
const per={}; for(const c of A.pojmi) per[c.p]=(per[c.p]||0)+1;
const words=A.pojmi.reduce((s,c)=>s+[c.d,...c.r,...[].concat(c.pr),c.past].join(' ').split(/\s+/).length,0);
console.log('Pojmov:',A.pojmi.length, per, 'poskusov:',A.pojmi.filter(c=>c.poskus).length,'poti:',A.poti.length,'primerov:',A.primeri.length,'besed:',words);
// duplicate aka across concepts
const aka=new Map(); for(const c of A.pojmi) for(const a of [c.t,...(c.aka||[])]){const k=a.toLowerCase(); if(aka.has(k)&&aka.get(k)!==c.id) console.log('Ista oznaka:',a,aka.get(k),c.id); aka.set(k,c.id);}
process.exit(err?1:0);
