const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+n.toFixed(2);
// FOTOS DE PRODUCTOS: guarda tus fotos en la carpeta "img" junto a este archivo.
// Cada llavero muestra la foto de la lista FOTOS (mismo orden que los productos de abajo).
// Si la foto no existe todavía, se ve un cuadro rosado con la ruta esperada.
const img=p=>`<div class="ph-img"><span>📷 Tu foto aquí<small>${p.foto}</small></span><!-- --><img src="${p.foto}" alt="Llavero ${p.name}" loading="lazy" onerror="this.remove()"></div>`;

const CATS={flor:['Floristería','Un estante florido, tejido con cariño','🌸 🌷 🌿'],ani:['Animalitos','Un rinconcito de pradera con amiguitos','🐾 🌼 🍀'],fru:['Frutas','Frutitas dulces recién tejidas','🍓 🍒 🍉'],dul:['Dulces y Postres','Una pastelería en miniatura','🧁 🍩 🍦'],est:['Estrellitas y Fantasía','Cielo de lana para soñar despierta','✨ 🌙 ☁️']};
const SIZE={flor:'7 cm de alto',ani:'6 cm de alto',fru:'5 cm de alto',dul:'6 cm de alto',est:'6 cm de alto'};
const FOTOS=[
'img/rositarosadita.jpeg',      // Rosita Rosadita
'img/tulipanlila.jpeg',     // Tulipancito Lila
'img/girasolsol.jpeg',     // Girasolito Sol
'img/animalito-perrito.jpeg',// Perrito Canela
'img/animalito-pinguino.jpeg',// Pingüinito Copo
'img/animalito-bunnibun.jpeg',// Bunnibun
'img/animalito-gatito.jpeg', // Kitty Miau
'img/fruta-fresita.jpeg',    // Fresita Dulce
'img/fruta-cerecita.jpeg',   // Cerecita Doble
'img/fruta-sandia.jpeg',     // Sandía Chiquita
'img/dulce-cupcake.jpeg',    // Cupcakito Lila
'img/dulce-dona.jpeg',       // Donita Rosa
'img/dulce-helado.jpeg',     // Heladito Menta
'img/fantasia-estrella.jpeg',// Estrellita Fugaz
'img/fantasia-luna.jpeg',    // Lunita Mimosa
'img/fantasia-nube.jpeg'     // Nubecita Algodón
];
const P=[
['flor','Rosita Rosadita',6.5,'rose','Nació en un jardín donde siempre es primavera y repartió pétalos a todas las mariposas.'],
['flor','Tulipancito Lila',6,'tulip','Es tímido de día, pero cuando oye música abre todos sus pétalos para bailar.'],
['flor','Girasolito Sol',6.5,'sun','Se despierta antes que el sol para guardarle un buen lugar en el cielo.'],
['ani','Perrito Canela',7,'dog','Cuida tu llave como si fuera su huesito favorito y mueve las orejas cuando llegas a casa.'],
['ani','Pingüinito Copo',7,'peng','Llegó deslizándose desde un iglú de algodón y ahora vive en tu llavero.'],
['ani','Bunnibun',7.5,'bunny','Es la hermanita menor de nuestra mascota y colecciona lacitos morados.'],
['ani','Kitty Miau',7,'cat','Duerme siete siestas al día y en las demás vigila tus llaves.'],
['fru','Fresita Dulce',5.5,'straw','Se puso su vestido rojo para la fiesta del té y no quiere quitárselo.'],
['fru','Cerecita Doble',5.5,'cherry','Siempre va de la mano con su gemela, aunque cada una tenga su carácter.'],
['fru','Sandía Chiquita',5.5,'melon','Guarda el verano entero en una sonrisa, y cada semillita es un secreto.'],
['dul','Cupcakito Lila',6,'cup','Fue horneado con ternura a fuego lento y decorado con una cereza sorpresa.'],
['dul','Donita Rosa',6,'donut','Rueda por la mesa buscando a alguien que le dé un abrazo con chispitas.'],
['dul','Heladito Menta',6.5,'ice','Nunca se derrite, porque está hecho de pura lana calentita.'],
['est','Estrellita Fugaz',5.5,'star','Se cayó del cielo a propósito para conceder deseos pequeñitos.'],
['est','Lunita Mimosa',6,'moon','Cuida los sueños de la noche y por la mañana se esconde en tu bolsillo.'],
['est','Nubecita Algodón',5.5,'cloud','Flota cerquita para que nunca te falte un poquito de calma.']
].map((p,i)=>({id:i,cat:p[0],name:p[1],price:p[2],kind:p[3],story:p[4],foto:FOTOS[i]}));
const EXTRAS=[['Mini carta con mensaje',1.5],['Lacito de estambre',1],['Dije de estrellita',.75],['Empaque especial (cajita eco)',2]];
const VARS=[['Color original',0],['Tonos lila',.5],['Tonos menta',.5],['Tonos duraznito',.5]];
const NAMEFEE=1;

let filter='all',ci=0,cur=null,sel={},cart=[],step='cart',cust={},pay='online',errs=[],order=null;
const FEAT=[2,5,7,10,13,3];

function card(p){return `<article class="card" style="--i:${p.id%5}"><div class="awn"></div>${img(p)}<h3>${p.name}</h3><p class="pr">${money(p.price)}</p><button class="btn alt sm" data-d="${p.id}">ver detalles</button></article>`}
function renderCat(){
 $('#chips').innerHTML=[['all','Todas las secciones'],...Object.entries(CATS).map(([k,v])=>[k,v[0]])].map(([k,l])=>`<button class="chip${k===filter?' on':''}" data-f="${k}" aria-pressed="${k===filter}">${l}</button>`).join('');
 $('#secs').innerHTML=Object.entries(CATS).filter(([k])=>filter==='all'||k===filter).map(([k,v])=>`<section class="sec ${k}" id="s-${k}"><span class="deco" aria-hidden="true">${v[2]}</span><h2>${v[0]}</h2><p class="tag">${v[1]}</p><div class="grid">${P.filter(p=>p.cat===k).map(card).join('')}</div></section>`).join('');
}
function renderCar(){
 const p=P[FEAT[ci]];
 $('#slide').innerHTML=`<div>${img(p)}</div><div><span class="pill">${CATS[p.cat][0]}</span><h3>${p.name}</h3><p>${p.story}</p><p class="pr">${money(p.price)}</p><button class="btn" data-d="${p.id}">ver detalles</button></div>`;
 $('#dots').innerHTML=FEAT.map((_,i)=>`<button class="dot${i===ci?' on':''}" data-c="${i}" aria-label="Tejido ${i+1}"></button>`).join('');
}
const unit=()=>cur.price+sel.ex.reduce((a,i)=>a+EXTRAS[i][1],0)+VARS[sel.v][1]+(sel.t.trim()?NAMEFEE:0);
const upd=()=>{$('#tot').textContent=money(unit()*sel.q)};
function openD(id){
 cur=P[id];sel={ex:[],v:0,t:'',q:1};
 $('#md').innerHTML=`<button class="btn ghost sm x" data-close aria-label="Cerrar">✕</button><div class="mgrid"><div>${img(cur)}</div><div><span class="pill">${CATS[cur.cat][0]}</span><h2>${cur.name}</h2><p class="pr">Precio base: ${money(cur.price)}</p><p>${cur.story}</p><ul class="det"><li>Tamaño aproximado: ${SIZE[cur.cat]}</li><li>Material: trapillo ecológico de ropa reciclada</li><li>Confección: tejido a crochet a mano, con argolla metálica y puntadas bien apretaditas</li></ul></div></div>
 <h3>Hazlo tuyo</h3>${EXTRAS.map((e,i)=>`<label class="opt"><span><input type="checkbox" data-ex="${i}"> ${e[0]}</span><b>+${money(e[1])}</b></label>`).join('')}
 <label class="fld">Color o variante<select class="in" id="var">${VARS.map((v,i)=>`<option value="${i}">${v[0]}${v[1]?' (+'+money(v[1])+')':''}</option>`).join('')}</select></label>
 <label class="fld">Nombre, inicial o detalle extra (+${money(NAMEFEE)})<input class="in" id="txt" maxlength="24" placeholder="Ej.: Ana, una M, un corazoncito"></label>
 <div class="buy"><div class="qty"><button class="btn ghost sm" data-q="-1" aria-label="Menos">−</button><span id="qn">1</span><button class="btn ghost sm" data-q="1" aria-label="Más">+</button></div><div>Total: <b id="tot"></b></div><button class="btn" id="add">Agregar al carrito</button></div>`;
 upd();show('#ov-d');
}
function addCart(){
 cart.push({pid:cur.id,ex:sel.ex.map(i=>EXTRAS[i][0]),v:VARS[sel.v][0],t:sel.t.trim(),unit:unit(),q:sel.q});
 closeAll();refresh();toast('¡Agregado al carrito! 🧶');
}
const total=()=>cart.reduce((a,i)=>a+i.unit*i.q,0);
const desc=i=>[i.v,...i.ex,i.t?'Detalle: “'+esc(i.t)+'”':''].filter(Boolean).join(', ');
function drawC(){
 let h=`<button class="btn ghost sm x" data-close aria-label="Cerrar">✕</button><h2>${step==='fin'?'¡Pedido listo! 🎉':'Tu carrito'}</h2>`;
 if(step==='cart'){
  h+=`<p class="note">🧪 Esto es un <b>prototipo</b>: no se realizan cobros ni transacciones reales.</p>`;
  if(!cart.length)h+=`<p>Tu carrito está vacío. Elige un llavero para llenarlo de ternura.</p><button class="btn" data-close>Seguir mirando</button>`;
  else h+=cart.map((it,n)=>`<div class="line">${img(P[it.pid])}<div><b>${P[it.pid].name}</b><small>${desc(it)}</small><small>${money(it.unit)} c/u</small><span class="qty"><button class="btn ghost sm" data-cq="${n}:-1" aria-label="Menos">−</button>${it.q}<button class="btn ghost sm" data-cq="${n}:1" aria-label="Más">+</button> <button class="btn ghost sm" data-rm="${n}">Quitar</button></span></div><b>${money(it.unit*it.q)}</b></div>`).join('')+`<p class="tot">Subtotal: ${money(total())}<br>Total: ${money(total())}</p><p><small>El envío se coordina contigo después del pedido.</small></p><div style="text-align:right"><button class="btn" data-step="datos">Continuar con mis datos</button></div>`;
 }
 if(step==='datos'){
  h+=`<p class="note">Paso 1 de 2: cuéntanos quién recibe el pedido.</p>${errs.map(e=>`<p class="err">${e}</p>`).join('')}`+[['name','Nombre completo'],['ced','Número de cédula'],['con','Contacto (teléfono o correo)'],['dir','Dirección o referencia de entrega']].map(([k,l])=>`<label class="fld">${l}<input class="in" data-cu="${k}" value="${esc(cust[k]||'')}" ${k==='ced'?'inputmode="numeric" maxlength="10"':''}></label>`).join('')+`<div class="buy"><button class="btn ghost" data-step="cart">Volver</button><button class="btn" data-step="pago">Elegir método de pago</button></div>`;
 }
 if(step==='pago'){
  h+=`<p class="note">Paso 2 de 2: método de pago. Total a pagar: <b>${money(total())}</b></p><label class="opt"><span><input type="radio" name="pay" value="online" ${pay==='online'?'checked':''}> Pago en línea (simulado)</span></label><label class="opt"><span><input type="radio" name="pay" value="cash" ${pay==='cash'?'checked':''}> Pago en efectivo / presencial</span></label>`+(pay==='online'?`<div class="fakepay"><b>Panel de pago de prueba</b><input class="in" value="4242 4242 4242 4242" aria-label="Tarjeta de prueba"><div class="two"><input class="in" value="12/30" aria-label="Vencimiento"><input class="in" value="123" aria-label="CVV"></div><small>Datos ficticios. No escribas tarjetas reales.</small></div>`:`<p class="note">Pagarás en efectivo al recibir o retirar tu pedido. Te contactaremos para coordinar.</p>`)+`<div class="buy"><button class="btn ghost" data-step="datos">Volver</button><button class="btn" data-step="fin">Confirmar pedido</button></div>`;
 }
 if(step==='fin'){
  const o=order,c=o.cust;
  h+=`<div class="rcpt"><p><b>Comprobante simulado ${o.no}</b><br>${o.date}</p>${o.items.map(i=>`<div class="line"><span></span><div><b>${P[i.pid].name}</b> × ${i.q}<small>${desc(i)}</small></div><b>${money(i.unit*i.q)}</b></div>`).join('')}<p class="tot">Total: ${money(o.total)}</p><p><b>Cliente:</b> ${esc(c.name)}<br><b>Cédula:</b> ******${esc(c.ced.slice(-4))}<br><b>Contacto:</b> ${esc(c.con)}<br><b>Entrega:</b> ${esc(c.dir)}<br><b>Pago:</b> ${o.pay==='online'?'En línea (simulado)':'Efectivo / presencial'}<br><b>Estado:</b> Pedido simulado, sin cobro real</p></div><p>¡Gracias por darle una segunda vida a la ropa! 🌿</p><button class="btn" data-close>Volver a la tienda</button>`;
 }
 $('#mc').innerHTML=h;
}
function go(s){
 errs=[];
 if(s==='pago'){
  const c=cust;
  if((c.name||'').trim().length<3)errs.push('Escribe tu nombre completo.');
  if(!/^\d{10}$/.test((c.ced||'').trim()))errs.push('La cédula debe tener 10 números.');
  if((c.con||'').trim().length<7)errs.push('Agrega un teléfono o correo de contacto.');
  if((c.dir||'').trim().length<6)errs.push('Agrega tu dirección o una referencia de entrega.');
  if(errs.length)s='datos';
 }
 if(s==='fin'){order={no:'LP-'+(1000+Math.floor(Math.random()*9000)),date:new Date().toLocaleString('es-EC'),items:cart.map(i=>({...i})),total:total(),cust:{...cust},pay};cart=[];refresh(true)}
 step=s;drawC();$('#mc').scrollTop=0;
}
function refresh(skip){
 const c=$('#cnt'),n=cart.reduce((a,i)=>a+i.q,0),up=n>+c.textContent;c.textContent=n;
 if(up){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
 if(!skip&&$('#ov-c').classList.contains('show'))drawC();
}
function show(id){$(id).classList.remove('out');$(id).classList.add('show');document.body.style.overflow='hidden'}
function closeAll(){document.querySelectorAll('.ov.show').forEach(o=>{o.classList.add('out');setTimeout(()=>{if(o.classList.contains('out'))o.classList.remove('show','out')},220)});document.body.style.overflow='';if(step==='fin')step='cart'}
function openCart(){if(step!=='fin')step='cart';drawC();show('#ov-c')}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}

document.addEventListener('click',e=>{
 const g=s=>e.target.closest(s);let b;
 if(b=g('[data-d]'))return openD(+b.dataset.d);
 if(b=g('[data-f]')){filter=b.dataset.f;return renderCat()}
 if(b=g('[data-c]')){ci=+b.dataset.c;return renderCar()}
 if(b=g('[data-nav]')){ci=(ci+FEAT.length+ +b.dataset.nav)%FEAT.length;return renderCar()}
 if(b=g('[data-q]')){sel.q=Math.max(1,Math.min(20,sel.q+ +b.dataset.q));$('#qn').textContent=sel.q;return upd()}
 if(b=g('[data-hnav]'))return hgo(hi+ +b.dataset.hnav);
 if(b=g('[data-hc]'))return hgo(+b.dataset.hc);
 if(g('#add'))return addCart();
 if(g('[data-close]')||e.target.classList.contains('ov'))return closeAll();
 if(g('[data-open]'))return openCart();
 if(b=g('[data-cq]')){const[n,d]=b.dataset.cq.split(':').map(Number);cart[n].q=Math.max(1,Math.min(20,cart[n].q+d));return refresh()}
 if(b=g('[data-rm]')){cart.splice(+b.dataset.rm,1);return refresh()}
 if(b=g('[data-step]'))return go(b.dataset.step);
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset.ex!==undefined){const i=+t.dataset.ex;sel.ex=t.checked?[...sel.ex,i]:sel.ex.filter(x=>x!==i);upd()}
 else if(t.id==='var'){sel.v=+t.value;upd()}
 else if(t.name==='pay'){pay=t.value;drawC()}
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='txt'){sel.t=t.value;upd()}
 else if(t.dataset.cu)cust[t.dataset.cu]=t.value;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
let sx=0;const sl=$('#slide');
sl.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
sl.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){ci=(ci+FEAT.length+(d<0?1:-1))%FEAT.length;renderCar()}});
let hi=0;const HN=document.querySelectorAll('.hslide').length;
function hgo(i){hi=(i+HN)%HN;$('#htrack').style.transform=`translateX(-${hi*100}%)`;$('#hdots').innerHTML=Array.from({length:HN},(_,k)=>`<button class="dot${k===hi?' on':''}" data-hc="${k}" aria-label="Foto ${k+1}"></button>`).join('')}
// DESPLAZAMIENTO SUAVE en enlaces internos (menú, botones del hero, secciones del catálogo)
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 e.preventDefault();
 const f=a.dataset.f,id=f&&f!=='all'?'s-'+f:a.getAttribute('href').slice(1),
  reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 requestAnimationFrame(()=>{const t=document.getElementById(id);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});
});
hgo(0);renderCat();renderCar();
