(()=>{'use strict';
  // Filter chips on the library index
  const chips=document.querySelectorAll('.filters [data-filter]');
  const cards=document.querySelectorAll('.cards [data-kind]');
  chips.forEach(chip=>chip.addEventListener('click',()=>{
    const f=chip.dataset.filter;
    chips.forEach(c=>c.setAttribute('aria-pressed',String(c===chip)));
    cards.forEach(card=>{card.hidden=!(f==='all'||card.dataset.kind===f);});
  }));

  // Copy buttons on code blocks
  document.querySelectorAll('.code').forEach(block=>{
    const pre=block.querySelector('pre');
    if(!pre||!navigator.clipboard)return;
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='copy';
    btn.textContent='복사';
    btn.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(pre.innerText.trim());
        btn.textContent='복사됨';
      }catch{btn.textContent='복사 실패';}
      setTimeout(()=>{btn.textContent='복사';},1600);
    });
    block.appendChild(btn);
  });
})();
