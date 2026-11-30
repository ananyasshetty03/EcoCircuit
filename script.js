// EcoCircuit – rule-based prototype. Data is stored in the browser (localStorage) only.
const ITEMS={
 phone:{n:'Mobile phone',w:0.18,cat:'Small IT & telecom equipment',h:'Lithium battery, lead, brominated flame retardants. Risk: fire and toxic leaching.'},
 laptop:{n:'Laptop',w:2.2,cat:'IT equipment',h:'Lithium battery, lead solder, mercury (old backlights). Holds personal data.'},
 battery:{n:'Battery',w:0.05,cat:'Batteries',h:'Lithium, cadmium or lead. High fire/explosion risk; contaminates water.'},
 charger:{n:'Charger / cables',w:0.1,cat:'Small IT equipment',h:'PVC insulation and copper; burning releases dioxins.'},
 tv:{n:'Television / monitor',w:12,cat:'Large display equipment',h:'Lead glass (CRT), mercury lamps (LCD), flame retardants.'},
 acc:{n:'Computer accessory',w:0.3,cat:'Computer accessories',h:'Mixed plastics, circuit boards with lead and cadmium traces.'}};
const CENTRES=[ // DEMO DATA – not verified
 {n:'GreenLoop E-Collect (Demo)',a:'Koramangala, Bengaluru',lat:12.9352,lng:77.6245,t:'Phones, laptops, batteries'},
 {n:'CircuitCare Drop Point (Demo)',a:'Indiranagar, Bengaluru',lat:12.9784,lng:77.6408,t:'All small electronics'},
 {n:'ReNew Electronics Hub (Demo)',a:'Whitefield, Bengaluru',lat:12.9698,lng:77.7500,t:'Laptops, TVs, accessories'},
 {n:'EcoPoint Campus Bin (Demo)',a:'Jayanagar, Bengaluru',lat:12.9250,lng:77.5938,t:'Batteries, chargers'},
 {n:'CityRecycle Centre (Demo)',a:'Hebbal, Bengaluru',lat:13.0358,lng:77.5970,t:'TVs, monitors, computers'}];
const $=id=>document.getElementById(id),KEY='ecocircuit_v1';
const seed=()=>[
 {id:1,d:'2026-06-12',item:'phone',q:3,w:.54,loc:'Koramangala',st:'Recycled'},{id:2,d:'2026-07-08',item:'laptop',q:1,w:2.2,loc:'Indiranagar',st:'Recycled'},
 {id:3,d:'2026-08-20',item:'battery',q:12,w:.6,loc:'Jayanagar',st:'Recycled'},{id:4,d:'2026-09-15',item:'tv',q:1,w:12,loc:'Hebbal',st:'Recycled'},
 {id:5,d:'2026-10-10',item:'charger',q:8,w:.8,loc:'Whitefield',st:'Recycled'},{id:6,d:'2026-11-18',item:'acc',q:4,w:1.2,loc:'Koramangala',st:'Pending'}];
let S=JSON.parse(localStorage.getItem(KEY)||'null')||{recs:seed()};
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const pointsFor=r=>r.st==='Recycled'?r.q*10+Math.round(r.w*5):0;
const kg=n=>(+n).toFixed(1);

// navigation
const titles={};document.querySelectorAll('#nav a').forEach(a=>titles[a.hash.slice(1)]=a.textContent.slice(3));
function route(){const id=titles[location.hash.slice(1)]?location.hash.slice(1):'dashboard';
 document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
 $('title').textContent=titles[id];$('side').classList.remove('open');render(id);}
addEventListener('hashchange',route);$('menu').onclick=()=>$('side').classList.toggle('open');

// fill selects
['clsItem','rcItem','rqItem','caItem'].forEach(id=>$(id).innerHTML=Object.entries(ITEMS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join(''));

// dashboard
function dash(){const R=S.recs,rec=R.filter(r=>r.st==='Recycled'),pen=R.filter(r=>r.st==='Pending');
 const tot=R.reduce((a,r)=>a+r.w,0),rw=rec.reduce((a,r)=>a+r.w,0),pts=rec.reduce((a,r)=>a+pointsFor(r),0);
 $('stats').innerHTML=[['Total e-waste recorded',kg(tot)+' kg'],['Items recycled',rec.reduce((a,r)=>a+r.q,0)],['Pending requests',pen.length],['Landfill diverted',kg(rw*.8)+' kg'],['CO₂e avoided (est.)',kg(rw*2)+' kg']].map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join('');
 const p=tot?Math.round(rw/tot*100):0;$('prog').style.width=p+'%';$('progTxt').textContent=p+'% of recorded e-waste (by weight) has been recycled.';
 $('pts').textContent=pts;const L=pts>=300?'Eco Champion':pts>=100?'Green Guardian':'Seedling';$('lvl').textContent=L;
 $('badges').innerHTML=[['First recycle',rec.length>=1],['100 points',pts>=100],['300 points',pts>=300],['5 requests',R.length>=5]].map(b=>`<span class="badge ${b[1]?'got':''}">${b[1]?'✔':'🔒'} ${b[0]}</span>`).join('');}

// classification
function cls(){const i=ITEMS[$('clsItem').value];$('clsOut').innerHTML=`<div class="res"><span class="tag">${i.cat}</span><span class="tag">≈ ${i.w} kg</span><p><b>Hazards:</b> ${i.h}</p></div>`;}
$('clsItem').onchange=cls;

// recommendation (rule-based)
$('rcGo').onclick=()=>{const k=$('rcItem').value,c=$('rcCond').value,a=+$('rcAge').value;let r,why;
 if(k==='battery'||c==='dead'){r='Recycle';why='Damaged or battery items cannot be safely reused; hand them to an authorised centre.';}
 else if(c==='major'){r=a<4?'Repair':'Recycle';why=a<4?'The device is fairly new, so a professional repair may be worthwhile.':'Repair costs usually exceed the value of an older device.';}
 else if(c==='minor'){r=a<7?'Repair':'Donate';why=a<7?'A minor fault is often cheap to fix, extending the life of the device.':'Fix it only if cheap; otherwise donate for parts or reuse.';}
 else{r=a<6?'Reuse / Donate':'Donate';why=a<6?'It works well: keep using it or pass it to someone who needs it.':'It still works; donating avoids early disposal.';}
 $('rcOut').innerHTML=`<div class="res"><span class="tag">${r}</span><p>${why}</p><p class="muted small">Rules: battery or dead → recycle; major fault → repair if under 4 years; minor fault → repair if under 7 years; working → reuse/donate.</p></div>`;};

// centres
let userPos=null;const hav=(a,b,c,d)=>{const t=x=>x*Math.PI/180,A=Math.sin(t(c-a)/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(t(d-b)/2)**2;return 12742*Math.asin(Math.sqrt(A));};
function centres(){const q=$('cSearch').value.toLowerCase();let L=CENTRES.filter(c=>(c.n+c.a).toLowerCase().includes(q)).map(c=>({...c,dist:userPos?hav(userPos.lat,userPos.lng,c.lat,c.lng):null}));
 if(userPos)L.sort((a,b)=>a.dist-b.dist);
 $('cList').innerHTML=L.map(c=>`<div class="centre"><b>${c.n}</b> <span class="tag">DEMO</span><br>${c.a}${c.dist!=null?` · ${c.dist.toFixed(1)} km away`:''}<br><span class="muted">Accepts: ${c.t}</span></div>`).join('')||'<p class="muted">No centres match. Try another area.</p>';}
$('cSearch').oninput=centres;
$('cLoc').onclick=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{userPos={lat:p.coords.latitude,lng:p.coords.longitude};centres();},()=>alert('Location blocked. Use the search box instead.')):alert('Geolocation is not supported.');

// request
$('rqDate').min=new Date().toISOString().slice(0,10);
$('rqForm').onsubmit=e=>{e.preventDefault();const k=$('rqItem').value,q=+$('rqQty').value;
 S.recs.push({id:Date.now(),d:$('rqDate').value,item:k,q,w:+(ITEMS[k].w*q).toFixed(2),loc:$('rqLoc').value,st:'Pending'});save();e.target.reset();$('rqQty').value=1;
 $('rqMsg').textContent='✔ Request recorded (simulated). Open History and mark it collected to earn points.';};

// calculator
function calc(){const k=$('caItem').value;if(document.activeElement.id==='caItem'||!$('caW').value)$('caW').value=ITEMS[k].w;
 const t=Math.max(0,$('caQty').value*$('caW').value);$('caOut').innerHTML=`<div class="res"><p>Total weight: <b>${kg(t)} kg</b></p><p>Diverted from landfill: <b>${kg(t*.8)} kg</b></p><p>CO₂e avoided: <b>${kg(t*2)} kg</b></p></div>`;}
['caItem','caQty','caW'].forEach(i=>$(i).oninput=calc);

// history
function hist(){$('hBody').innerHTML=[...S.recs].sort((a,b)=>b.d.localeCompare(a.d)).map(r=>`<tr><td>${r.d}</td><td>${ITEMS[r.item].n}</td><td>${r.q}</td><td>${kg(r.w)} kg</td><td>${r.loc.replace(/</g,'&lt;')}</td><td><span class="st ${r.st==='Recycled'?'done':''}">${r.st}</span></td><td>${r.st==='Pending'?`<button onclick="done(${r.id})">Mark collected</button> `:''}<button class="del" onclick="del(${r.id})">Delete</button></td></tr>`).join('')||'<tr><td colspan="7">No records yet. Submit a collection request.</td></tr>';}
window.done=id=>{S.recs.find(r=>r.id===id).st='Recycled';save();render('history');};
window.del=id=>{if(confirm('Delete this record?')){S.recs=S.recs.filter(r=>r.id!==id);save();render('history');}};
$('reset').onclick=()=>{if(confirm('Replace all records with sample data?')){S={recs:seed()};save();dash();}};

// charts
const ch={};function draw(id,cfg){ch[id]&&ch[id].destroy();ch[id]=new Chart($(id),cfg);}
function charts(){const cat={};S.recs.forEach(r=>cat[ITEMS[r.item].n]=(cat[ITEMS[r.item].n]||0)+r.w);
 const col=['#0b3d3a','#2fa866','#145a55','#7fd3a4','#9ad9c8','#d9f3e4'];
 draw('ch1',{type:'doughnut',data:{labels:Object.keys(cat),datasets:[{data:Object.values(cat).map(v=>+v.toFixed(2)),backgroundColor:col}]}});
 const rw=S.recs.filter(r=>r.st==='Recycled').reduce((a,r)=>a+r.w,0),pw=S.recs.filter(r=>r.st==='Pending').reduce((a,r)=>a+r.w,0);
 draw('ch2',{type:'bar',data:{labels:['Recycled','Pending'],datasets:[{label:'kg',data:[rw,pw],backgroundColor:['#2fa866','#e0a800']}]},options:{plugins:{legend:{display:false}}}});
 const m={};S.recs.forEach(r=>{const k=r.d.slice(0,7);m[k]=(m[k]||0)+r.q;});const ks=Object.keys(m).sort();
 draw('ch3',{type:'line',data:{labels:ks,datasets:[{label:'Items',data:ks.map(k=>m[k]),borderColor:'#2fa866',backgroundColor:'#2fa86633',fill:true,tension:.3}]}});}

function render(id){dash();if(id==='classify')cls();if(id==='centres')centres();if(id==='calc')calc();if(id==='history')hist();if(id==='analytics')charts();}
route();
