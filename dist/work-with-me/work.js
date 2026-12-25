import {store,templates,services,made,brands} from './items.js';
const $=s=>document.querySelector(s),EMAIL='okubep@gmail.com';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const out=(url,text,cls)=>`<a class="${cls}" href="${url}"${url.startsWith('http')?' target="_blank" rel="noopener"':''}>${text}</a>`;
const ask=(i,label)=>`<button class="pill" data-ask="${i.id}">${label}</button>`;
const share=i=>`<button class="txt" data-share="${i.id}" aria-label="Copy link to ${esc(i.name)}">Share</button>`;
$('#made-list').innerHTML=made.map((m,n)=>`<a href="${m.href}"${m.href.startsWith('http')?' target="_blank" rel="noopener"':''} style="--r:${[-9,7,-6,10][n%4]}deg"><img src="${m.img}" alt="" width="128" height="128"><b>${esc(m.name)}</b><span>${esc(m.text)}</span><em>${m.cta}</em></a>`).join('');
$('#store-list').innerHTML=store.map(i=>`<article class="card" id="${i.id}"><div class="art ${i.art[3]||''}" style="--b:${i.art[1]};--c:${i.art[2]}" aria-hidden="true">${i.art[0]}</div><header><h3>${esc(i.name)}</h3><span class="price">${i.price}</span></header><p>${esc(i.text)}</p><footer>${i.buy?out(i.buy,`Buy for ${i.price}`,'pill'):i.open?out(i.open[0],i.open[1],'pill'):ask(i,'Request this')}${i.more?out(i.more[0],i.more[1],'txt'):''}${share(i)}</footer></article>`).join('');
$('#template-list').innerHTML=templates.map(i=>{const demo=`/design/examples/${i.file}.html`;return `<article class="card" id="${i.id}"><a class="art shot" href="${demo}" target="_blank" tabindex="-1" aria-hidden="true"><img src="/design/concepts/${i.file}.webp" alt="" loading="lazy" width="1280" height="820"></a><header><h3>${esc(i.name)}</h3><span class="price">${i.price}</span></header><p>${esc(i.text)}</p><footer>${i.buy?out(i.buy,`Buy for ${i.price}`,'pill'):ask(i,'Order template')}${out(demo,'Live demo','txt')}${share(i)}</footer></article>`}).join('');
$('#service-list').innerHTML=services.map(i=>`<article id="${i.id}"><h3>${esc(i.name)}</h3><span class="price">${i.price}</span><p>${esc(i.text)}</p><div class="do">${ask(i,'Request')}${i.link?out(i.link[0],i.link[1],'txt'):''}</div></article>`).join('');
$('#brand-list').innerHTML=brands.map(b=>`<div class="brand ${b.font}">${b.logo?`<img src="${b.logo}" alt="${esc(b.name)}">`:`<b>${esc(b.name)}</b>`}<span>${esc(b.text)}</span></div>`).join('')+'<a class="brand you" href="#request"><b>Yours next?</b><span>Tell me about your brand</span></a>';
const topic=$('#topic'),group=(label,list)=>`<optgroup label="${label}">${list.map(i=>`<option value="${i.id}">${esc(i.name)}, ${i.price}</option>`).join('')}</optgroup>`;
topic.innerHTML='<option value="">I’m not sure yet</option><option value="brand">Brand collaboration</option>'+group('Services',services)+group('Templates',templates)+group('Store',store);
const all=[...store,...templates,...services];
document.addEventListener('click',async e=>{
 const a=e.target.closest('[data-ask]'),s=e.target.closest('[data-share]');
 if(a){topic.value=a.dataset.ask;const isT=templates.some(t=>t.id===a.dataset.ask);$('#status').textContent=isT?'I’ll reply with a payment link, then send your template files by email.':'This opens your email app with everything filled in, ready to send.';$('#request').scrollIntoView();$('#form').name.focus({preventScroll:true})}
 if(s){const url=location.origin+'/work-with-me/#'+s.dataset.share,name=all.find(i=>i.id===s.dataset.share).name;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:name,url});else{await navigator.clipboard.writeText(url);s.textContent='Link copied';setTimeout(()=>s.textContent='Share',1800)}}catch{}}
});
if(location.hash)requestAnimationFrame(()=>{const el=document.getElementById(location.hash.slice(1));el?.scrollIntoView();el?.classList.add('hit')});
const form=$('#form');
function compose(){const d=new FormData(form),i=all.find(x=>x.id===d.get('topic')),t=i?`${i.name} (${i.price})`:d.get('topic')?'Brand collaboration':'Help with something';return{subject:`${t} – ${d.get('name')}`,body:`Hi Princewill,\n\nI'm interested in: ${t}\n\n${d.get('message')}\n\n${d.get('name')}`}}
form.addEventListener('submit',e=>{e.preventDefault();const m=compose();location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;$('#status').textContent=`Now press send in your email app. Nothing opened? Copy the message and send it to ${EMAIL}.`});
$('#copy').onclick=async()=>{if(!form.reportValidity())return;const m=compose();try{await navigator.clipboard.writeText(m.body);$('#status').textContent=`Copied. Send it to ${EMAIL}.`}catch{$('#status').textContent=`Couldn’t copy. Email me at ${EMAIL}.`}};
// Icons drift a little as you scroll.
const icons=[...document.querySelectorAll('.orbit img')];
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let q=false;const move=()=>{q=false;icons.forEach((im,n)=>{const r=im.parentElement.getBoundingClientRect();im.style.setProperty('--y',Math.max(-14,Math.min(14,(r.top-innerHeight*.45)*(n%2?.09:-.06)))+'px')})};addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(move)}},{passive:true});move()}
