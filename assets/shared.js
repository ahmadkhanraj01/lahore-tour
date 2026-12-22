/* Shared by index.html (the plan) and explore.html (more places).
   Load after assets/plan.js and assets/extra-places.js, at the end of <body>. */

/* ---------- categories ---------- */
const CATS={
  heritage:{label:'Heritage',color:'#5f7a8a'},
  museum:{label:'Museum',color:'#a07a2c'},
  shopping:{label:'Shopping',color:'#5f7f5a'},
  fun:{label:'Entertainment',color:'#7d6a8f'},
  park:{label:'Park',color:'#7a8a3a'},
  event:{label:'Ceremony',color:'#3f6f6a'},
  food:{label:'Food',color:'#b4492c'},
  hotel:{label:'Hotel break',color:'#7b7266'},
  base:{label:'Start',color:'#7b7266'}
};
const DAYS=window.DAYS||{};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catOf=c=>CATS[c]||{label:c?c[0].toUpperCase()+c.slice(1):'Place',color:'#7b7266'};
const dayInfo=d=>DAYS[d]||{title:'',summary:''};
const dayLabel=d=>`Day ${d}${dayInfo(d).title?' · '+dayInfo(d).title:''}`;
const tabLabel=d=>`Day ${d}${dayInfo(d).date?' · '+dayInfo(d).date:''}`;

function parseCSV(text){
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
    else if(c==='"')q=true;
    else if(c===','){row.push(cur);cur=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cur);cur='';rows.push(row);row=[]}
    else cur+=c;
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row)}
  const head=rows.shift().map(h=>h.trim().toLowerCase());
  return rows.filter(r=>r.some(x=>x.trim())).map(r=>Object.fromEntries(head.map((h,i)=>[h,(r[i]||'').trim()])));
}
// Turns plan CSV text into stop objects. Returns {places, skipped}.
function planPlaces(text){
  const out=[];let skipped=0;
  parseCSV(text.trim()).forEach((r,i)=>{
    const lat=parseFloat(r.lat),lng=parseFloat(r.lng);
    const ds=(r.days||r.day||'').split(/[|;\s]+/).map(Number).filter(n=>n>0);
    if(!r.name||!isFinite(lat)||!isFinite(lng)||!ds.length){skipped++;return}
    out.push({id:'p'+i,name:r.name,lat,lng,cat:(r.category||'').toLowerCase()||'place',start:toMin(r.start),end:toMin(r.end),summary:r.summary||'',about:r.about||'',photos:r.photos||'',folder:r.folder||'',days:ds,i});
  });
  return{places:out,skipped};
}
function toMin(s){
  const m=/^(\d{1,2}):(\d{2})\s*(am|pm)?$/i.exec((s||'').trim());if(!m)return null;
  let h=+m[1];const ap=(m[3]||'').toLowerCase();
  if(ap==='pm'&&h<12)h+=12;if(ap==='am'&&h===12)h=0;
  return h*60+ +m[2];
}
const toHHMM=min=>`${String(Math.floor(min/60)%24).padStart(2,'0')}:${String(min%60).padStart(2,'0')}`;
function parts(min){const h=Math.floor(min/60)%24;return{h12:h%12||12,mm:String(min%60).padStart(2,'0'),ap:h<12?'AM':'PM'}}
function fmt(min){const t=parts(min);return`${t.h12}:${t.mm} ${t.ap}`}
function fmtRange(a,b){
  if(a==null&&b==null)return'';
  if(b==null||a==null)return fmt(a??b);
  const x=parts(a),y=parts(b);
  return x.ap===y.ap?`${x.h12}:${x.mm}–${y.h12}:${y.mm} ${y.ap}`:`${fmt(a)}–${fmt(b)}`;
}

/* ---------- extra places and "my picks" (saved only in this browser) ---------- */
const EXTRA_PLACES=window.EXTRA_PLACES||[];
const extraById=id=>EXTRA_PLACES.find(x=>x.id===id);
const PICKS_KEY='lahore-tour:picks';
function getPicks(){
  try{
    const v=JSON.parse(localStorage.getItem(PICKS_KEY)||'[]');
    return Array.isArray(v)?v.filter(p=>p&&extraById(p.placeId)&&DAYS[p.day]&&toMin(p.start)!=null&&toMin(p.end)!=null):[];
  }catch{return[]}
}
function savePicks(list){try{localStorage.setItem(PICKS_KEY,JSON.stringify(list));return true}catch{return false}}
function addPick(pick){return savePicks(getPicks().filter(p=>p.placeId!==pick.placeId).concat([pick]))}
function removePick(placeId){return savePicks(getPicks().filter(p=>p.placeId!==placeId))}
function clearPicks(){return savePicks([])}
const pickFor=placeId=>getPicks().find(p=>p.placeId===placeId)||null;
function picksAsText(){
  const lines=getPicks().sort((a,b)=>a.day-b.day||toMin(a.start)-toMin(b.start))
    .map(p=>`Day ${p.day} (${dayInfo(p.day).date||''}) · ${fmtRange(toMin(p.start),toMin(p.end))} · ${extraById(p.placeId).name}`);
  return['My picks to add to the Lahore trip plan:',...lines].join('\n');
}

/* ---------- visit info shown in the photo panel ---------- */
// Keyed by the stop's photo folder. Each entry: title, note (optional), sections [{h, items:[text]}], link {href,label}.
// Items may use <b> and links.
const DETAILS={
  'army-museum':{
    title:'Visit info · Army Museum Lahore',
    note:'Our slot (Thu 31 Dec, 1:15–3:30 PM, last entry 4:00 PM) is inside winter hours. The group visit must be booked and confirmed by the museum beforehand.',
    sections:[
      {h:'Timings (winter: 16 Oct – 15 Apr)',items:[
        '<b>Open:</b> Tuesday to Sunday, 9:00 AM – 4:30 PM',
        '<b>No entry after 4:00 PM</b>',
        '<b>Closed:</b> Mondays, Eid-ul-Fitr, Eid-ul-Azha, Eid Milad-un-Nabi (PBUH) and 9th & 10th Muharram',
        'Summer (16 Apr – 15 Oct): 9:30 AM – 6:00 PM, no entry after 5:30 PM']},
      {h:'Booking a group visit',items:[
        'The group representative should read the museum\'s instructions before the visit',
        'Academic institutions can visit on all working days (Tuesday to Sunday)',
        'Submit the booking form on the museum website with the tentative visit date',
        'Mention the number of students and staff; a group must be <b>10 to 500</b> people',
        'Give the name and phone number of the coordinator',
        'The visit is final only after the <b>museum authorities confirm</b> it']},
      {h:'Tickets',items:[
        '<b>Students:</b> Rs. 100',
        '<b>Teachers & allied staff</b> (planned visits): concessionary Rs. 100',
        'Adult: Rs. 200 · Children under 12: Rs. 100 · Armed Forces: Rs. 100',
        'Extras, Rs. 100 each: MI-17 Helicopter, Cessna VIP Aircraft, Maj Aziz Bhatti Command Post',
        '<b>Package</b> (museum + command post + MI-17 + Cessna): Adults Rs. 400 · Children Rs. 300 · Armed Forces Rs. 200 · Armed Forces children Rs. 100',
        '<b>Jinnah Gallery:</b> free entry',
        'Free for senior citizens (above 65) · Wheelchair facility free']},
      {h:'Rules inside',items:[
        'No eatables inside the museum premises',
        'No flash photography and no video making']},
      {h:'Cafeteria (good for group lunch)',items:[
        'Cafeteria available inside the museum',
        'Advance booking: <a href="tel:+923341111124">0334-1111124</a>, then dial <b>#2</b>']},
      {h:'Contact',items:[
        '<b>Tel:</b> <a href="tel:+923341111124">+92 (0)334 1111124</a> (Tuesday to Sunday, 9:00 AM – 4:00 PM)',
        'Exhibitions & shows booking: same number, dial <b>#4</b>',
        '<b>Address:</b> Amjad Chaudhry Road, Saddar Town, Lahore Cantonment']}
    ],
    link:{href:'https://armymuseumlahore.pk/',label:'armymuseumlahore.pk (booking form) ↗'}
  }
};
// Price list for an extra place, in the same shape as DETAILS
function extraDetails(x){
  const prices=x.prices&&x.prices.length?x.prices.map(r=>`<b>${esc(r.label)}:</b> ${esc(r.value)}`):['Price not confirmed, check before going'];
  return{
    title:'Prices & info',
    note:x.priceNote||'',
    sections:[
      {h:`Prices (approx · checked ${x.checked||'Dec 2026'})`,items:prices},
      {h:'When',items:[x.hours&&`<b>Hours:</b> ${esc(x.hours)}`,x.duration&&`<b>Time needed:</b> about ${esc(fmtMins(x.duration))}`].filter(Boolean)},
      ...(x.tips&&x.tips.length?[{h:'Good to know',items:x.tips.map(esc)}]:[])
    ],
    link:x.source?{href:x.source.href,label:`Price source: ${x.source.label} ↗`}:null
  };
}
const fmtMins=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?' '+(m%60)+' min':''}`;
const detailsFor=p=>DETAILS[p.folder]||(p.extra?extraDetails(p.extra):null);
function renderDetails(p){
  const d=detailsFor(p),el=$('#galDetails');
  if(!d){el.hidden=true;el.innerHTML='';return}
  el.innerHTML=`<h4>${esc(d.title||'Visit info')}</h4>`+
    (d.note?`<p class="note">${esc(d.note)}</p>`:'')+
    (d.sections||[]).filter(sec=>sec.items.length).map(sec=>`<h5>${esc(sec.h)}</h5><ul>${sec.items.map(t=>`<li>${t}</li>`).join('')}</ul>`).join('')+
    (d.link?`<a class="site" href="${esc(d.link.href)}" target="_blank" rel="noopener">${esc(d.link.label)}</a>`:'');
  el.hidden=false;
}

/* ---------- photos ---------- */
const COMMONS='https://commons.wikimedia.org/w/api.php?';
const photoCache=new Map();
const stripTags=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent.replace(/\s+/g,' ').trim()};

async function commonsSearch(q){
  const u=COMMONS+new URLSearchParams({action:'query',format:'json',origin:'*',generator:'search',
    gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'12',prop:'imageinfo',
    iiprop:'url|size|mime|extmetadata',iiurlwidth:'1280',iiextmetadatafilter:'Artist|LicenseShortName'});
  const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),12000);
  const r=await fetch(u,{signal:ctrl.signal});clearTimeout(t);
  if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json();
  return Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).map(pg=>{
    const ii=pg.imageinfo?.[0];if(!ii||!/jpeg|png|webp/.test(ii.mime||''))return null;
    if(ii.width<640||ii.width<ii.height*0.6)return null; // skip small and very tall images
    const src=ii.thumburl||ii.url,md=ii.extmetadata||{};
    return{src,thumb:src.replace(/\/\d+px-/,'/240px-'),page:ii.descriptionurl,
      credit:[stripTags(md.Artist?.value),md.LicenseShortName?.value].filter(Boolean).join(' · ')};
  }).filter(Boolean);
}
// Your own pictures: photos/<folder>/1.jpg, 2.jpg, … (checked by loading them, so it also works when the page is opened as a file)
const PHOTO_EXTS=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP','']; // '' = file saved without an extension
const probe=src=>new Promise(res=>{const im=new Image();im.onload=()=>res(src);im.onerror=()=>res(null);im.src=src});
async function localPhotos(folder){
  const out=[];
  for(let n=1;n<=30;n++){
    const hits=await Promise.all(PHOTO_EXTS.map(e=>probe(`photos/${encodeURIComponent(folder)}/${n}${e?'.'+e:''}`)));
    const hit=hits.find(Boolean);if(!hit)break;
    const c=(window.PHOTO_CREDITS||{})[`${folder}/${n}`]||{}; // assets/photo-credits.js
    out.push({src:hit,thumb:hit,credit:c.credit||'',page:c.page||''});
  }
  return out;
}
async function getPhotos(p){
  if(p.folder){
    const key='local:'+p.folder;
    if(!photoCache.has(key))photoCache.set(key,localPhotos(p.folder));
    const local=await photoCache.get(key);
    if(local.length)return local;
  }
  const spec=p.photos||p.name+' Lahore';
  if(photoCache.has(spec))return photoCache.get(spec);
  const job=(async()=>{
    let list=[];
    const isImg=x=>/^(https?:|file:|data:image)/i.test(x)||/\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i.test(x);
    if(spec.split('|').every(x=>isImg(x.trim()))){
      return spec.split('|').map(u=>u.trim()).filter(Boolean).map(u=>({src:u,thumb:u,credit:'',page:u}));
    }
    let err=null;
    for(const q of spec.split(';').map(x=>x.trim()).filter(Boolean)){
      try{
        for(const x of await commonsSearch(q))if(!list.some(y=>y.src===x.src))list.push(x);
      }catch(e){err=e}
      if(list.length>=6)break;
    }
    if(!list.length&&err)throw err;
    return list.slice(0,10);
  })();
  photoCache.set(spec,job);
  job.catch(()=>photoCache.delete(spec)); // let a later click retry after a network error
  return job;
}

/* ---------- photo slider (right-side panel) ---------- */
const gal={list:[],i:0,token:0};
document.body.insertAdjacentHTML('beforeend',`
<aside id="gallery" aria-labelledby="galTitle" aria-hidden="true" tabindex="-1">
  <div class="gal-head">
    <div><div class="gal-meta" id="galMeta"></div><h3 id="galTitle"></h3></div>
    <button class="gal-close" id="galClose" type="button" aria-label="Close photos">×</button>
  </div>
  <div class="gal-stage" id="galStage">
    <div class="gal-track" id="galTrack"></div>
    <div class="gal-msg" id="galMsg" hidden></div>
    <button class="gal-nav prev" id="galPrev" type="button" aria-label="Previous photo">‹</button>
    <button class="gal-nav next" id="galNext" type="button" aria-label="Next photo">›</button>
    <div class="gal-count" id="galCount" hidden></div>
  </div>
  <div class="gal-thumbs" id="galThumbs"></div>
  <p class="gal-credit" id="galCredit"></p>
  <p class="gal-about" id="galAbout"></p>
  <div class="gal-details" id="galDetails" hidden></div>
</aside>`);

function galShow(i){
  const n=gal.list.length;if(!n)return;
  gal.i=(i+n)%n;
  $('#galTrack').style.transform=`translateX(${-gal.i*100}%)`;
  $('#galCount').textContent=`${gal.i+1} / ${n}`;
  document.querySelectorAll('#galThumbs button').forEach((b,k)=>{
    b.setAttribute('aria-current',String(k===gal.i));
    if(k===gal.i)b.scrollIntoView({block:'nearest',inline:'nearest'});
  });
  // load this slide and its neighbours
  [gal.i,gal.i+1,gal.i-1].forEach(k=>{const img=$('#galTrack').children[(k+n)%n]?.querySelector('img');if(img&&!img.src)img.src=img.dataset.src});
  const ph=gal.list[gal.i];
  $('#galCredit').innerHTML=ph.credit?`Photo: ${esc(ph.credit)} · <a href="${esc(ph.page)}" target="_blank" rel="noopener">Source ↗</a>${/CC BY 2\.0$/.test(ph.credit)?' · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">Licence ↗</a> · resized':''}`:'';
}
function galMsg(html){const m=$('#galMsg');m.innerHTML=html?`<div>${html}</div>`:'';m.hidden=!html}
// p: a place object (name, about, summary, photos, folder, extra); meta: the small line above the title
async function openGallery(p,meta){
  const token=++gal.token,dlg=$('#gallery');
  gal.list=[];gal.i=0;
  $('#galTitle').textContent=p.name;
  $('#galMeta').textContent=meta||'';
  $('#galAbout').textContent=p.about||p.summary||'';
  renderDetails(p);dlg.scrollTop=0;
  $('#galTrack').innerHTML='';$('#galThumbs').innerHTML='';$('#galCredit').textContent='';
  $('#galTrack').style.transform='';
  $('#galCount').hidden=$('#galPrev').hidden=$('#galNext').hidden=true;
  galMsg('Loading photos…');
  if(!dlg.classList.contains('open')){dlg.classList.add('open');dlg.setAttribute('aria-hidden','false');dlg.focus({preventScroll:true})}
  let list;
  try{list=await getPhotos(p)}
  catch(e){
    if(token!==gal.token)return;
    const q=encodeURIComponent((p.photos||p.name+' Lahore').split(/[;|]/)[0]);
    galMsg(`Could not load photos right now. Check your connection, or <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${q}">search for photos ↗</a>`);
    return;
  }
  if(token!==gal.token)return;
  if(!list.length){galMsg(`No photos yet. Add pictures named 1.jpg, 2.jpg … to <b>photos/${esc(p.folder||'…')}/</b>`);return}
  gal.list=list;galMsg('');
  $('#galTrack').innerHTML=list.map((ph,k)=>`<div class="gal-slide"><img data-src="${esc(ph.src)}" alt="${esc(p.name)}, photo ${k+1} of ${list.length}" draggable="false"></div>`).join('');
  $('#galThumbs').innerHTML=list.length>1?list.map((ph,k)=>`<button type="button" aria-label="Photo ${k+1}"><img src="${esc(ph.thumb)}" alt="" loading="lazy"></button>`).join(''):'';
  $('#galTrack').querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.alt='Photo could not be loaded'}));
  document.querySelectorAll('#galThumbs button').forEach((b,k)=>b.addEventListener('click',()=>galShow(k)));
  const many=list.length>1;
  $('#galCount').hidden=$('#galPrev').hidden=$('#galNext').hidden=!many;
  galShow(0);
}
function closeGallery(){const g=$('#gallery');if(!g.classList.contains('open'))return;g.classList.remove('open');g.setAttribute('aria-hidden','true');gal.token++}
$('#galPrev').addEventListener('click',()=>galShow(gal.i-1));
$('#galNext').addEventListener('click',()=>galShow(gal.i+1));
$('#galClose').addEventListener('click',closeGallery);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeGallery()});
$('#gallery').addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'){e.preventDefault();galShow(gal.i-1)}
  if(e.key==='ArrowRight'){e.preventDefault();galShow(gal.i+1)}
});
// swipe / drag
(()=>{
  const stage=$('#galStage'),track=$('#galTrack');let x0=null,dx=0;
  stage.addEventListener('pointerdown',e=>{if(gal.list.length<2||e.target.closest('button'))return;x0=e.clientX;dx=0;track.classList.add('drag');stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;track.style.transform=`translateX(calc(${-gal.i*100}% + ${dx}px))`});
  const end=()=>{if(x0==null)return;track.classList.remove('drag');const w=stage.clientWidth;x0=null;
    if(Math.abs(dx)>w*0.15)galShow(gal.i+(dx<0?1:-1));else galShow(gal.i)};
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
})();
