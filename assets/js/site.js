/* Public interactions. Publications and team content are rendered by Jekyll. */
(() => {
  const rail = document.getElementById('jz-year-rail');
  if (!rail) return;
  const buttons = [...rail.querySelectorAll('[data-year]')];
  const years = buttons.filter(button => !button.disabled).map(button => Number(button.dataset.year));
  const cards = [...document.querySelectorAll('.jz-paper[data-year]')];
  const prev = document.getElementById('jz-year-prev');
  const next = document.getElementById('jz-year-next');
  let selected = years[0];

  function select(year, updateAddress = true) {
    if (!years.includes(year)) return;
    selected = year;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.year) === year)));
    cards.forEach(card => { card.hidden = Number(card.dataset.year) !== year; });
    const index = years.indexOf(year);
    prev.disabled = index === 0;
    next.disabled = index === years.length - 1;
    const slot = buttons.find(button => Number(button.dataset.year) === year).parentElement;
    rail.scrollTo({left: Math.max(0, slot.offsetLeft - (rail.clientWidth - slot.clientWidth) / 2),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    if (updateAddress) history.replaceState(null, '', '#year-' + year);
  }
  buttons.forEach(button => button.addEventListener('click', () => select(Number(button.dataset.year))));
  prev.addEventListener('click', () => select(years[Math.max(0, years.indexOf(selected) - 1)]));
  next.addEventListener('click', () => select(years[Math.min(years.length - 1, years.indexOf(selected) + 1)]));
  document.querySelectorAll('[data-enlarge]').forEach(button => button.addEventListener('click', () => {
    const expanded = button.closest('.jz-paper').classList.toggle('is-expanded');
    button.textContent = expanded ? 'Close enlarged figure' : 'Enlarge figure';
    button.setAttribute('aria-expanded', String(expanded));
  }));
  let drag = null, ignoreClick = false;
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button === 0)
      drag = {id: event.pointerId, x: event.clientX, left: rail.scrollLeft, moved: false};
  });
  window.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const distance = event.clientX - drag.x;
    if (Math.abs(distance) > 6) drag.moved = true;
    if (drag.moved) { rail.classList.add('is-dragging'); rail.scrollLeft = drag.left - distance; event.preventDefault(); }
  });
  window.addEventListener('pointerup', () => {
    if (drag && drag.moved) { ignoreClick = true; setTimeout(() => { ignoreClick = false; }, 0); }
    drag = null; rail.classList.remove('is-dragging');
  });
  rail.addEventListener('click', event => { if (ignoreClick) { event.preventDefault(); event.stopPropagation(); } }, true);
  rail.addEventListener('wheel', event => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const before = rail.scrollLeft;
    rail.scrollLeft += event.deltaY;
    if (rail.scrollLeft !== before) event.preventDefault();
  }, {passive: false});
  function restoreYear() { select(Number(location.hash.replace('#year-', '')) || years[0], false); }
  window.addEventListener('hashchange', restoreYear);
  restoreYear();
})();

/* Binary rain: only 0 and 1; respects reduced motion. */

(()=>{
  const root=document.getElementById('jz-refined-preview');
  const canvas=document.getElementById('jz-header-binary-rain');
  if(!root||!canvas)return;
  const header=canvas.parentElement,context=canvas.getContext('2d');
  if(!context)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const began=performance.now();
  let width=0,height=0,period=300,rows=20,streams=[],frame=0,last=0;
  function build(){
    const bounds=header.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);
    width=Math.round(bounds.width);height=Math.round(bounds.height);
    canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
    context.setTransform(ratio,0,0,ratio,0,0);context.textBaseline='top';
    period=Math.max(300,Math.ceil(height/15)*15);rows=period/15;
    let seed=2026111802;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    streams=[];
    for(let column=0;column<Math.ceil(width/17);column++){
      if(random()>.92)continue;
      const depth=column%3;
      streams.push({x:column*17+random()*2-1,phase:random()*period,cycles:random()<.67?1:2,size:[10,12,14][depth],intensity:[.32,.62,.94][depth],digits:Array.from({length:rows},()=>random()<.5?'0':'1'),head:Math.floor(random()*rows),tail:9+Math.floor(random()*8)});
    }
    draw(performance.now());
  }
  function draw(now){
    context.fillStyle='#010504';context.fillRect(0,0,width,height);
    const time=(now-began)/1000;
    for(const stream of streams){
      context.font=stream.size+'px Menlo,Consolas,monospace';
      const shift=period*stream.cycles*time/6;
      for(let row=0;row<rows;row++){
        const distance=(stream.head-row+rows)%rows;
        const strength=distance>=stream.tail ? .045*stream.intensity : Math.pow(1-distance/stream.tail,1.5)*stream.intensity;
        context.fillStyle=distance===0&&stream.intensity>.8?'#b0ffd1':'rgb('+Math.round(10*strength)+','+Math.round(15+225*strength)+','+Math.round(8+66*strength)+')';
        const y=(row*15+stream.phase+shift)%period;
        if(y<=height)context.fillText(stream.digits[row],stream.x,y);
        if(y-period>=-stream.size)context.fillText(stream.digits[row],stream.x,y-period);
      }
    }
  }
  function tick(now){
    frame=0;
    if(!root.isConnected){observer.disconnect();document.removeEventListener('visibilitychange',resume);reduced.removeEventListener('change',resume);return;}
    if(now-last>=1000/30){draw(now);last=now;}
    if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function resume(){if(frame)cancelAnimationFrame(frame);frame=0;draw(performance.now());if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);}
  const observer=new ResizeObserver(build);observer.observe(header);
  document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume);
  build();resume();
})();
