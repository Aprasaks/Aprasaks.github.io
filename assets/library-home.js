(() => {
  const q = document.getElementById('q');
  const box = document.getElementById('results');
  const head = box.querySelector('.v2-rhead');
  const list = box.querySelector('.v2-rlist');
  const clear = document.querySelector('.v2-clear');
  let data = null, loading = null;

  const norm = s => (s || '').toLowerCase().replace(/\s+/g, '');
  const escH = s => (s || '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  function load() {
    if (data) return Promise.resolve(data);
    if (!loading) loading = fetch('/library/search.json').then(r => r.json()).then(d => {
      data = d.map(x => ({...x, nt: norm(x.t), nd: norm(x.d), nk: norm(x.k), na: norm(x.a)}));
      return data;
    });
    return loading;
  }

  function mark(text, words) {
    let out = escH(text);
    words.forEach(w => {
      if (w.length < 1) return;
      const re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      out = out.replace(re, m => '<mark>' + m + '</mark>');
    });
    return out;
  }

  function score(x, toks) {
    let s = 0, all = true;
    for (const t of toks) {
      let hit = 0;
      if (x.nt.includes(t)) hit = x.nt === t ? 12 : x.nt.startsWith(t) ? 9 : 7;
      else if (x.na.includes(t)) hit = 5;
      else if (x.nd.includes(t)) hit = 4;
      else if (x.nk.includes(t)) hit = 2;
      if (!hit) all = false;
      s += hit;
    }
    if (!s) return 0;
    return all ? s * 2 : (toks.length > 1 ? s : 0);
  }

  async function run() {
    const raw = q.value.trim();
    clear.hidden = !raw;
    if (!raw) { box.hidden = true; return; }
    const d = await load();
    // 띄어쓰기로 나뉜 말은 각각, 붙여 쓴 말도 그대로 비교
    const toks = raw.split(/\s+/).map(norm).filter(Boolean);
    let hits = d.map(x => [score(x, toks), x]).filter(h => h[0] > 0);
    hits.sort((a, b) => b[0] - a[0]);
    const top = hits.slice(0, 24);
    box.hidden = false;
    if (!top.length) {
      head.innerHTML = '';
      list.innerHTML = '<li class="v2-none">“' + escH(raw) + '”에 맞는 글이 아직 없어요. 더 짧게 쳐 보거나 아래 선반에서 골라 보세요.</li>';
      return;
    }
    const words = raw.split(/\s+/).filter(Boolean);
    head.innerHTML = '<b>' + hits.length + '개</b> 찾았어요' + (hits.length > 24 ? ' · 위에서 24개만 보여요' : '');
    list.innerHTML = top.map(([, x]) => {
      const pic = x.i ? '<img class="ri" src="' + x.i + '" alt="" loading="lazy">' : '<span class="rn">' + escH(x.t.slice(0, 1)) + '</span>';
      return '<li><a href="' + x.u + '">' + pic + '<span><span class="rt">' + mark(x.t, words) + '</span><span class="rd">' + mark(x.d, words) + '</span><span class="rc">' + escH(x.c) + '</span></span></a></li>';
    }).join('');
  }

  let timer;
  q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); });
  q.addEventListener('focus', load, {once: true});
  clear.addEventListener('click', () => { q.value = ''; run(); q.focus(); });
  document.querySelectorAll('.v2-pop [data-q]').forEach(b => b.addEventListener('click', () => {
    q.value = b.dataset.q; run(); box.scrollIntoView({behavior: 'smooth', block: 'start'});
  }));

  // 지금 보이는 선반의 칩 켜기
  const chips = [...document.querySelectorAll('.v2-chips a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    chips.forEach(c => c.classList.toggle('on', c.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-30% 0px -60% 0px'});
  document.querySelectorAll('.shelf').forEach(s => io.observe(s));
})();
