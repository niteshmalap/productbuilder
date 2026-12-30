/* Shared by every case study page: headline motion, question highlight and the custom cursor */
{
const $=s=>document.querySelector(s), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Headline words rise in */
const h=$('h1');h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span aria-hidden="true"><i style="--n:${i}">${w}</i></span>`).join(' ');
if($('#ask'))$('#ask').innerHTML=$('#ask').textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');

/* The menu takes the colour of whatever section is under it */
const bar=$('.site'),parts=[...document.querySelectorAll('.stage,section,.band,.list li,footer')];let due=0;
const tint=()=>{due=0;let on=null;for(const p of parts){const r=p.getBoundingClientRect();if(r.top<=36&&r.bottom>36&&!(p.matches('li')&&getComputedStyle(p).backgroundColor==='rgba(0, 0, 0, 0)'))on=p}on||=parts[0];const c=getComputedStyle(on);
  bar.style.backgroundColor=c.backgroundColor==='rgba(0, 0, 0, 0)'?'var(--paper)':c.backgroundColor;bar.style.color=c.color};
addEventListener('scroll',()=>{due||=requestAnimationFrame(tint)},{passive:true});addEventListener('resize',tint);tint();

/* Cursor and magnetic buttons, for a mouse only */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  const dot=$('#dot'),ring=$('#ring'),tag=$('#tag'),lab=tag.firstChild;let x=0,y=0,rx=0,ry=0,mag=null;
  const label=el=>{const t=el?.closest?.('[data-c],a,button');const on=!!t&&!t.disabled;ring.classList.toggle('on',on);tag.classList.toggle('on',on);if(on)lab.textContent=t.dataset.c||(t.hash?'Go':'Open')};
  setInterval(()=>document.body.classList.contains('cur')&&label(document.elementFromPoint(x,y)),200);
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;x=e.clientX;y=e.clientY;
    if(!document.body.classList.contains('cur')){rx=x;ry=y;document.body.classList.add('cur')}
    label(e.target);
    const b=e.target.closest?.('.opts button,.next');if(mag&&mag!==b)mag.style.transform='';mag=b;
    if(b){const r=b.getBoundingClientRect();b.style.transform=`translate(${(x-r.left-r.width/2)*.12}px,${(y-r.top-r.height/2)*.2}px)`}});
  document.documentElement.addEventListener('pointerleave',()=>document.body.classList.remove('cur'));
  const follow=()=>{rx+=(x-rx)*.2;ry+=(y-ry)*.2;dot.style.transform=`translate(${x}px,${y}px)`;ring.style.transform=tag.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(follow)};follow()}
/* Press G to show or hide the layout grid */
addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='g'||e.metaKey||e.ctrlKey||e.altKey)return;const g=$('#grid');if(g)return g.remove();const d=document.createElement('div');d.id='grid';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i>'.repeat(12);document.body.append(d)});
}
