/* ====== تنظیمات: برای اتصال به SQL Server آدرس API را اینجا بگذارید ====== */
const CONFIG={API_URL:'',CURRENCY:'تومان'}; // مثال: 'https://charmpersian.com/api'
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>Number(n).toLocaleString('fa-IR'),R=window.ROOT||'';
const IM=u=>/^(data:|https?:|\/)/.test(u)?u:R+u;
const plink=p=>R+'products/'+((CONFIG.API_URL||p.id<=(window.STATIC_MAX||0))?'p'+p.id+'.html':'_template.html?pid='+p.id);
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
/* با هر تغییر در products.js این عدد را عوض کنید تا داده‌ی قدیمی ذخیره‌شده در مرورگر پاک شود */
const DATA_VER='2026-12-07-colors';try{if(LS.get('data_ver','')!==DATA_VER){localStorage.removeItem('adm_products');LS.set('data_ver',DATA_VER)}}catch(e){}
/* قیمت نهایی بعد از تخفیف (گرد به هزار تومان) — همین فرمول در سرور هم استفاده می‌شود */
const eff=p=>{const d=+p.discount||0;return d>0?Math.floor((p.price*(100-d)+50000)/100000)*1000:p.price};
const pcode=p=>String(p.id).padStart(2,'0');
const J=async(u,o)=>{const r=await fetch(CONFIG.API_URL+u,o);if(!r.ok){let m=r.status==401?'نام کاربری یا رمز عبور نادرست است':'خطا در ارتباط با سرور';try{m=(await r.json()).error||m}catch(e){}throw new Error(m)}return r.json()};
const jp=(u,m,b)=>J(u,{method:m,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
/* لایه داده: اگر API_URL پر شد، از سرور می‌خواند؛ وگرنه از products.js و حافظه مرورگر */
const DB={
 async products(){return CONFIG.API_URL?J('/products'):LS.get('adm_products',window.PRODUCTS)},
 async saveOrder(o){
  if(CONFIG.API_URL){const r=await jp('/orders','POST',o);await fetch(CONFIG.API_URL+'/orders/'+r.code+'/pay-demo',{method:'POST'});return r}
  const L=LS.get('adm_products',null)||JSON.parse(JSON.stringify(window.PRODUCTS));
  for(const i of o.items){const p=L.find(x=>x.id==i.id);if(!p||p.soon)throw new Error('این محصول در حال حاضر قابل خرید نیست');if(p.stock<i.q)throw new Error('موجودی «'+p.name+'» کافی نیست (موجودی: '+fa(p.stock)+')')}
  let total=0;o.items=o.items.map(i=>{const p=L.find(x=>x.id==i.id);p.stock-=i.q;const price=eff(p);total+=price*i.q;return{id:i.id,c:i.c,q:i.q,price,name:p.name,color:(p.colors[i.c]||{}).name||''}});
  o.total=total;
  /* کد یکتای مشتری بر اساس موبایل برای گزارش‌گیری روزانه/ماهانه/سالانه */
  const custMap=LS.get('custMap',{});
  if(!custMap[o.phone]){const n=Object.keys(custMap).length+1;custMap[o.phone]='C'+String(n).padStart(3,'0');LS.set('custMap',custMap)}
  o.customerCode=custMap[o.phone];
  LS.set('adm_products',L);const a=LS.get('orders',[]);a.unshift(o);LS.set('orders',a);return{code:o.id,total,customerCode:o.customerCode}},
 async reviews(id){return CONFIG.API_URL?J('/reviews?productId='+id):LS.get('rv'+id,[])},
 async addReview(id,r){if(CONFIG.API_URL){await jp('/reviews','POST',{productId:id,name:r.n,stars:r.s,text:r.t});return false}const a=LS.get('rv'+id,[]);a.unshift(r);LS.set('rv'+id,a);return true}
};
let PL=[];
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
const cart={get:()=>LS.get('cart',[]),add(id,c,q){const a=this.get(),x=a.find(i=>i.id==id&&i.c==c);x?x.q+=q:a.push({id,c,q});LS.set('cart',a);badge()},
 rm(i){const a=this.get();a.splice(i,1);LS.set('cart',a);badge()},dec(id,c){const a=this.get(),k=a.findIndex(i=>i.id==id&&i.c==c);if(k<0)return;a[k].q--;if(a[k].q<1)a.splice(k,1);LS.set('cart',a);badge()},qty(id,c){const x=this.get().find(i=>i.id==id&&i.c==c);return x?x.q:0},of(id){return this.get().filter(i=>i.id==id).reduce((s,i)=>s+i.q,0)},chg(i,d){const a=this.get();if(!a[i])return;a[i].q=Math.min(20,a[i].q+d);if(a[i].q<1)a.splice(i,1);LS.set('cart',a);badge()},clear(){LS.set('cart',[]);badge()}};
function bump(){const e=$('.cartb');if(!e)return;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function syncCard(c){const id=+c.dataset.id,ci=+(c.dataset.ci||0),q=cart.qty(id,ci),btn=c.querySelector('.btn-cart'),box=c.querySelector('.qtybox'),qn=c.querySelector('.qn');
 if(btn&&box){if(q>0){btn.setAttribute('hidden','');btn.style.display='none';box.removeAttribute('hidden');box.style.display='inline-flex';if(qn)qn.textContent=fa(q)}else{btn.removeAttribute('hidden');btn.style.display='';box.setAttribute('hidden','');box.style.display='none'}}
 else if(qn){const b=c.querySelector('.add');if(b)qn.textContent=fa(cart.qty(+b.dataset.id,ci))}}
function syncAll(){$$('.card').forEach(syncCard)}
function badge(){const n=cart.get().reduce((s,i)=>s+i.q,0);$$('.cb').forEach(e=>e.textContent=fa(n));syncAll()}
const priceHtml=p=>{const d=+p.discount||0;return d>0?`<div class="pr"><s>${fa(p.price)}</s> <span class="np">${fa(eff(p))}</span> <small>${CONFIG.CURRENCY}</small></div>`:`<div class="pr">${fa(p.price)} ${CONFIG.CURRENCY}</div>`};
function card(p){const c=p.colors[0],sn=p.soon,d=+p.discount||0,L=plink(p),out=!sn&&p.stock<=0;
 const ctl=sn?'<span class="sn">به زودی</span>':out?'<span class="sn out">ناموجود</span>':`<div class="cartctl"><button type="button" class="add btn-cart" data-id="${p.id}" title="افزودن به سبد خرید" aria-label="افزودن به سبد خرید">🛒 افزودن</button><div class="qtybox" hidden><button type="button" class="rmv" data-id="${p.id}" title="کم کردن از سبد" aria-label="کم کردن">−</button><b class="qn">۰</b><button type="button" class="add inc" data-id="${p.id}" title="افزودن بیشتر" aria-label="افزودن بیشتر">＋</button></div></div>`;
 return `<div class="card${sn?' soonc':''}" data-id="${p.id}"><a href="${L}"><div class="im"><img src="${IM(c.img)}" alt="${p.name}" loading="lazy">${sn?'<span class="soon">به زودی</span>':''}</div></a><div class="b"><h3><a href="${L}">${p.name}</a></h3><div class="stars">${stars(p.rating)} <small>(${fa(p.votes)})</small></div><div class="sw">${p.colors.map((x,i)=>`<i class="${i?'':'on'}" style="background:${x.hex}" title="${x.name}" data-i="${i}"></i>`).join('')}</div><div class="prow">${priceHtml(p)}${ctl}</div></div></div>`}
function bindSw(root,list){PL=list;$$('.sw i',root).forEach(i=>i.onclick=e=>{const c=i.closest('.card'),p=list.find(x=>x.id==+c.dataset.id);c.querySelector('img').src=IM(p.colors[i.dataset.i].img);c.dataset.ci=i.dataset.i;$$('.sw i',c).forEach(z=>z.classList.toggle('on',z==i));syncCard(c)});syncAll()}
const SEC_FULL={},SEC_LIM={};
const drawSec=(id,all)=>{const e=$('#'+id);if(!e)return;const arr=SEC_FULL[id]||[],show=all?arr:arr.slice(0,SEC_LIM[id]);e.innerHTML=show.length?show.map(card).join(''):'<p class="muted">فعلاً موردی نیست.</p>';bindSw(e,PL)};
/* نمایش limit محصول اول هر بخش + دکمه «بیشتر (More)» برای باز و بسته کردن بقیه */
const fill=(id,arr,limit)=>{const e=$('#'+id);if(!e)return;SEC_FULL[id]=arr;SEC_LIM[id]=limit||arr.length;drawSec(id,false);
 const btn=$('.more[data-sec="'+id+'"]');if(!btn)return;
 if(!btn.dataset.orig)btn.dataset.orig=btn.textContent;btn.textContent=btn.dataset.orig;btn.dataset.open='';
 if(arr.length<=SEC_LIM[id]){btn.style.display='none';return}
 btn.style.display='';
 btn.onclick=ev=>{ev.preventDefault();const open=!btn.dataset.open;btn.dataset.open=open?'1':'';drawSec(id,open);btn.textContent=open?'▲ نمایش کمتر':btn.dataset.orig}};
async function home(){const L=await DB.products(),ok=L.filter(p=>!p.soon);window.PL=L;
 fill('new',[...ok].sort((a,b)=>b.id-a.id),4);
 fill('deal',ok.filter(p=>p.discount>0).sort((a,b)=>b.discount-a.discount),4);
 fill('top',[...ok].sort((a,b)=>b.votes-a.votes),4);
 fill('soonl',L.filter(p=>p.soon),4);
 fill('coll',ok.filter(p=>p.cat=='wallet').sort((a,b)=>b.rating-a.rating),4);
 bindSw(document,L);slider();countdown()}
function countdown(){const e=$('#cd');if(!e)return;const t=()=>{const n=new Date(),end=new Date(n);end.setHours(23,59,59,999);let s=Math.max(0,Math.floor((end-n)/1000));const p=x=>String(x).padStart(2,'0'),h=p(Math.floor(s/3600)),m=p(Math.floor(s%3600/60)),sec=p(s%60);e.innerHTML='<span dir="ltr">'+h+':'+m+':'+sec+'</span> <small style="opacity:.75">('+fa(h)+' : '+fa(m)+' : '+fa(sec)+')</small>'};t();setInterval(t,1000)}
async function shop(){const L=await DB.products(),u=new URLSearchParams(location.search);
 $('#cat').innerHTML='<label><input type="radio" name="c" value="" checked> همه</label>'+Object.entries(window.CATS).map(([k,v])=>`<label><input type="radio" name="c" value="${k}"> ${v}</label>`).join('');
 if(u.get('c')){const r=$(`#cat input[value="${u.get('c')}"]`);if(r)r.checked=true}
 $('#q').value=u.get('q')||'';if(u.get('sort')&&$(`#sort option[value="${u.get('sort')}"]`))$('#sort').value=u.get('sort');
 if(u.get('deal'))$('#deal').checked=true;if(u.get('soon'))$('#soonf').checked=true;
 const run=()=>{const c=$('#cat input:checked').value,q=$('#q').value.trim(),mx=+$('#mx').value||1e12,s=$('#sort').value,dl=$('#deal').checked,so=$('#soonf').checked,st=$('#instock').checked;
  let a=L.filter(p=>(!c||p.cat==c)&&p.name.includes(q)&&eff(p)<=mx&&(!dl||p.discount>0)&&(!so||p.soon)&&(!st||(p.stock>0&&!p.soon)));
  a.sort({new:(x,y)=>y.id-x.id,disc:(x,y)=>(y.discount||0)-(x.discount||0),lo:(x,y)=>eff(x)-eff(y),hi:(x,y)=>eff(y)-eff(x),rate:(x,y)=>y.rating-x.rating,pop:(x,y)=>y.votes-x.votes}[s]);
  $('#res').innerHTML=a.map(card).join('')||'<p>محصولی یافت نشد.</p>';$('#cnt').textContent=fa(a.length);bindSw(document,L)};
 $$('.side input,.side select').forEach(e=>e.oninput=run);run()}
async function product(){const L=await DB.products(),p=L.find(x=>x.id==(/^\d+$/.test(document.body.dataset.pid)?document.body.dataset.pid:new URLSearchParams(location.search).get('pid')));let ci=0;
 if(!p){document.body.insertAdjacentHTML('afterbegin','<p style="padding:30px">محصول یافت نشد</p>');return}
 PL=L;const d=+p.discount||0,out=p.stock<=0&&!p.soon;
 const set=(i,v)=>{const e=$('#'+i);if(e)e.textContent=v};set('pn',p.name);set('pdesc',p.desc);set('pst',fa(p.stock));set('pcat',p.catName);set('pcat2',p.catName);set('pcols',p.colors.map(c=>c.name).join('، '));document.title=p.name+' | چرم پرشین';
 $('#ppr').innerHTML=d>0?`<s style="color:#999;font-size:.7em">${fa(p.price)}</s> ${fa(eff(p))} ${CONFIG.CURRENCY} <span class="off inl">${fa(d)}٪ تخفیف</span>`:fa(p.price)+' '+CONFIG.CURRENCY;
 if(p.soon){$('#add').disabled=true;$('#add').textContent='به زودی';$('#qty').disabled=true;$('.pd .main').insertAdjacentHTML('beforeend','<span class="soon big">به زودی</span>');$('#mi').style.opacity='.45'}
 else if(out){$('#add').disabled=true;$('#add').textContent='ناموجود';$('#qty').disabled=true}
 $('#prt').innerHTML=stars(p.rating)+' <small>امتیاز '+Number(p.rating).toFixed(1)+' از '+fa(p.votes)+' نظر</small>';$('#mi').src=IM(p.colors[0].img);$('#cn').textContent=p.colors[0].name;
 $('#sw').innerHTML=p.colors.map((x,i)=>`<i style="background:${x.hex}" title="${x.name}" class="${i?'':'on'}"></i>`).join('');
 $$('#sw i').forEach((e,i)=>e.onclick=()=>{ci=i;$('#mi').src=IM(p.colors[i].img);$('#cn').textContent=p.colors[i].name;$$('#sw i').forEach(z=>z.classList.remove('on'));e.classList.add('on')});
 $('#add').onclick=()=>{const q=Math.max(1,Math.min(20,+$('#qty').value||1));if(cart.of(p.id)+q>p.stock){alert('موجودی این کالا '+fa(p.stock)+' عدد است');return}cart.add(p.id,ci,q);bump()};
 const rv=await DB.reviews(p.id);let sc=5;const draw=()=>{$('#rvs').innerHTML=rv.map(r=>`<div class="box"><span class="stars">${stars(r.s)}</span> <b>${r.n}</b><p>${r.t}</p></div>`).join('')||'<p>هنوز نظری ثبت نشده.</p>'};draw();
 $$('.rate span').forEach((s,i)=>s.onclick=()=>{sc=i+1;$$('.rate span').forEach((z,j)=>z.classList.toggle('on',j<sc))});
 $('#rf').onsubmit=async e=>{e.preventDefault();const r={s:sc,n:$('#rn').value||'کاربر',t:$('#rt').value};try{if(await DB.addReview(p.id,r)){rv.unshift(r);draw()}else alert('نظر شما ثبت شد و پس از تأیید مدیر نمایش داده می‌شود')}catch(x){alert(x.message)}e.target.reset()};
 $('#rel').innerHTML=L.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,4).map(card).join('');bindSw($('#rel'),L)}
async function cartPage(){const L=await DB.products(),a=cart.get();let t=0;PL=L;
 $('#ct').innerHTML=a.map((i,k)=>{const p=L.find(x=>x.id==i.id);if(!p)return '';const s=eff(p)*i.q;t+=s;return `<tr><td><img src="${IM(p.colors[i.c]?.img||p.colors[0].img)}" width="60"></td><td>${p.name}<br><small>${p.colors[i.c]?.name||''}</small></td><td><div class="qb"><button onclick="cq(${k},1)" aria-label="افزایش">+</button><b>${fa(i.q)}</b><button onclick="cq(${k},-1)" aria-label="کاهش">−</button></div></td><td>${fa(s)}${(+p.discount||0)>0?`<br><small class="muted">با ${fa(p.discount)}٪ تخفیف</small>`:''}</td><td><a href="#" onclick="cr(${k});return false">حذف کامل</a></td></tr>`}).join('')||'<tr><td colspan=5>سبد خرید خالی است</td></tr>';
 $('#tot').textContent=fa(t)+' '+CONFIG.CURRENCY;$('#go').style.display=a.length?'':'none'}
window.cq=(i,d)=>{const it=cart.get()[i],p=PL.find(x=>x.id==(it&&it.id));if(d>0&&p&&cart.of(p.id)>=p.stock)return;cart.chg(i,d);cartPage()};window.cr=i=>{cart.rm(i);cartPage()};
/* ---- فیلتر و اعتبارسنجی فرم خرید ---- */
const FA2EN=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const LET=/[^\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC\u200Ca-zA-Z\s]/g;
const RULES={
 nm:{f:v=>v.replace(LET,''),ok:v=>v.trim().length>=3&&/\S\s+\S/.test(v.trim()),msg:'نام و نام خانوادگی را کامل وارد کنید (فقط حروف، حداقل دو کلمه)'},
 ph:{f:v=>FA2EN(v).replace(/\D/g,'').slice(0,11),ok:v=>/^09\d{9}$/.test(v),msg:'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود'},
 ct:{f:v=>v.replace(LET,''),ok:v=>v.trim().length>=2,msg:'نام شهر را وارد کنید (فقط حروف)'},
 pc:{f:v=>FA2EN(v).replace(/\D/g,'').slice(0,10),ok:v=>/^\d{10}$/.test(v),msg:'کد پستی باید دقیقاً ۱۰ رقم باشد'},
 ad:{f:v=>v.replace(/[<>{}]/g,''),ok:v=>v.trim().length>=10,msg:'آدرس را کامل‌تر وارد کنید (حداقل ۱۰ حرف)'}};
async function checkout(){const L=await DB.products(),a=cart.get();let t=0;a.forEach(i=>{const p=L.find(x=>x.id==i.id);if(p)t+=eff(p)*i.q});$('#tot').textContent=fa(t)+' '+CONFIG.CURRENCY;
 const chk=k=>{const e=$('#'+k),r=RULES[k],good=r.ok(e.value);e.classList.toggle('bad',!good);$('#e_'+k).textContent=good?'':r.msg;return good};
 Object.keys(RULES).forEach(k=>{const e=$('#'+k);e.addEventListener('input',()=>{const raw=e.value,f=RULES[k].f(raw);if(f!==raw){e.value=f;$('#e_'+k).textContent='کاراکتر نامعتبر حذف شد — فقط مقادیر مجاز وارد کنید';e.classList.add('bad');setTimeout(()=>{if(RULES[k].ok(e.value))$('#e_'+k).textContent='',e.classList.remove('bad')},1800)}else if(e.classList.contains('bad'))chk(k)});e.addEventListener('blur',()=>{if(e.value)chk(k)})});
 $('#of').onsubmit=async e=>{e.preventDefault();if(!a.length)return alert('سبد خالی است');
  const okAll=Object.keys(RULES).map(chk).every(Boolean);if(!okAll){const f=$('.bad');if(f)f.focus();return}
  const o={id:'CP'+Date.now().toString().slice(-7),date:new Date().toISOString().slice(0,16).replace('T',' '),name:$('#nm').value.trim(),phone:$('#ph').value,city:$('#ct').value.trim(),postal:$('#pc').value,addr:$('#ad').value.trim(),items:a,total:t,status:'پرداخت‌شده'};
  try{const r=await DB.saveOrder(o);cart.clear();location.href='success.html?o='+r.code}catch(x){alert(x.message)}}}
function success(){const c=new URLSearchParams(location.search).get('o');if(c&&$('#oc'))$('#oc').textContent='کد پیگیری سفارش: '+c}
document.addEventListener('click',e=>{const b=e.target.closest('.add,.rmv');if(!b)return;const c=b.closest('.card'),id=+b.dataset.id,ci=+(c&&c.dataset.ci||0);
 if(b.classList.contains('add')){const p=PL.find(x=>x.id==id);if(p&&cart.of(id)>=p.stock){alert('موجودی این کالا '+fa(p.stock)+' عدد است');return}cart.add(id,ci,1);bump()}else cart.dec(id,ci);if(c)syncCard(c)});
document.addEventListener('DOMContentLoaded',()=>{badge();const f=window.PAGE;if(f&&window[f])window[f]()});
function slider(){const t=$('#trk');if(!t)return;const n=t.children.length,d=$('#dots'),h=$('.sl');let i=0,tm;
 d.innerHTML=[...t.children].map((_,k)=>`<i data-k="${k}"></i>`).join('');
 const go=k=>{i=(k+n)%n;t.style.transform=`translateX(${-i*100}%)`;$$('#dots i').forEach((x,j)=>x.classList.toggle('on',j==i))},st=()=>{clearInterval(tm);tm=setInterval(()=>go(i+1),5000)};
 $$('#dots i').forEach(x=>x.onclick=()=>{go(+x.dataset.k);st()});$('.ar.next').onclick=()=>{go(i+1);st()};$('.ar.prev').onclick=()=>{go(i-1);st()};
 h.onmouseenter=()=>clearInterval(tm);h.onmouseleave=st;let sx=0;h.ontouchstart=e=>sx=e.touches[0].clientX;h.ontouchend=e=>{const x=e.changedTouches[0].clientX-sx;if(Math.abs(x)>40){go(x<0?i+1:i-1);st()}};go(0);st()}
