const gate = document.querySelector('#gate');
gate.addEventListener('cancel', event => event.preventDefault());
gate.showModal();
document.querySelector('#yes').onclick = () => {
  gate.close();
  document.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
};
document.querySelector('#no').onclick = () => {
  document.body.replaceChildren();
  window.close();
  setTimeout(() => location.replace('about:blank'), 100);
};

for (const charm of document.querySelectorAll('.charms button')) {
  charm.onclick = () => {
    const message = charm.querySelector('span');
    message.hidden = !message.hidden;
    charm.setAttribute('aria-expanded', String(!message.hidden));
  };
}

// Two identical tracks make the join invisible at the end of each cycle.
const tape = document.querySelector('.tape');
const track = document.createElement('span');
for (let i=0;i<2;i++) {
  for (const phrase of ['БОССУ МОЖНО ВСЁ','БОЛЬШЕ СПОНТАННЫХ ПОЕЗДОК','МЕНЬШЕ ДЕДЛАЙНОВ','БОЛЬШЕ ПОВОДОВ ДЛЯ БЛЁСТОК','ПРАЙМ БЕССРОЧНЫЙ']) {
    const star = document.createElement('i');
    star.className = 'diamond';
    track.append(star,phrase);
  }
}
tape.append(track,track.cloneNode(true));

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const orbit = document.querySelector('.orbit');
const hero = document.querySelector('.hero');
function tilt(x,y) {
  orbit.style.setProperty('--ry',x+'deg');
  orbit.style.setProperty('--rx',y+'deg');
}
hero.addEventListener('pointermove',event=>{
  if(reduced.matches || event.pointerType==='touch')return;
  const box=hero.getBoundingClientRect();
  tilt(12*(event.clientX/box.width-.5),9*(.5-(event.clientY-box.top)/box.height));
});
hero.addEventListener('pointerleave',()=>tilt(0,0));
window.addEventListener('scroll',()=>{
  if (!reduced.matches && scrollY<innerHeight) tilt(0,scrollY/innerHeight*10);
},{passive:true});

// One small noise tile, shifted on the compositor instead of repainting every pixel.
const tile=document.createElement('canvas');
tile.width=tile.height=192;
const ctx=tile.getContext('2d');
const pixels=ctx.createImageData(192,192);
for(let i=0;i<pixels.data.length;i+=4){
  pixels.data[i+3]=Math.random()*255;
}
ctx.putImageData(pixels,0,0);
document.documentElement.style.setProperty('--noise','url('+tile.toDataURL()+')');
const layers=new Set();
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) {
    if(entry.isIntersecting) layers.add(entry.target);
    else layers.delete(entry.target);
  }
});
for(const area of document.querySelectorAll('.scene,.hero,#letter,#stars,#gift')){
  const layer=document.createElement('div');
  layer.className='grain';
  layer.ariaHidden='true';
  area.append(layer);
  observer.observe(layer);
}
function animateNoise(){
  const offset='translate3d('+Math.floor(Math.random()*192)+'px,'+Math.floor(Math.random()*192)+'px,0)';
  for(const layer of layers)layer.style.transform=offset;
  requestAnimationFrame(animateNoise);
}
animateNoise();
