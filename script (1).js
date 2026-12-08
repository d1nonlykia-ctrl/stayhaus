const IC={
 door:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17"/><path d="M2 21h20"/><path d="M15 8h4a1 1 0 0 1 1 1v12"/><circle cx="11.5" cy="12.5" r=".8" fill="currentColor"/></svg>',
 people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.2a5 5 0 0 1 4.5 5.3"/></svg>',
 coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 8v8M9 8h4.2a2.2 2.2 0 0 1 0 4.4H9M8 12.4h5.2"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>'
};
const LOGO='<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a9bff"/><stop offset="1" stop-color="#1c5fe0"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M6.5 16.5L16 8l9.5 8.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 15v9h13v-9" fill="#fff" fill-opacity=".92"/><rect x="14" y="18.5" width="4" height="5.5" rx="1" fill="#1c5fe0"/></svg>';
const HERO='<svg class="hero" viewBox="0 0 260 130" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9bff" stop-opacity=".35"/><stop offset="1" stop-color="#3a9bff" stop-opacity="0"/></linearGradient><linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a9bff"/><stop offset="1" stop-color="#1c5fe0"/></linearGradient></defs><circle cx="205" cy="34" r="22" fill="#2ec4f1" fill-opacity=".35"/><circle cx="205" cy="34" r="12" fill="#2ec4f1" fill-opacity=".6"/><ellipse cx="55" cy="26" rx="26" ry="8" fill="#fff" fill-opacity=".8"/><ellipse cx="78" cy="21" rx="18" ry="7" fill="#fff" fill-opacity=".8"/><rect x="0" y="0" width="260" height="130" fill="url(#sky)"/><rect x="28" y="62" width="48" height="58" rx="4" fill="#9cc7ff"/><rect x="40" y="46" width="64" height="74" rx="5" fill="url(#b1)"/><rect x="108" y="70" width="52" height="50" rx="4" fill="#5aa8ff"/><rect x="164" y="54" width="58" height="66" rx="5" fill="#1c5fe0"/><g fill="#fff" fill-opacity=".85"><rect x="48" y="56" width="10" height="10" rx="2"/><rect x="66" y="56" width="10" height="10" rx="2"/><rect x="84" y="56" width="10" height="10" rx="2"/><rect x="48" y="74" width="10" height="10" rx="2"/><rect x="66" y="74" width="10" height="10" rx="2"/><rect x="84" y="74" width="10" height="10" rx="2"/><rect x="116" y="80" width="9" height="9" rx="2"/><rect x="132" y="80" width="9" height="9" rx="2"/><rect x="116" y="96" width="9" height="9" rx="2"/><rect x="132" y="96" width="9" height="9" rx="2"/><rect x="172" y="64" width="10" height="10" rx="2"/><rect x="190" y="64" width="10" height="10" rx="2"/><rect x="172" y="82" width="10" height="10" rx="2"/><rect x="190" y="82" width="10" height="10" rx="2"/></g><rect x="62" y="100" width="12" height="20" rx="2" fill="#0f3fa8"/><rect x="190" y="102" width="12" height="18" rx="2" fill="#0f3fa8"/><rect x="0" y="118" width="260" height="12" rx="3" fill="#0f3fa8" fill-opacity=".18"/></svg>';
const METHODS=["Cash","GCash","Maya","Bank transfer"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const peso=n=>"PHP "+Number(n).toLocaleString("en-US");
const cm=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")};
const empty=()=>({rooms:[],tenants:[],paid:{}});
let S={user:null,guest:false,data:null,month:cm(),tab:"overview",mode:"signin",armed:null};

/* storage (per-browser; every access guarded) */
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const getUsers=()=>{try{return JSON.parse(lsGet("tahanan_users")||"{}")}catch(e){return {}}};
const setUsers=u=>lsSet("tahanan_users",JSON.stringify(u));
const loadData=k=>{try{return Object.assign(empty(),JSON.parse(lsGet("tahanan_data_"+k)||"{}"))}catch(e){return empty()}};
const save=()=>{if(!S.guest)lsSet("tahanan_data_"+S.user,JSON.stringify(S.data))};

/* demo-grade password hashing: fine for learning, not for production */
async function hp(user,pw){
  const t="tahanan|"+user+"|"+pw;
  try{
    const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
  }catch(e){let h=5381;for(const c of t)h=((h<<5)+h+c.charCodeAt(0))>>>0;return "x"+h}
}

/* ---------- auth ---------- */
function authView(){
  const m=S.mode,two=m==="signin";
  const social=m==="google";
  const head=two?`<h2>Sign in</h2>`
    :`<button type="button" class="btn ghost small" data-act="mode" data-v="signin">Back</button>
      <h2 style="margin-top:14px">Continue with Google</h2>`;
  const fields=social?`<label for="u">Google email</label><input id="u" name="u" type="email" autocomplete="email" required>
      <p class="note">Demo sign-in: this email is not verified with Google.</p>`
    :`<label for="u">Username</label>
      <input id="u" name="u" autocomplete="username" required>
      <label for="pw">Password</label><input id="pw" name="pw" type="password" autocomplete="current-password" required>`;
  const btn=m==="signin"?"Sign in":"Continue";
  return `<div class="auth">${HERO}<div class="brand">${LOGO}Tahanan</div><p class="sub">Rooms, tenants and rent, all in one calm place.</p>
  <div class="card">${head}<form id="auth">${fields}<p class="msg" id="msg" role="alert"></p><button class="btn full">${btn}</button></form>
  ${two?`<div class="alt"><button class="btn ghost" data-act="mode" data-v="google">Google</button></div>
  <p class="note">Accounts are stored in this browser only.</p>`:""}</div></div>`;
}
async function doAuth(fd){
  const m=S.mode,users=getUsers(),pw=fd.get("pw")||"",raw=(fd.get("u")||"").trim();
  const err=t=>{$("msg").textContent=t};
  let key;
  if(m==="signin"){
    const u=raw.toLowerCase();
    if(!users[u]||users[u]!==await hp(u,pw))return err("Wrong username or password.");
    key=u;
  }else{
    const em=raw.toLowerCase();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return err("Enter a valid email address.");
    key=m+":"+em;
    if(users[key]&&users[key]!=="-")return err("That email is already used for a password account.");
    if(!users[key]){users[key]="-";setUsers(users)}
  }
  start(key,false);
}
function start(key,guest){
  S={...S,user:key,guest,data:guest?empty():loadData(key),month:cm(),tab:"overview",mode:"signin",armed:null};
  render();
}

/* ---------- helpers ---------- */
const room=id=>S.data.rooms.find(r=>r.id===id);
const tenantIn=id=>S.data.tenants.find(t=>t.room===id);
const nextId=a=>a.reduce((m,x)=>Math.max(m,x.id),0)+1;
const pk=(id)=>id+"|"+S.month;

/* ---------- main views ---------- */
function mainView(){
  const D=S.data,name=S.user.includes(":")?S.user.split(":")[1]:S.user;
  const tabs=[["overview","Overview & Rent",IC.chart],["manage","Rooms & Tenants",IC.home]];
  return `<div class="top"><div class="brand">${LOGO}Tahanan</div><div class="who"><span>${S.guest?"Guest (not saved)":esc(name)}</span>
  <button class="btn ghost small" data-act="signout">Sign out</button></div></div>
  <nav role="tablist">${tabs.map(([k,l,i])=>`<button role="tab" data-act="tab" data-v="${k}" aria-selected="${S.tab===k}">${i}${l}</button>`).join("")}</nav>
  ${S.tab==="manage"?rooms()+'<div style="height:14px"></div>'+tenants():overview()+'<div style="height:14px"></div>'+rent()}`;
}
const monthBar=()=>`<div class="monthbar"><label for="mo" style="margin:0">Month</label><input id="mo" type="month" value="${S.month}" data-act="month"></div>`;

function totals(){
  let got=0,due=0;
  for(const t of S.data.tenants){const r=room(t.room);if(!r)continue;(S.data.paid[pk(t.id)]?(got+=r.rate):(due+=r.rate))}
  return {got,due};
}
function overview(){
  const D=S.data,occ=D.rooms.filter(r=>tenantIn(r.id)).length,{got,due}=totals(),all=got+due;
  const unpaid=D.tenants.filter(t=>room(t.room)&&!D.paid[pk(t.id)]);
  return monthBar()+`<div class="stats">
  <div class="stat"><span class="ic">${IC.door}</span><b>${occ} / ${D.rooms.length}</b><small>Rooms occupied</small></div>
  <div class="stat"><span class="ic cyan">${IC.people}</span><b>${D.tenants.length}</b><small>Tenants</small></div>
  <div class="stat"><span class="ic">${IC.coin}</span><b>${peso(got)}</b><small>Collected</small></div>
  <div class="stat"><span class="ic warm">${IC.clock}</span><b>${peso(due)}</b><small>Still due</small></div></div>
  <div class="card"><h2>Rent for ${esc(S.month)}</h2>
  <div class="bar" role="img" aria-label="${all?Math.round(got/all*100):0}% collected"><i style="width:${all?got/all*100:0}%"></i></div>
  <p class="sub">${all?Math.round(got/all*100)+"% collected":"No rent to collect yet. Add rooms and tenants to begin."}</p>
  ${unpaid.length?`<div style="margin-top:12px">${unpaid.map(t=>`<div class="row"><div class="main"><b>${esc(t.name)}</b><small>${esc(room(t.room).name)}</small></div><span class="chip no">${peso(room(t.room).rate)} due</span></div>`).join("")}</div>`:""}
  </div>`;
}
function rooms(){
  const D=S.data;
  return `<div class="card"><h2>Add a room</h2><form id="roomf" class="form">
  <div><label for="rn">Room name</label><input id="rn" name="n" required></div>
  <div><label for="rr">Monthly rent (PHP)</label><input id="rr" name="r" type="number" min="0" max="10000000" step="1" required></div>
  <div><button class="btn full" style="margin-top:0">Add room</button></div></form><p class="msg" role="alert"></p></div>
  <div class="card" style="margin-top:14px"><h2>Rooms</h2>${D.rooms.length?D.rooms.map(r=>{const t=tenantIn(r.id);
  return `<div class="row"><div class="main"><b>${esc(r.name)}</b><small>${peso(r.rate)} a month</small></div>
  <span class="chip ${t?"ok":"no"}">${t?esc(t.name):"Vacant"}</span>${rm("room",r.id)}</div>`}).join(""):'<p class="empty">No rooms yet. Add your first room above.</p>'}</div>`;
}
function tenants(){
  const D=S.data,vac=D.rooms.filter(r=>!tenantIn(r.id));
  return `<div class="card"><h2>Add a tenant</h2>${vac.length?`<form id="tenf" class="form">
  <div><label for="tn">Name</label><input id="tn" name="n" required></div>
  <div><label for="tp">Phone (optional)</label><input id="tp" name="p" type="tel"></div>
  <div><label for="tr">Vacant room</label><select id="tr" name="r">${vac.map(r=>`<option value="${r.id}">${esc(r.name)} – ${peso(r.rate)}</option>`).join("")}</select></div>
  <div><button class="btn full" style="margin-top:0">Add tenant</button></div></form>`:'<p class="empty">No vacant rooms. Add a room first.</p>'}<p class="msg" role="alert"></p></div>
  <div class="card" style="margin-top:14px"><h2>Tenants</h2>${D.tenants.length?D.tenants.map(t=>{const r=room(t.room);
  return `<div class="row"><div class="main"><b>${esc(t.name)}</b><small>${t.phone?esc(t.phone):"No phone"}</small></div>
  <span class="chip ${r?"ok":"no"}">${r?esc(r.name):"No room"}</span>${rm("tenant",t.id)}</div>`}).join(""):'<p class="empty">No tenants yet. Add a tenant and assign a room.</p>'}</div>`;
}
function rent(){
  const D=S.data;
  if(!D.tenants.length)return `<div class="card"><p class="empty">Add tenants first to track their rent.</p></div>`;
  return `<div class="card"><h2>Mark payments</h2>${D.tenants.map(t=>{
  const r=room(t.room),p=D.paid[pk(t.id)];
  return `<div class="row"><div class="main"><b>${esc(t.name)}</b><small>${r?esc(r.name)+" · "+peso(r.rate):"No room"}</small></div>
  ${p?`<span class="chip ok">Paid (${esc(p)})</span><div class="acts"><button class="btn ghost small" data-act="unpay" data-v="${t.id}">Mark unpaid</button></div>`
  :`<div class="acts"><span class="chip no">Unpaid</span><select aria-label="Payment method" id="pm${t.id}">${METHODS.map(m=>`<option>${m}</option>`).join("")}</select>
  <button class="btn small" data-act="pay" data-v="${t.id}">Mark paid</button></div>`}</div>`}).join("")}</div>`;
}
const rm=(kind,id)=>{const k=kind+id,a=S.armed===k;
  return `<button class="btn danger small ${a?"armed":""}" data-act="remove" data-kind="${kind}" data-v="${id}">${a?"Tap again to remove":"Remove"}</button>`};

function render(){
  $("app").innerHTML=S.user?mainView():authView();
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b||b.tagName==="INPUT")return;
  const a=b.dataset.act,v=b.dataset.v,D=S.data;
  if(a==="mode"){S.mode=v;render();return}
  if(a==="signout"){S={...S,user:null,data:null,guest:false,mode:"signin",armed:null};render();return}
  if(a==="tab"){S.tab=v;S.armed=null;render();return}
  if(a==="pay"){const m=$("pm"+v).value;D.paid[pk(+v)]=m;save();render();return}
  if(a==="unpay"){delete D.paid[pk(+v)];save();render();return}
  if(a==="remove"){
    const k=b.dataset.kind+v;
    if(S.armed!==k){S.armed=k;render();return}
    const id=+v;S.armed=null;
    if(b.dataset.kind==="room"){D.tenants.forEach(t=>{if(t.room===id)t.room=0});D.rooms=D.rooms.filter(r=>r.id!==id)}
    else{D.tenants=D.tenants.filter(t=>t.id!==id);for(const k2 in D.paid)if(k2.split("|")[0]===String(id))delete D.paid[k2]}
    save();render();
  }
});
document.addEventListener("change",e=>{
  if(e.target.dataset.act==="month"&&/^\d{4}-\d{2}$/.test(e.target.value)){S.month=e.target.value;render()}
});
document.addEventListener("submit",e=>{
  e.preventDefault();const f=e.target,fd=new FormData(f),D=S.data;
  if(f.id==="auth")return doAuth(fd);
  const err=t=>{const m=f.parentElement.querySelector(".msg");if(m)m.textContent=t};
  if(f.id==="roomf"){
    const n=fd.get("n").trim(),r=parseInt(fd.get("r"),10);
    if(!n)return err("Name cannot be empty.");
    if(!(r>=0&&r<=10000000))return err("Enter a whole number from 0 to 10,000,000.");
    D.rooms.push({id:nextId(D.rooms),name:n,rate:r});save();render();
  }
  if(f.id==="tenf"){
    const n=fd.get("n").trim(),rid=+fd.get("r");
    if(!n)return err("Name cannot be empty.");
    if(tenantIn(rid))return err("Choose one of the vacant rooms listed.");
    D.tenants.push({id:nextId(D.tenants),name:n,phone:fd.get("p").trim(),room:rid});save();render();
  }
});
render();
