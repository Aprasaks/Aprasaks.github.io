(()=>{'use strict';
  // Filter chips on the library index
  const chips=document.querySelectorAll('.filters [data-filter]');
  const cards=document.querySelectorAll('.cards [data-kind]');
  chips.forEach(chip=>chip.addEventListener('click',()=>{
    const f=chip.dataset.filter;
    chips.forEach(c=>c.setAttribute('aria-pressed',String(c===chip)));
    cards.forEach(card=>{card.hidden=!(f==='all'||card.dataset.kind===f);});
  }));

  // Clipboard with a fallback for in-app browsers that lack navigator.clipboard
  const copyText=async t=>{
    try{await navigator.clipboard.writeText(t);return true;}catch{}
    const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');
    ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy');}catch{}
    ta.remove();return ok;
  };
  // Copy buttons on code blocks
  document.querySelectorAll('.code').forEach(block=>{
    const pre=block.querySelector('pre');
    if(!pre)return;
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='copy';
    btn.textContent='복사';
    btn.addEventListener('click',async()=>{
      btn.textContent=(await copyText(pre.innerText.trim()))?'복사됨':'길게 눌러 복사하세요';
      setTimeout(()=>{btn.textContent='복사';},1600);
    });
    block.appendChild(btn);
  });
  // One-line formula copy
  document.querySelectorAll('.copy-say').forEach(btn=>btn.addEventListener('click',async()=>{
    btn.textContent=(await copyText(btn.dataset.copy))?'복사됨':'길게 눌러 복사하세요';
    setTimeout(()=>{btn.textContent='복사';},1600);
  }));

  // Preview tiles: load and play only while on screen
  const tiles=document.querySelectorAll('video[data-src]');
  if(tiles.length&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      const v=e.target;
      if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{});}
      else v.pause();
    }),{rootMargin:'120px'});
    tiles.forEach(v=>io.observe(v));
  }else tiles.forEach(v=>{v.src=v.dataset.src;});
})();
