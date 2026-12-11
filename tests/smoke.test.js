const fs=require('fs'),vm=require('vm'),assert=require('assert');
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='add'?()=>{}:k==='checked'?false:k==='value'?'':el(),set:()=>true,apply:()=>el()});
const ctx={document:{getElementById:()=>el(),querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},fetch:()=>Promise.reject(new Error('x')),performance,Option:function(){},Blob:function(){},URL,navigator:{},console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('app.js','utf8')+';this.api={parseRows,expand,ONLINE,isPE,safe,dIdx,onlineWeek};',ctx);
const a=ctx.api,raw=JSON.parse(fs.readFileSync('courses.json','utf8').replace(/^\uFEFF/,''));
const data=a.parseRows(raw),by=new Map(data.map(g=>[g.id,g]));
assert.deepStrictEqual(JSON.parse(JSON.stringify(a.ONLINE)),[[24,30],[45,51]]);
assert(a.onlineWeek(24)&&!a.onlineWeek(31));
for(const id of ['PSYC1493','PSYC2801','PSYC2804','PHYL2403'])assert(!by.has(id),id+' bất ngờ có lớp');
for(const id of ['POLI2002','POLI2003','COMP1013','COMP1017','COMP1332','COMP1019'])assert(by.has(id),id);
assert(a.safe('=1+1').startsWith("'"));
const rows=data.flatMap(g=>g.rows);let n=0;for(const r of rows){r.events=a.expand(r);n+=r.events.length}
assert(n>0);
for(const id of ['2621COMP101303','2621COMP101703','2621COMP133203','2621COMP101901','2621POLI2002GD42','2621POLI2003GD43','2621COMP133201']){const r=rows.find(x=>x.id===id);console.log(id,r?`${r.status} ${r.events.length} buổi`:'KHÔNG CÓ')}
console.log('OK',data.length,'môn',rows.length,'lớp');