(()=>{'use strict';
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // take: copy the sentence
  const toast=$('.toast');let tt;
  const say=m=>{toast.textContent=m;toast.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{toast.hidden=true},2600)};
  document.addEventListener('click',async e=>{
    const b=e.target.closest('button.tk[data-copy]');if(!b)return;
    let ok=false;try{await navigator.clipboard.writeText(b.dataset.copy);ok=true}catch{
      const a=document.createElement('textarea');a.value=b.dataset.copy;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}
    say(ok?'복사했어요. Claude에 붙여 넣으세요.':'복사가 막혀 있어요. 자료를 열어 문장을 길게 눌러 주세요.');
  });
  const play=(v,on)=>{if(!v||calm)return;if(on){if(!v.src)v.src=v.dataset.v;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else{v.pause();v.classList.remove('on')}};
  // door: covers as blocks, moved by arrows, drag, keys
  const deck=$('.deck');
  if(deck){
    const dk=$$('.dk',deck),tk=$$('.deck-tk span',deck),p=$('.deck-bar p'),bt=$$('.dn',deck);let at=0,x0=null,dx=0,moved=false;
    dk.forEach(d=>d.insertAdjacentHTML('beforeend','<i class="lft"></i><i class="shd"></i>'));
    const lay=(f=0)=>dk.forEach((d,i)=>{const o=i-at+f,a=Math.abs(o);d.style.setProperty('--o',o<0?o*.9:o*.82);d.style.setProperty('--a',Math.min(a,3));d.style.setProperty('--r',Math.max(-1,Math.min(1,o))*-34-9*(1-Math.min(1,a)));d.style.setProperty('--v',a>3.2?0:1);d.style.zIndex=20-Math.round(a*2);d.style.pointerEvents=a>3.2?'none':''});
    const go=n=>{at=Math.max(0,Math.min(dk.length-1,n));lay();const c=dk[at];
      p.innerHTML=(at?'':'가장 새것 · ')+'<b>'+$('.cv-top b',c).textContent+'번</b>';tk.forEach((t,i)=>t.classList.toggle('on',i===at));
      bt[0].disabled=at===0;bt[1].disabled=at===dk.length-1;dk.forEach((d,i)=>{play($('video',d),i===at);d.tabIndex=i===at?0:-1})};
    bt.forEach(b=>b.addEventListener('click',()=>go(at+ +b.dataset.d)));
    deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
    const area=$('.deck-in',deck);
    area.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;moved=false});
    addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)>6)moved=true;if(moved)lay(dx/(dk[0].offsetWidth*.9))});
    const up=()=>{if(x0===null)return;x0=null;const n=Math.round(-dx/(dk[0].offsetWidth*.6));go(at+(moved?(n||(Math.abs(dx)>40?-Math.sign(dx):0)):0))};
    addEventListener('pointerup',up);addEventListener('pointercancel',up);
    area.addEventListener('dragstart',e=>e.preventDefault());
    area.addEventListener('click',e=>{const d=e.target.closest('.dk');if(moved){e.preventDefault();moved=false;return}if(d&&dk.indexOf(d)!==at){e.preventDefault();go(dk.indexOf(d))}});
    if(!calm)deck.classList.add('in');go(0);
  }
  // rows: arrows, wheel/touch, mouse drag
  $$('.row').forEach(r=>{const c=$('.car',r),bs=$$('.ra',r);let x=null,s0=0,mv=false;
    const st=()=>{bs[0].disabled=c.scrollLeft<8;bs[1].disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-8};
    bs.forEach(b=>b.addEventListener('click',()=>{const w=c.children[1].offsetLeft-c.children[0].offsetLeft;c.scrollBy({left:b.dataset.d*w*Math.max(1,Math.floor(c.clientWidth/w)-1),behavior:calm?'auto':'smooth'})}));
    c.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
    c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x=e.clientX;s0=c.scrollLeft;mv=false});
    addEventListener('pointermove',e=>{if(x===null)return;const d=e.clientX-x;if(Math.abs(d)>6){mv=true;c.classList.add('drag')}if(mv)c.scrollLeft=s0-d});
    addEventListener('pointerup',()=>{if(x===null)return;x=null;c.classList.remove('drag')});
    c.addEventListener('dragstart',e=>e.preventDefault());
    c.addEventListener('click',e=>{if(mv){e.preventDefault();mv=false}});
  });
  // covers: side faces take the cover colour; films play while seen
  $$('.cv-a').forEach(a=>{const c=getComputedStyle($('.cv',a));a.style.setProperty('--tt',c.getPropertyValue('--topc'));a.style.setProperty('--ss',c.getPropertyValue('--side'))});
  const io=new IntersectionObserver(es=>es.forEach(e=>play(e.target,e.isIntersecting)),{threshold:.5});$$('.car video,.grid video').forEach(v=>io.observe(v));
  // tags: one press swaps the covers in place; the tag stays in the address, so it can be shared and Back works
  const grid=$('.grid');if(!grid)return;
  const by=new Map($$('.it',grid).map(l=>[l.dataset.n,l])),tb=$$('.tags button'),no=$('#no'),found=$('.found'),dlg=$('.sheet'),open=$('.pick'),now=$('.now'),miss=$('.miss');
  const show=(ns,label,home)=>{const on=new Set(ns);by.forEach((l,n)=>l.classList.toggle('no',!on.has(n)));
    grid.append(...ns.map(n=>by.get(n)));grid.classList.remove('in');void grid.offsetWidth;ns.forEach((n,i)=>by.get(n).style.setProperty('--i',Math.min(i,11)));if(!calm)grid.classList.add('in');
    found.textContent=`${label} ${ns.length}개`;now.hidden=home;$('span',now).textContent=label;now.setAttribute('aria-label',label+' 그만 보기')};
  const pick=(t,save)=>{const b=tb.find(x=>x.dataset.t===t)||tb[0],home=b===tb[0];tb.forEach(x=>x.setAttribute('aria-pressed',x===b));no.value='';miss.textContent='';
    show(b.dataset.l.split(' '),'#'+b.dataset.t,home);if(save)history.replaceState(null,'',home?location.pathname:'#'+b.dataset.t)};
  const num=v=>{const n=v.replace(/\D/g,'').replace(/^0+/,'');if(!by.has(n)){miss.textContent=n?n+'번은 아직 없어요.':'번호를 적어 주세요.';return false}
    miss.textContent='';tb.forEach(b=>b.setAttribute('aria-pressed',false));show([n],n+'번',false);history.replaceState(null,'','#'+n);return true};
  const shut=()=>{dlg.close()},top=()=>{if(scrollY>40)scrollTo({top:0,behavior:calm?'auto':'smooth'})};
  open.addEventListener('click',()=>{dlg.showModal();document.documentElement.classList.add('held');(tb.find(b=>b.getAttribute('aria-pressed')==='true')||tb[0]).focus({preventScroll:true})});
  dlg.addEventListener('close',()=>{document.documentElement.classList.remove('held');miss.textContent=''});
  dlg.addEventListener('click',e=>{if(e.target===dlg)shut()});$('.sh-x').addEventListener('click',shut);
  tb.forEach(b=>b.addEventListener('click',()=>{pick(b.dataset.t,true);shut();top()}));
  now.addEventListener('click',()=>{pick('',true);open.focus()});
  $('.nof').addEventListener('submit',e=>{e.preventDefault();if(num(no.value)){shut();top()}});
  // addresses of the old shelves still open the matching tag
  const OLD={'c-start':'바로해보기','c-life':'정리','c-build':'홈페이지','c-video':'영상','c-tools':'클로드잘쓰기','c-write':'글쓰기','c-study':'공부'};
  const from=()=>{let h=decodeURIComponent(location.hash.slice(1));h=OLD[h]||h;if(/^\d+$/.test(h)){num(h)}else if(tb.some(b=>b.dataset.t===h))pick(h)};
  addEventListener('hashchange',from);from();
})();
