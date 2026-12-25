const wall=document.querySelector('.wall'),cards=[...wall.children],box=document.querySelector('dialog');
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f);wall.classList.toggle('few',b.dataset.f!=='all')});
cards.forEach(c=>c.onclick=()=>{const i=c.querySelector('img');box.querySelector('img').src=i.src;box.querySelector('img').alt=i.alt;box.showModal()});
box.onclick=e=>{if(e.target===box||e.target.tagName==='BUTTON')box.close()};
document.querySelector('#print').onclick=()=>print();
document.querySelector('form').onsubmit=e=>{e.preventDefault();e.target.querySelector('p').textContent='Thanks '+e.target.n.value+'. This is a demo, so nothing was sent.'};
