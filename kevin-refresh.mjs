// Run with Node 22+ from any directory. A local GitHub calendar HTML fixture is optional.
import fs from 'node:fs';
const here = rel => new URL(rel, import.meta.url);
const sprites = JSON.parse(fs.readFileSync(here('./kevin-cels.json')));
const user = 'kevinismiddleton';
async function load() {
  if(process.argv[2])return fs.readFileSync(process.argv[2], 'utf8');
  const response = await fetch('https://github.com/users/'+user+'/contributions', {
    headers:{'Accept-Language':'en-US','User-Agent':'Kevin-profile-calendar'},signal:AbortSignal.timeout(30000)
  });
  if(!response.ok) throw Error('GitHub returned '+response.status);
  return response.text();
}
function calendar(html) {
  const counts = new Map();
  for (const [,id,count] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\s+on /gi))
    counts.set(id, count.toLowerCase()==='no'?0:Number(count.replaceAll(',','')));
  const days=[];
  for(const [tag] of html.matchAll(/<td\b[^>]*data-date="[\d-]+"[^>]*>/g)){
    const get = n=>tag.match(new RegExp('\\b'+n+'="([^"]+)"'))?.[1];
    const day={date:get('data-date'),level:Number(get('data-level')),count:counts.get(get('id'))};
    if (!Number.isSafeInteger(day.count)||day.count<0||![0,1,2,3,4].includes(day.level)||!(/^\d{4}-\d\d-\d\d$/.test(day.date)))throw Error('Unknown calendar cell');
    days.push(day);
  }
  days.sort((a,b)=>a.date.localeCompare(b.date));
  if(days.length<360||days.length>373||days.some((d,i)=>i&&Date.parse(d.date)-Date.parse(days[i-1].date)!==86400000))
    throw Error('Calendar unavailable or incomplete. Keeping the previous graphics.');
  return days;
}
const days=calendar(await load()),end=days.at(-1).date;
let total=0,run=0,best=0,offset=new Date(days[0].date).getUTCDay();
days.forEach((d,i)=>{
  total+=d.count; run=d.count?run+1:0;best=Math.max(best,run);d.run=run;
  d.col=Math.floor((i+offset)/7);d.row=(i+offset)%7;
});
const current=days.at(-1).count?run:days.at(-2).run;
const cols=days.at(-1).col+1,step=900/cols;
const peak=days.reduce((p,d)=>d.count>p.count?d:p);
const x=d=>30+d.col*step+step/2, y=d=>150+d.row*17+7;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const format=d=>new Date(d).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',year:'numeric'});
const months=Object.groupBy(days,d=>d.date.slice(0,7));
const trend=Object.values(months).map(arr=>arr.reduce((s,d)=>s+d.count,0));
const title=`${total} contributions · ${current} day current streak · ${best} day longest streak · through ${end}`;
console.log(title);
function render(dark,still,sm){
 const fg=dark?'#f0f4fa':'#122339',sub=dark?'#a5b4c7':'#51667d',blue=dark?'#85c8ff':'#1568ba',edge=dark?'#2a3b4e':'#d9e2ed',bg=dark?'#0e1621':'#f7fbff';
 const levels=dark?['#203043','#245489','#267ac3','#49abff','#a0dcff']:['#e5ebf2','#aedaff','#74b4ff','#307ccd','#094989'];
 const rect=(x,y,w,h,r,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
 const txt=(s,x,y,z,col,weight=500,extra='')=>`<text x="${x}" y="${y}" font-family="Segoe UI,Arial,sans-serif" font-size="${z}" font-weight="${weight}" fill="${col}" ${extra}>${s}</text>`;
 let css='',g=rect(1,1,958,sm?414:321,18,bg,edge);
 const icons=['M2 12h4l4-10 4 20 4-10h4','M12 2c1 5 6 6 6 11 2-1 2-3 2-4 5 10-3 14-8 14S0 18 5 10c0 3 1 4 2 4C6 9 12 8 12 2Z','M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v6M7 21h10'];
 const stats=[[total,'Contributions'],[current,'Current streak'],[best,'Longest streak']];
 stats.forEach(([value,label],i)=>{
   const X=37+i*311;
   if(sm){
     const labelMobile=["Contributions","Current streak","Best streak"][i];
     if(i)g+=rect(X-25,24,2,109,1,edge);
     g+=txt(labelMobile,X+128,54,31,sub,550,'text-anchor="middle"');
     g+=txt(value+(i?(value===1?" day":" days"):""),X+128,114,48,fg,650,'text-anchor="middle"');
     return;
   }
   if(i)g+=`<path d="M${X-25} 27v61" stroke="${edge}"/>`;
   g+=`<path d="${icons[i]}" transform="translate(${X} 21) scale(.84)" fill="none" stroke="${blue}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`;
   g+=txt(label,X+30,38,17,sub,550);
   const suffix=i?(value===1?' day':' days'):'';
   const number=v=>txt(v,X,85,39,fg,650)+ (i?txt(suffix,X+String(v).length*23+7,84,19,sub):'');
   g+=number(value);
   if(i===0)trend.forEach((val,j)=>{let h=3+val/Math.max(...trend,1)*32;g+=rect(X+147+j*9,85-h,5.8,h,2.6,val?blue:edge)});
   if(i>0)for(let j=0;j<7;j++)g+=rect(X+155+j*15,72,11,11,4,j<value?blue:edge);
 });
 if(sm)g+='<g transform="translate(0 54)">';
 g+=`<path d="M30 108H930" stroke="${edge}"/>`;
 let last=-80;
 for(let a of Object.values(months)){
   let d=a[0],X=x(d)-7;
   if(X-last>=(sm?118:33)&&X<(sm?863:904)){g+=txt(format(d.date).slice(0,3),X,137,sm?25:15,sub);last=X;}
 }
 for(const d of days)g+=rect((x(d)-6.9).toFixed(2),y(d)-6.9,13.8,13.8,3.4,levels[d.level]);
 g+=txt(format(days[0].date)+'  –  '+format(end),31,sm?332:298,sm?27:15,sub);
 g+=txt('Less',sm?680:743,sm?332:298,sm?25:14,sub)+txt('More',sm?870:896,sm?332:298,sm?25:14,sub);
 levels.forEach((c,i)=>g+=rect((sm?743:783)+i*(sm?24:21),sm?314:286,sm?19:14,sm?19:14,3,c));
 const px=clamp(x(peak)-18,65,895),py=clamp(y(peak)+4,169,253);
 const image=(s,w)=>`<image x="${-w/2}" y="${-w*442/490}" width="${w}" height="${w*460/490}" xlink:href="${s}"/>`;
 if(still)g+=`<g transform="translate(${px} ${py})">${image(total?sprites.charge[5]:sprites.sleep[5],86)}</g>`;
 else {
   // Each jump begins and ends with the paws on a grid cell. The transient trail never changes a day's level.
   const size=20,landing=clamp(Math.round((px-62)/76),1,11),stops=[];
   for(let i=0;i<=12;i++){
     let X=i<=landing?62+(px-62)*i/landing:px+(890-px)*(i-landing)/(12-landing);
     let Y=i===landing?py:i===12?236:217+Math.sin(i*1.41)*25;
     stops.push([X,Y]);
   }
   const hold=total?3.25:0,dt=1.12,hit=landing*dt,rest=12*dt+hold;
   const pct=t=>(t/size*100).toFixed(3)+'%';
   let positions=[],poses=[];
   const point=(t,X,Y)=>positions.push(`${pct(t)}{transform:translate(${X.toFixed(2)}px,${Y.toFixed(2)}px)}`);
   const pose=(t,k,j)=>poses.push([t,k+j]);
   for(let i=0;i<12;i++){
     let [u,v]=stops[i],[a,b]=stops[i+1],t=i*dt+(i>=landing?hold:0);
     if(i===landing&&total){
       point(hit,u,v);
       [0,.28,.55,.87,1.18,1.51,2.12,2.6].forEach((q,j)=>pose(hit+q,'charge',j));
     }
     const timing=[0,.11,.20,.29,.39,.48,.55,.62,.69,.78];
     timing.forEach((r,j)=>{
       let q=clamp((r-.11)/.58,0,1);
       point(t+dt*r,u+(a-u)*q,v+(b-v)*q-31*4*q*(1-q));
       pose(t+dt*r,'hop',j);
     });
     const start=t+.15;
     css+=`@keyframes trail${i}{0%,${pct(start)}{opacity:0}${pct(start+.42)}{opacity:.65}${pct(start+2.15)},100%{opacity:0}}`;
     g+=`<path d="M${u} ${v}Q${(u+a)/2} ${(v+b)/2-62} ${a} ${b}" fill="none" stroke="${blue}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 8" opacity="0" style="animation:trail${i} 20s linear infinite"/>`;
   }
   let [u,v]=stops[12];point(rest,u,v);point(size,u,v);
   [0,.29,.61,.87,1.15,1.42].forEach((q,i)=>pose(rest+q,'sleep',i));
   css+=`@keyframes across{${positions.join('')}}@keyframes visibility{0%,97%{opacity:1}100%{opacity:0}}`;
   days.filter(d=>d.count).slice(-80).forEach((d,i)=>{
     let t=stops.findIndex(([sx])=>sx>=x(d)-16); if(t<0)t=12;
     let start=Math.max(.01,t*dt+(t>landing?hold:0)-.4);
     css+=`@keyframes spark${i}{0%,${pct(start)}{opacity:0;transform:scale(.5)}${pct(start+.45)}{opacity:1;transform:scale(1)}${pct(start+1.8)},100%{opacity:0;transform:scale(1.7)}}`;
     g+=`<g transform="translate(${x(d)} ${y(d)})"><g opacity="0" style="animation:spark${i} 20s ease-out infinite">${rect(-9,-9,18,18,4,'none',blue)}<path d="M9-14v-8m-4 4h8M-13-7l-5-4" stroke="${blue}" stroke-width="2"/></g></g>`;
   });
   g+='<g style="animation:visibility 20s infinite"><g style="animation:across 20s linear infinite">';
   for(const [key,frames] of Object.entries(sprites))frames.forEach((s,j)=>{
     const id=key+j;
     let keys='',prev=false;
     for(let [t,name] of poses)if((id===name)!==prev||t===0){prev=name===id;keys+=pct(t)+'{opacity:'+(prev?1:0)+'}'}
     css+='@keyframes '+id+'{'+keys+'100%{opacity:0}}';
     g+=`<g opacity="${id==='hop0'?1:0}" style="animation:${id} 20s steps(1,end) infinite">${image(s,key==='hop'?107:79)}</g>`;
   });
   g+='</g></g>';
 }
 if(sm)g+="</g>";
 const height=sm?416:323;
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="${height}" viewBox="0 0 960 ${height}"><title>${title}</title><metadata>Profile artwork for @kevinismiddleton · github.com/kevinismiddleton</metadata><style>${css}</style>${g}</svg>`;
}
for(const dark of [true,false])for(const still of [true,false])for(const sm of [true,false]){
 const name='kevin-year-'+(dark?'dark':'light')+(sm?'-phone':'')+(still?'-still':'')+'.svg';
 fs.writeFileSync(here('./'+name),render(dark,still,sm));
}

