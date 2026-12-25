import {store,templates,services,school,guidance,made,brands} from './items.js';
const $=s=>document.querySelector(s),EMAIL='okubep@gmail.com';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const out=(url,text,cls)=>`<a class="${cls}" href="${url}"${url.startsWith('http')?' target="_blank" rel="noopener"':''}>${text}</a>`;
const ask=(i,label)=>`<button class="pill" data-ask="${i.id}">${label}</button>`;
const share=i=>`<button class="txt" data-share="${i.id}" aria-label="Copy link to ${esc(i.name)}">Share</button>`;
$('#made-list').innerHTML=made.map((m,n)=>`<a href="${m.href}"${m.href.startsWith('http')?' target="_blank" rel="noopener"':''} style="--r:${[-9,7,-6,10][n%4]}deg"><img src="${m.img}" alt="" width="128" height="128"><b>${esc(m.name)}</b><span>${esc(m.text)}</span><em>${m.cta}</em></a>`).join('');
$('#store-list').innerHTML=store.map(i=>`<article class="card" id="${i.id}"><div class="art ${i.art[3]||''}" style="--b:${i.art[1]};--c:${i.art[2]}" aria-hidden="true">${i.art[0]}</div><header><h3>${esc(i.name)}</h3><span class="price">${i.price}</span></header><p>${esc(i.text)}</p><footer>${i.buy?out(i.buy,`Buy for ${i.price}`,'pill'):i.open?out(i.open[0],i.open[1],'pill'):ask(i,'Request this')}${i.more?out(i.more[0],i.more[1],'txt'):''}${share(i)}</footer></article>`).join('');
const card=i=>{const demo=i.demo||`/design/examples/${i.file}.html`,img=i.demo?i.demo+'preview.webp':`/design/concepts/${i.file}.webp`;return `<article class="card" id="${i.id}"><a class="art shot" href="${demo}" target="_blank" tabindex="-1" aria-hidden="true"><img src="${img}" alt="" loading="lazy" width="1280" height="820"></a><header><h3>${esc(i.name)}</h3><span class="price">${i.price}</span></header><p>${esc(i.text)}</p><footer>${out(i.buy,`Buy for ${i.price}`,'pill')}${out(demo,'Live demo','txt')}${share(i)}</footer></article>`};
$('#template-list').innerHTML=[...new Set(templates.map(i=>i.group))].map(g=>`<h3 class="group">${g}</h3><div class="grid">${templates.filter(i=>i.group===g).map(card).join('')}</div>`).join('');
const pay=i=>i.buy?out(i.buy,i.deposit?`Pay ${i.deposit} deposit`:`Pay ${i.price}`,'pill'):ask(i,'Request');
$('#school-list').innerHTML=school.map(i=>`<article class="lesson" id="${i.id}"><span class="price">${i.price}</span><h3>${esc(i.name)}</h3><b>${i.meta}</b><p>${esc(i.text)}</p><footer>${pay(i)}${share(i)}</footer></article>`).join('');
const rows=l=>l.map(i=>`<article id="${i.id}"><h3>${esc(i.name)}</h3><span class="price">${i.price}</span><p>${esc(i.text)}</p><div class="do">${pay(i)}${i.link?out(i.link[0],i.link[1],'txt'):''}${i.buy?`<button class="txt" data-ask="${i.id}">Ask first</button>`:''}</div></article>`).join('');
$('#service-list').innerHTML=rows(services);$('#guidance-list').innerHTML=rows(guidance);
$('#brand-list').innerHTML=brands.map(b=>`<li class="${b.soon?'soon':''}">${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}">`:`<b>${esc(b.name)}</b>`}${b.soon?'<span>Coming soon</span>':''}</li>`).join('');
const topic=$('#topic'),group=(label,list)=>`<optgroup label="${label}">${list.map(i=>`<option value="${i.id}">${esc(i.name)}, ${i.price}</option>`).join('')}</optgroup>`;
topic.innerHTML='<option value="">I’m not sure yet</option><option value="brand">Brand collaboration</option>'+group('Services',services)+group('AI School',school)+group('Guidance',guidance)+group('Templates',templates)+group('Store',store);
const all=[...store,...templates,...services,...school,...guidance];
document.addEventListener('click',async e=>{
 const a=e.target.closest('[data-ask]'),s=e.target.closest('[data-share]');
 if(a){topic.value=a.dataset.ask;$('#status').textContent='This opens your email app with everything filled in, ready to send.';$('#request').scrollIntoView();$('#form').name.focus({preventScroll:true})}
 if(s){const url=location.origin+'/store#'+s.dataset.share,name=all.find(i=>i.id===s.dataset.share).name;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:name,url});else{await navigator.clipboard.writeText(url);s.textContent='Link copied';setTimeout(()=>s.textContent='Share',1800)}}catch{}}
});
if(location.hash)requestAnimationFrame(()=>{const el=document.getElementById(location.hash.slice(1));el?.scrollIntoView();el?.classList.add('hit')});
const form=$('#form');
function compose(){const d=new FormData(form),i=all.find(x=>x.id===d.get('topic')),t=i?`${i.name} (${i.price})`:d.get('topic')?'Brand collaboration':'Help with something';return{subject:`${t} – ${d.get('name')}`,body:`Hi Princewill,\n\nI'm interested in: ${t}\n\n${d.get('message')}\n\n${d.get('name')}`}}
form.addEventListener('submit',e=>{e.preventDefault();const m=compose();location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;$('#status').textContent=`Now press send in your email app. Nothing opened? Copy the message and send it to ${EMAIL}.`});
$('#copy').onclick=async()=>{if(!form.reportValidity())return;const m=compose();try{await navigator.clipboard.writeText(m.body);$('#status').textContent=`Copied. Send it to ${EMAIL}.`}catch{$('#status').textContent=`Couldn’t copy. Email me at ${EMAIL}.`}};
// Icons drift a little as you scroll.
const icons=[...document.querySelectorAll('.orbit img')];
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let q=false;const move=()=>{q=false;icons.forEach((im,n)=>{const r=im.parentElement.getBoundingClientRect();im.style.setProperty('--y',Math.max(-14,Math.min(14,(r.top-innerHeight*.45)*(n%2?.09:-.06)))+'px')})};addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(move)}},{passive:true});move()}
