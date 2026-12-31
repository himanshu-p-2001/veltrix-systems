const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cart=load("vx_cart",[]), user=load("vx_user",null);
let wish=load("vx_wish",[]);
const PAGE=document.body.dataset.page;

// Illustrations (original artwork, brand logo ke bina)
function art(type,brand,opt){
 let h=0;for(const c of brand)h=(h*31+c.charCodeAt(0))%360;
 const a=`hsl(${h} 55% 42%)`,b=`hsl(${h} 60% 68%)`,d="#1d1f24",s="#c9cbd1";
 const R=(x,y,w,ht,f,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${r}" fill="${f}"/>`;
 const O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const T=(x,y,t,z=14,f="#fff")=>`<text x="${x}" y="${y}" font-family="Arial" font-weight="700" font-size="${z}" fill="${f}" text-anchor="middle">${esc(t)}</text>`;
 const screen=(x,y,w,ht)=>R(x,y,w,ht,d,9)+R(x+7,y+7,w-14,ht-14,a,3)+`<path d="M${x+7} ${y+ht-7}L${x+w*.55} ${y+7}H${x+w-7}V${y+ht*.45}Z" fill="${b}" opacity=".55"/>`;
 const keys=(x,y,n,m)=>{let o="";for(let j=0;j<m;j++)for(let i=0;i<n;i++)o+=R(x+i*15,y+j*14,12,11,"#f4f4f6",2);return o};
 let g="";
 if(type==="laptop")g=screen(85,45,230,150)+`<path d="M55 228L85 198H315L345 228Z" fill="${s}"/>`+R(55,228,290,9,"#9a9ca3",4)+R(170,207,60,13,"#aeb0b7",3);
 else if(type==="ram")g=R(50,105,300,85,"#1f6b45",4)+R(62,115,276,50,a)+[0,1,2,3,4,5,6,7].map(i=>R(70+i*34,168,22,16,d,2)).join("")+[...Array(36)].map((_,i)=>R(58+i*8,190,5,14,"#d9ab3c",1)).join("");
 else if(type==="ssd")g=R(100,55,200,200,d,14)+R(115,70,170,110,a,8)+T(200,222,"SATA SSD",18);
 else if(type==="hdd")g=R(110,40,180,230,s,14)+O(200,130,70,"#eef0f3")+O(200,130,18,"#8d9097")+`<path d="M262 215L212 148" stroke="#6b6e76" stroke-width="11" stroke-linecap="round"/>`+O(262,215,15,"#6b6e76")+R(130,232,140,24,a,4);
 else if(type==="nvme")g=R(40,120,320,70,"#153d2c",4)+R(75,130,90,50,d,4)+R(180,130,120,50,a,4)+[...Array(9)].map((_,i)=>R(42,126+i*7,16,4,"#d9ab3c",1)).join("")+O(350,155,7,"#d9ab3c");
 else if(type==="desktop"){ if(/Tiny/.test(opt))g=R(90,115,220,80,d,10)+R(105,130,90,8,a,3)+O(280,155,10,b)+R(105,165,20,12,s,2)+R(132,165,20,12,s,2);
   else if(/One/.test(opt))g=screen(70,45,260,170)+R(182,215,36,35,s)+R(140,248,120,12,s,5);
   else g=screen(45,65,200,135)+R(128,200,34,30,s)+R(95,228,100,10,s,4)+R(270,55,85,190,d,8)+O(312,85,11,b)+R(285,120,55,7,a,3)+R(285,135,55,7,a,3); }
 else if(type==="server"){ if(/Tower/.test(opt))g=R(135,35,130,240,d,10)+[0,1,2,3,4,5].map(i=>R(150,55+i*28,100,20,"#3a3d45",3)+O(238,65+i*28,4,b)).join("")+R(150,235,100,20,a,3);
   else g=[0,1,2].map(j=>R(45,75+j*55,310,45,d,5)+[0,1,2,3,4].map(i=>R(60+i*44,85+j*55,36,25,"#3a3d45",3)).join("")+O(300,97+j*55,5,b)+O(325,97+j*55,5,a)).join(""); }
 else if(type==="monitor")g=screen(60,45,280,175)+R(182,220,36,35,s)+R(135,252,130,11,d,5);
 else if(type==="gpu")g=R(45,90,310,125,d,10)+R(45,215,200,14,"#d9ab3c",2)+R(30,80,14,155,s,2)+[125,275].map(x=>O(x,152,52,a)+O(x,152,40,"#2b2e35")+[0,60,120].map(r=>`<ellipse cx="${x}" cy="152" rx="38" ry="9" fill="${b}" transform="rotate(${r} ${x} 152)"/>`).join("")+O(x,152,11,d)).join("");
 else if(type==="keyboard"){
   if(opt==="Mouse")g=R(150,60,100,190,d,50)+R(196,75,8,45,b,4)+R(155,140,90,3,a);
   else if(opt==="Charger")g=R(75,110,160,90,d,12)+`<path d="M235 155C330 155 280 250 345 240" stroke="${d}" stroke-width="9" fill="none"/>`+R(335,230,30,20,a,4);
   else if(opt==="Battery")g=R(55,120,290,75,d,10)+R(70,135,180,45,a,5)+R(345,140,14,35,s,3);
   else if(opt==="Laptop Bag")g=`<path d="M155 95V68H245V95" stroke="${d}" stroke-width="13" fill="none"/>`+R(80,90,240,175,a,20)+R(105,170,190,75,d,10);
   else if(opt==="Headset")g=`<path d="M115 170V145a85 85 0 01170 0v25" stroke="${d}" stroke-width="16" fill="none"/>`+R(90,150,50,85,a,22)+R(260,150,50,85,a,22);
   else if(opt==="Webcam")g=O(200,135,70,d)+O(200,135,42,a)+O(200,135,18,"#111")+O(215,120,7,b)+R(165,205,70,45,s,8);
   else g=R(35,105,260,100,d,10)+keys(48,118,16,5)+R(100,188,120,10,a,3)+(/Combo/.test(opt)?R(310,115,60,90,d,28)+R(337,125,6,24,b,3):""); }
 else if(type==="cctv"){ if(/DVR|NVR/.test(opt))g=R(55,115,290,80,d,8)+[0,1,2,3].map(i=>O(80+i*22,170,6,b)).join("")+R(210,135,110,12,a,3)+T(130,143,opt,20);
   else if(/Dome/.test(opt))g=R(100,80,200,35,s,8)+`<path d="M115 115a85 95 0 00170 0Z" fill="${d}"/>`+O(200,150,32,a)+O(200,150,13,"#111");
   else g=R(85,95,215,90,s,30)+R(280,105,45,70,d,8)+O(315,140,18,a)+`<path d="M160 185L135 240H95" stroke="${d}" stroke-width="16" fill="none"/>`; }
 else{ if(/Cable/.test(opt))g=[55,75,95].map(r=>`<circle cx="200" cy="145" r="${r}" fill="none" stroke="${a}" stroke-width="11"/>`).join("")+R(280,205,45,30,s,4);
   else g=(/Switch/.test(opt)?"":R(95,55,10,110,d,5)+R(295,55,10,110,d,5))+R(55,155,290,70,d,12)+[...Array(8)].map((_,i)=>R(80+i*30,180,20,18,/Switch/.test(opt)?s:a,3)).join(""); }
 return `<svg viewBox="0 0 400 300" role="img" aria-label="${esc(brand+" "+opt)}"><ellipse cx="200" cy="270" rx="150" ry="10" fill="#0000000f"/>${g}${T(200,292,brand,15,"#333")}</svg>`;
}
const ph=(cat,b,o)=>PHOTOS[`${cat}|${b}|${o}`];
function pic(cat,brand,opt){
 const p=ph(cat,brand,opt);
 return p?`<img src="${p.f[0]}" alt="${esc(brand+" "+opt)}" loading="lazy" decoding="async">${p.s?'<small class="sample">Sample photo</small>':""}`:art(C[cat].art,brand,opt);
}
const title=(cat,b,o)=>cat==="laptops"?`${b} Laptop, Core ${o}`:cat==="apple"?`Apple ${o}`:cat==="accessories"||cat==="cctv"||cat==="networking"?`${b} ${o}`:`${b} ${o} ${C[cat].name.replace(/s$/,"")}`;
const card=(cat,b,o)=>{const n=title(cat,b,o),k=esc([cat,b,o].join("|"));return `<article class="card"><button class="heart ${wish.includes([cat,b,o].join("|"))?"on":""}" data-wish="${k}" aria-label="Wishlist">♥</button><button class="pic" data-view="${k}" aria-label="${esc(n)} details">${pic(cat,b,o)}</button><div class="body"><button class="name" data-view="${k}">${esc(n)}</button><span class="mute">Price & stock: inquiry karein</span><div class="row"><button class="btn line" data-add="${esc(n)}">+ Cart</button><button class="btn wa" data-ask="${esc(n)}">Inquiry</button></div></div></article>`};
function view(k){
 const [cat,b,o]=k.split("|"),n=title(cat,b,o),p=ph(cat,b,o),d=$("#dlg");
 d.className="product";
 d.innerHTML=`<button class="close" id="x" aria-label="Close">✕</button><div class="big" id="big">${pic(cat,b,o)}</div>${p&&p.f.length>1?`<div class="thumbs">${p.f.map(f=>`<button data-img="${f}"><img src="${f}" alt="Photo"></button>`).join("")}</div>`:""}<div class="info"><h2>${esc(n)}</h2><dl><dt>Category</dt><dd>${C[cat].name}</dd><dt>Brand</dt><dd>${esc(b)}</dd><dt>${C[cat].label}</dt><dd>${esc(o)}</dd><dt>Price & stock</dt><dd>Inquiry par</dd></dl><p class="mute">Photo sirf dikhane ke liye hai. Model, rang aur specs inquiry par confirm karein.</p><div class="row"><button class="btn line" data-add="${esc(n)}">+ Cart</button><button class="btn wa" data-ask="${esc(n)}">WhatsApp / Email inquiry</button></div></div>`;
 d.showModal();d.scrollTop=0;$("#x").onclick=()=>d.close();
}
const NAV=[["index","Home"],...Object.keys(C).map(k=>[k,C[k].name]),["brands","Brands"],["contact","Contact"]];
const WA='<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 00-11 19.800L3 29l6.400-1.900A13 13 0 1016 3zm0 23.600c-2 0-3.900-.6-5.500-1.600l-.4-.2-3.800 1.100 1.100-3.700-.3-.4A10.700 10.700 0 1116 26.600zm6-8c-.3-.2-1.900-1-2.200-1.100-.3-.1-.5-.2-.7.2l-1 1.200c-.2.2-.4.2-.7.1-1.900-.9-3.200-2.300-4-3.700-.2-.4.200-.4.9-1.700.1-.2 0-.4 0-.6l-1-2.400c-.3-.6-.5-.5-.7-.6h-.6c-.2 0-.6.1-.9.4-.9 1-1.300 2.100-1.100 3.300.2 1.400 1 2.700 1.200 2.900.2.200 2.200 3.500 5.500 4.800 2.300.9 3.200 1 4.300.8.700-.1 1.900-.8 2.200-1.500.3-.8.3-1.400.2-1.500-.1-.2-.3-.3-.6-.4z"/></svg>';
function chrome(){
 document.body.insertAdjacentHTML("afterbegin",`<div class="strip"><div class="wrap">Phone / WhatsApp: 85914 65126 · Lamington Road, Mumbai</div></div><header><div class="wrap top"><a class="brand" href="index.html"><img src="img/logo.png" alt="VS logo"><span><b>VEL<em>TRIX</em></b><small>SYSTEMS INDIA</small></span></a><form id="find"><input id="q" placeholder="Search: dell i5, 16GB, mouse" aria-label="Search"><button>Search</button></form><a class="lnk desk" href="login.html">${user?"Hi, "+esc(user.name.split(" ")[0]):"Login"}</a><a class="lnk desk" href="cart.html#wishlist">♡ Wishlist</a><a class="lnk desk" href="cart.html">Cart <i class="cc"></i></a></div><nav><div class="wrap"><button id="allc" aria-expanded="false">☰ All Categories</button>${NAV.map(([k,n])=>`<a href="${k}.html" class="${k===PAGE?"on":""}">${n}</a>`).join("")}</div></nav><div id="menu" hidden><div class="wrap">${Object.entries(C).map(([k,c])=>`<a href="${k}.html">${c.name}</a>`).join("")}</div></div></header>`);
 $("#allc").onclick=e=>{const m=$("#menu");m.hidden=!m.hidden;e.target.setAttribute("aria-expanded",!m.hidden)};
 document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap cols"><div><b>Veltrix Systems India</b><br>Technology | Solutions | Growth<br>Proprietor: Vijesh Prajapati</div><div><b>Contact</b><br>Phone / WhatsApp: <a href="https://wa.me/${PHONE}" target="_blank">85914 65126</a><br>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></div><div><b>Location</b><br>${ADDRESS}<br><a href="${MAP}" target="_blank">Open in Google Maps</a></div></div></footer><a class="float" href="https://wa.me/${PHONE}" target="_blank" aria-label="WhatsApp par baat karein">${WA}</a><div class="tabbar"><a href="index.html">Home</a><a href="laptops.html">Laptops</a><a href="brands.html">Brands</a><a href="cart.html">Cart <i class="cc"></i></a><a href="login.html">${user?"Account":"Login"}</a></div><dialog id="dlg"></dialog>`);
 $("nav a.on")?.scrollIntoView({block:"nearest",inline:"center"});count();
}
const count=()=>document.querySelectorAll(".cc").forEach(e=>e.textContent=cart.reduce((n,i)=>n+i.q,0));

function ask(item){
 const d=$("#dlg");if(d.open)d.close();d.className="";
 d.innerHTML=`<form id="iq"><h2 style="margin-top:0">Inquiry</h2><p class="mute" style="white-space:pre-line">${esc(item)}</p><label for="in">Naam</label><input id="in" required value="${esc(user?.name||"")}"><label for="ip">Mobile number</label><input id="ip" required inputmode="tel" pattern="[0-9+ ]{10,15}" value="${esc(user?.phone||"")}"><label for="im">Message</label><textarea id="im" rows="3"></textarea><p class="row"><button class="btn wa" value="wa">WhatsApp pe bhejo</button><button class="btn alt" value="mail">Email karo</button><button type="button" class="btn line" id="x">Close</button></p><div id="out" class="mute"></div></form>`;
 d.showModal();$("#x").onclick=()=>d.close();
 $("#iq").onsubmit=e=>{e.preventDefault();
  const t=`Hello Veltrix Systems India,\nMujhe inquiry karni hai:\n${item}\nNaam: ${$("#in").value}\nMobile: ${$("#ip").value}\n${$("#im").value}`;
  const u=e.submitter.value==="wa"?`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`:`mailto:${EMAIL}?subject=${encodeURIComponent("Product inquiry")}&body=${encodeURIComponent(t)}`;
  $("#out").innerHTML=`<a class="btn" target="_blank" href="${esc(u)}">Yahan tap karke message send karein</a>`;
  window.open(u,"_blank");
 };
}

function catalog(){
 const c=C[PAGE], el=$("#main");
 let b="",o="",q="";
 try{const p=load("vx_filter",null);if(p&&p.page===PAGE){b=p.b||"";save("vx_filter",null)}}catch(e){}
 const chips=(arr,cur,k)=>`<div class="chips">${["",...arr].map(v=>`<button class="chip ${v===cur?"on":""}" data-${k}="${esc(v)}">${esc(v||"All")}</button>`).join("")}</div>`;
 function draw(){
  const items=[];for(const br of c.brands)for(const op of c.opts)if(has(PAGE,br,op)&&(!b||b===br)&&(!o||o===op))items.push([br,op]);
  const start=!b&&!o&&c.brands.length>1;
  el.innerHTML=`<h1>${c.name}</h1><div class="shop"><aside><h3>Brand</h3>${chips(c.brands,b,"b")}<h3>${c.label}</h3>${chips(c.opts.filter(x=>!b||has(PAGE,b,x)),o,"o")}</aside><section>${start?`<h2 style="margin-top:0">Brand chuniye</h2><div class="tiles">${c.brands.map(br=>`<div class="tile" tabindex="0" data-b="${esc(br)}"><div class="pic">${pic(PAGE,br,c.opts[0])}</div>${esc(br)}</div>`).join("")}</div><h2>Saare ${c.name}</h2>`:""}<p class="mute">${items.length} items${b?" · "+esc(b):""}${o?" · "+esc(o):""}</p><div class="grid">${items.map(([br,op])=>card(PAGE,br,op)).join("")}</div></section></div>`;
 }
 el.addEventListener("click",e=>{const t=e.target.closest("[data-b],[data-o]");if(!t)return;
  if("b" in t.dataset){b=t.dataset.b;if(o&&b&&!has(PAGE,b,o))o=""}else o=t.dataset.o;draw();});
 draw();
}
function home(){
 const img=(c,b,o)=>pic(c,b,o);
 const cats=Object.entries(C).map(([k,c])=>`<a href="${k}.html"><span>${img(k,c.brands[0],c.opts.find(o=>ph(k,c.brands[0],o))||c.opts[0])}</span>${c.name}</a>`).join("");
 const slides=[["laptops","Dell","i5 11th Gen","Laptops","i3 se i9, 8th se 12th Gen"],["monitors","Samsung","24 inch","Monitors","19 inch se 32 inch tak"],["graphics","Gigabyte","8GB","PC parts","RAM, SSD, NVMe aur Graphics Cards"]].map(([c,b,o,t,d],n)=>`<div class="slide s${n}"><div><h2>${t}</h2><p>${d}</p><a class="btn" href="${c}.html">Dekhein</a></div>${img(c,b,o)}</div>`).join("");
 const row=(t,list,link)=>`<div class="head"><h2>${t}</h2><a href="${link}">Sab dekhein →</a></div><div class="scroller">${list.map(x=>card(...x)).join("")}</div>`;
 $("#main").innerHTML=`<div class="circles">${cats}</div><div class="slider">${slides}</div>
 ${row("Best laptops",[["laptops","Dell","i5 11th Gen"],["laptops","HP","i5 10th Gen"],["laptops","Lenovo","i7 12th Gen"],["laptops","Asus","i3 12th Gen"],["laptops","Acer","i7 11th Gen"],["laptops","MSI","i5 11th Gen"]],"laptops.html")}
 ${row("PC upgrade",[["ram","Kingston","8GB"],["ssd","Samsung","256GB"],["nvme","Crucial","1TB"],["hdd","Seagate","1TB"],["graphics","Asus","6GB"],["ram","Crucial","16GB"]],"ram.html")}
 ${row("Accessories aur CCTV",[["accessories","Logitech","Mouse"],["accessories","HP","Keyboard"],["accessories","Lenovo","Laptop Bag"],["cctv","Hikvision","Dome Camera"],["networking","TP-Link","Router"],["accessories","Asus","Headset"]],"accessories.html")}
 <h2>Kaise order karein</h2><div class="cols steps"><div class="panel"><b>1. Product chuno</b><br>Brand aur size ke filter se dhundo.</div><div class="panel"><b>2. Inquiry bhejo</b><br>WhatsApp ya email par ek tap me.</div><div class="panel"><b>3. Confirm karo</b><br>Price, stock aur delivery hum batayenge.</div></div>
 <h2>Top brands</h2><div class="chips">${["Dell","HP","Lenovo","Asus","Acer","MSI","Apple","Samsung","Kingston","Crucial","Logitech","Hikvision"].map(b=>`<a class="chip" href="brands.html">${b}</a>`).join("")}</div>
 <div class="support"><div><h2>Madad chahiye?</h2><p>Trusted solutions, reliable support. Humse seedha baat karein.</p></div><button class="btn" data-ask="General inquiry">Inquiry bhejo</button></div>`;
 const sl=$(".slider");if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(()=>{const n=Math.round(sl.scrollLeft/sl.clientWidth);sl.scrollTo({left:((n+1)%sl.children.length)*(sl.clientWidth+12),behavior:"smooth"})},4000);
}
function search(){
 const q=(load("vx_q","")+"").toLowerCase().split(/\s+/).filter(Boolean),r=[];
 for(const [k,c] of Object.entries(C))for(const b of c.brands)for(const o of c.opts){const t=(title(k,b,o)+" "+c.name).toLowerCase();if(has(k,b,o)&&q.every(w=>t.includes(w)))r.push(card(k,b,o))}
 $("#main").innerHTML=`<h1>Search: ${esc(q.join(" "))}</h1><p class="mute">${r.length} items${r.length>120?" (pehle 120)":""}</p><div class="grid">${r.slice(0,120).join("")}</div>`;
}
function brands(){
 const all=[...new Set(Object.values(C).flatMap(c=>c.brands))];
 $("#main").innerHTML=`<h1>Brands aur accessories</h1><div class="cols">${all.map(b=>`<div class="panel"><h2 style="margin-top:0">${esc(b)}</h2><div class="chips">${Object.entries(C).filter(([k,c])=>c.brands.includes(b)).map(([k,c])=>`<a class="chip" href="${k}.html" data-go="${k}" data-br="${esc(b)}">${c.name}</a>`).join("")}</div>${C.accessories.brands.includes(b)?`<p class="mute">Accessories: ${C.accessories.opts.join(", ")}</p><button class="btn wa" data-ask="${esc(b)} accessories">Accessory inquiry</button>`:""}</div>`).join("")}</div>`;
}
function cartPage(){
 const el=$("#main"), text=()=>cart.map(i=>`${i.n} x ${i.q}`).join("\n");
 el.innerHTML=`<h1>Cart</h1>`+(cart.length?`<div class="panel">${cart.map((i,x)=>`<p class="row" style="align-items:center"><b style="flex:4;min-width:180px">${esc(i.n)}</b><button class="chip" data-q="${x},-1">−</button> ${i.q} <button class="chip" data-q="${x},1">+</button></p>`).join("")}<button class="btn wa" data-ask="${esc(text())}">Poore cart ki inquiry bhejo</button></div>`:`<div class="panel">Cart khali hai. <a href="laptops.html"><b>Products dekhein</b></a></div>`);
}
function wishList(){
 const l=wish.map(k=>k.split("|")).filter(([c])=>C[c]);
 $("#main").insertAdjacentHTML("beforeend",`<h2 id="wishlist">Wishlist</h2>${l.length?`<div class="grid">${l.map(x=>card(...x)).join("")}</div>`:`<div class="panel">Kisi product par ♥ dabao, wo yahan dikhega.</div>`}`);
}
function login(){
 $("#main").innerHTML=`<h1>${user?"Aapka account":"Login"}</h1><div class="panel" style="max-width:420px">${user?`<p><b>${esc(user.name)}</b><br>${esc(user.phone)}</p><button class="btn alt" id="lo">Logout</button>`:`<form id="lf"><label for="ln">Naam</label><input id="ln" required><label for="lp">Mobile number</label><input id="lp" required inputmode="tel" pattern="[0-9+ ]{10,15}"><p><button class="btn">Login</button></p></form><p class="mute">Ye details sirf aapke browser me save hoti hain, inquiry form bharne ke liye.</p>`}</div>`;
 if(user)$("#lo").onclick=()=>{save("vx_user",null);location.reload()};
 else $("#lf").onsubmit=e=>{e.preventDefault();user={name:$("#ln").value.trim(),phone:$("#lp").value.trim()};save("vx_user",user);location.href="index.html"};
}
function contact(){
 $("#main").innerHTML=`<h1>Contact aur location</h1><div class="cols"><div class="panel"><b>Vijesh Prajapati</b>, Proprietor<p>Phone / WhatsApp: 85914 65126<br>Email: ${EMAIL}<br>Website: www.veltrixsystemsindia.com</p><p>${ADDRESS}</p><a class="btn" target="_blank" href="${MAP}">Google Maps pe dekhein</a> <button class="btn wa" data-ask="General inquiry">Inquiry</button></div><div class="panel"><iframe title="Map" style="width:100%;height:300px;border:0" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent("Dreamland Cinema, Lamington Road, Grant Road, Mumbai 400004")}&output=embed"></iframe></div></div>`;
}
chrome();
(C[PAGE]?catalog:{index:home,brands,cart:()=>{cartPage();wishList()},login,contact,search}[PAGE])();
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-add],[data-ask],[data-q],[data-go],[data-view],[data-img],[data-wish]");if(!t)return;
 const d=t.dataset;
 if(d.wish){wish=wish.includes(d.wish)?wish.filter(x=>x!==d.wish):[...wish,d.wish];save("vx_wish",wish);t.classList.toggle("on")}
 else if(d.view)view(d.view);
 else if(d.img)$("#big").innerHTML=`<img src="${d.img}" alt="Product">`;
 else if(d.add){const i=cart.find(x=>x.n===d.add);i?i.q++:cart.push({n:d.add,q:1});save("vx_cart",cart);count();t.textContent="Added ✓"}
 else if(d.ask)ask(d.ask);
 else if(d.q){const [x,n]=d.q.split(",").map(Number);cart[x].q+=n;if(cart[x].q<1)cart.splice(x,1);save("vx_cart",cart);count();cartPage();wishList()}
 else if(d.go)save("vx_filter",{page:d.go,b:d.br});
});
$("#find").onsubmit=e=>{e.preventDefault();save("vx_q",$("#q").value);location.href="search.html"};
