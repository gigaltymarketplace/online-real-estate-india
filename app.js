const $=s=>document.querySelector(s);
const inr=n=>n>=1e7?'₹'+(n/1e7).toFixed(2).replace(/\.?0+$/,'')+' Cr':n>=1e5?'₹'+(n/1e5).toFixed(1).replace(/\.0$/,'')+' L':'₹'+n.toLocaleString('en-IN');
const L=[
{t:'3 BHK in Dharampeth',c:'Nagpur',y:'Apartment',m:'buy',p:8500000,a:'1,450 sq ft'},
{t:'Corner plot near Wardha Road',c:'Nagpur',y:'Plot',m:'buy',p:4200000,a:'2,400 sq ft'},
{t:'2 BHK in Bandra West',c:'Mumbai',y:'Apartment',m:'buy',p:32000000,a:'820 sq ft'},
{t:'Independent villa, Whitefield',c:'Bengaluru',y:'House',m:'buy',p:21500000,a:'3,100 sq ft'},
{t:'Shop on high street',c:'Pune',y:'Commercial',m:'buy',p:12500000,a:'600 sq ft'},
{t:'1 BHK near Sitabuldi',c:'Nagpur',y:'Apartment',m:'rent',p:14000,a:'610 sq ft'},
{t:'2 BHK in Koregaon Park',c:'Pune',y:'Apartment',m:'rent',p:38000,a:'1,050 sq ft'},
{t:'3 BHK in Indiranagar',c:'Bengaluru',y:'Apartment',m:'rent',p:65000,a:'1,600 sq ft'},
{t:'Office space, Civil Lines',c:'Nagpur',y:'Commercial',m:'rent',p:55000,a:'1,200 sq ft'},
{t:'Row house in Wakad',c:'Pune',y:'House',m:'buy',p:9800000,a:'1,800 sq ft'},
{t:'Studio in Powai',c:'Mumbai',y:'Apartment',m:'rent',p:32000,a:'450 sq ft'},
{t:'Farm land, Hingna',c:'Nagpur',y:'Plot',m:'buy',p:6500000,a:'1 acre'}
];
const getJSON=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}};
getJSON('gigalty_listings').forEach(x=>L.push(x));
const hue={Apartment:162,House:205,Plot:36,Commercial:265};
const icon={Apartment:'<path d="M12 52V14h30v38M42 26h10v26M20 22h4M30 22h4M20 32h4M30 32h4M20 42h4M30 42h4"/>',House:'<path d="M6 32 32 10l26 22M14 28v26h36V28M27 54V38h10v16"/>',Plot:'<path d="M8 20h48v32H8zM8 36h48M32 20v32"/>',Commercial:'<path d="M8 24h48l-4-12H12zM12 24v28h40V24M26 52V38h12v14"/>'};
const MAX={buy:[['','No limit'],[5e6,'₹50 L'],[1e7,'₹1 Cr'],[2e7,'₹2 Cr'],[4e7,'₹4 Cr']],rent:[['','No limit'],[15000,'₹15,000'],[30000,'₹30,000'],[50000,'₹50,000'],[80000,'₹80,000']]};
let mode=new URLSearchParams(location.search).get('mode')==='rent'?'rent':'buy';

if($('#grid')){
 const budget=()=>{$('#max').innerHTML=MAX[mode].map(([v,l])=>`<option value="${v}">${l}</option>`).join('')};
 const render=()=>{
  const q=$('#q').value.trim().toLowerCase(),ty=$('#type').value,mx=+$('#max').value||Infinity,so=$('#sort').value;
  const r=L.map((x,i)=>({...x,i})).filter(x=>x.m===mode&&(!ty||x.y===ty)&&x.p<=mx&&(!q||(x.c+' '+x.t).toLowerCase().includes(q)));
  r.sort((a,b)=>so==='lo'?a.p-b.p:so==='hi'?b.p-a.p:b.i-a.i);
  $('#ltitle').textContent=mode==='buy'?'Properties for sale':'Properties for rent';
  $('#count').textContent=r.length+' found';
  $('#grid').innerHTML=r.length?r.map(x=>`<article class="card"><div class="thumb" style="background:linear-gradient(135deg,hsl(${hue[x.y]} 55% 32%),hsl(${hue[x.y]+30} 50% 20%))"><svg viewBox="0 0 64 64" aria-hidden="true">${icon[x.y]}</svg><span class="tag">${x.y}</span></div><div class="body"><div class="price">${inr(x.p)}${x.m==='rent'?'<small>/mo</small>':''}</div><h3 style="font-size:1.05rem">${x.t}</h3><div class="meta">${x.c} · ${x.a}</div><button type="button" class="btn ghost" data-lead="${x.t}, ${x.c}">Get details</button></div></article>`).join(''):'<div class="empty">No properties match. Try a different city or a higher budget.</div>';
 };
 const setMode=m=>{mode=m;document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));budget();render()};
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
 ['q','type','max','sort'].forEach(id=>$('#'+id).addEventListener('input',render));
 $('#search').onsubmit=e=>{e.preventDefault();$('#listings').scrollIntoView()};
 const dlg=$('#dlg');
 $('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-lead]');if(!b)return;
  dlg.querySelector('[name=property]').value=b.dataset.lead;$('#dlgp').textContent=b.dataset.lead;
  dlg.querySelector('.lmsg').textContent='';dlg.showModal()});
 $('#dlgx').onclick=()=>dlg.close();
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 setMode(mode);
}

if($('#agentList')){
 const A=[['Anita Deshmukh','Nagpur'],['Rohan Mehta','Mumbai'],['Kavya Rao','Bengaluru'],['Imran Sheikh','Pune'],['Sunita Patil','Nagpur'],['Arjun Nair','Bengaluru']];
 $('#agentList').innerHTML=A.map(([n,c])=>`<div class="agent"><div class="av">${n.split(' ').map(w=>w[0]).join('')}</div><div><strong>${n}</strong><div class="meta">${c}</div><div class="ok">✓ Registered agent</div></div></div>`).join('');
}

if($('#sellForm')){
 $('#sellForm').onsubmit=e=>{e.preventDefault();
  const m=$('#sMode').value;
  const mine=getJSON('gigalty_listings');
  mine.push({t:$('#sTitle').value,c:$('#sCity').value,y:$('#sType').value,m,p:+$('#sPrice').value,a:'Area on request'});
  try{localStorage.setItem('gigalty_listings',JSON.stringify(mine))}catch(err){}
  $('#sellForm').reset();
  $('#msg').innerHTML='Added. <a href="properties.html?mode='+m+'" style="color:inherit">See it on the properties page</a>.';};
}

// ---- Leads ----
// For real leads, create a free form at formspree.io or web3forms.com and paste its URL here.
const LEAD_ENDPOINT='';
async function sendLead(f){
 const d=Object.fromEntries(new FormData(f));delete d.consent;
 d.source=f.dataset.src;d.time=new Date().toISOString();
 try{localStorage.setItem('gigalty_leads',JSON.stringify([...getJSON('gigalty_leads'),d]))}catch(e){}
 if(LEAD_ENDPOINT){
  const r=await fetch(LEAD_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
  if(!r.ok)throw new Error('failed');
 }
}
document.querySelectorAll('.leadForm').forEach(f=>f.addEventListener('submit',async e=>{
 e.preventDefault();const m=f.querySelector('.lmsg'),b=f.querySelector('button[type=submit]');
 b.disabled=true;m.style.color='';m.textContent='Sending…';
 try{await sendLead(f);m.textContent='Thanks! An agent will call you soon.';f.reset();if(f.closest('dialog'))setTimeout(()=>f.closest('dialog').close(),1500)}
 catch(err){m.style.color='#c0392b';m.textContent='Could not send. Please check your connection and try again.'}
 b.disabled=false;
}));
$('#csv').onclick=e=>{e.preventDefault();const R=getJSON('gigalty_leads');if(!R.length){alert('No leads saved in this browser yet.');return}
 const k=[...new Set(R.flatMap(Object.keys))];
 const csv=[k.join(','),...R.map(r=>k.map(c=>'"'+String(r[c]??'').replace(/"/g,'""')+'"').join(','))].join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='leads.csv';a.click()};
