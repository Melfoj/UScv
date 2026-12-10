'use strict';
/* Dependency-free, reusable Spiral Gallery web component. */
class SpiralGallery extends HTMLElement {
  constructor() {
    super();
    this.angle = 0;
    this.nodes = new Map();
    this.motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    this.paused = this.motionPreference.matches;
    this.lastTime = null;
    this.tick = this.tick.bind(this);
    this.preferenceChanged = e => { this.setPaused(e.matches); };
  }
  connectedCallback() {
    this.motionPreference.addEventListener('change', this.preferenceChanged);
    if (!this.frame) this.frame = requestAnimationFrame(this.tick);
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.frame); this.frame = null; this.lastTime = null;
    this.motionPreference.removeEventListener('change', this.preferenceChanged);
  }
  configure({items, renderIcon, onSelect, secondsPerTurn = 100}) {
    this.items = items;
    this.secondsPerTurn = secondsPerTurn;
    this.innerCount = items.filter(item => item.kind === 'work').length;
    this.outerCount = items.length - this.innerCount;
    this.innerHTML = `<svg class="spiral-tracks" viewBox="0 0 720 720" aria-hidden="true"><circle cx="360" cy="360" r="95" class="guide"/><circle cx="360" cy="360" r="329" class="guide"/><g class="rotating-tracks"><path class="inner-track"/><path class="outer-track"/></g></svg><div class="core" aria-hidden="true"><span class="core-monogram">US</span><span id="core-label">Engineer</span></div><div class="nodes" role="group" aria-label="Portfolio entries"></div>`;
    this.track = this.querySelector('.rotating-tracks');
    this.querySelector('.inner-track').setAttribute('d', this.path(-.28,this.innerCount-.5));
    this.querySelector('.outer-track').setAttribute('d', this.path(this.innerCount-.5,items.length-1));
    this.nodes.clear();
    items.forEach((item,i) => {
      const button = document.createElement('button');
      button.type='button'; button.className='node'; button.dataset.id=item.id; button.dataset.kind=item.kind;
      button.setAttribute('aria-label', `${item.label}: ${item.title}`); button.setAttribute('aria-pressed','false'); button.title=item.title;
      const number=document.createElement('span'); number.className='node-num'; number.textContent=String(i+1).padStart(2,'0');
      const label=document.createElement('span'); label.className='node-label'; label.textContent=item.label;
      button.append(renderIcon(item),number,label);
      button.addEventListener('click',()=>onSelect(item.id));
      this.querySelector('.nodes').append(button); this.nodes.set(item.id,button);
    });
    this.paint();
  }
  position(t, angle = 0) {
    const n = this.innerCount || 1, m=this.outerCount || 1;
    const phase = t < n ? t/n : 1+(t-n)/m;
    // A broad quintic easing blends the inner and outer radii with continuous
    // slope and curvature, avoiding the tight bend between Alma and POKE.
    const u = Math.max(0, Math.min(1, (t-(n-2.3))/3.6));
    const ease = u*u*u*(10+u*(-15+6*u));
    const r = 130 + 78*t/Math.max(1,n+m-1) + 76*ease;
    const a = -Math.PI/2 + phase*2*Math.PI + angle;
    return [360+r*Math.cos(a),360+r*Math.sin(a)];
  }
  path(a,b) {
    const segments=Math.ceil((b-a)*48); const points=[];
    for(let i=0;i<=segments;i++){const [x,y]=this.position(a+(b-a)*i/segments);points.push(`${i?'L':'M'}${x.toFixed(2)} ${y.toFixed(2)}`);}
    return points.join(' ');
  }
  paint() {
    if(!this.items) return;
    this.track.setAttribute('transform',`rotate(${this.angle*180/Math.PI} 360 360)`);
    this.items.forEach((item,i)=>{
      const [x,y]=this.position(i,this.angle), node=this.nodes.get(item.id);
      node.style.setProperty('--x',`${x/7.2}%`);node.style.setProperty('--y',`${y/7.2}%`);
    });
  }
  tick(time) {
    const elapsed = this.lastTime===null?0:Math.min(time-this.lastTime,50);
    this.lastTime=time;
    // Pause on hovering a tile or using the keyboard; never let a target move away mid-click.
    const interacting=matchMedia('(hover: hover)').matches && !!this.querySelector('.node:enabled:hover') || !!this.querySelector('.node:focus-visible');
    if(this.items && !this.paused && !this.hidden && !document.hidden && !interacting) {
      this.angle=(this.angle+elapsed/1000*2*Math.PI/this.secondsPerTurn)%(2*Math.PI);this.paint();
    }
    this.frame=requestAnimationFrame(this.tick);
  }
  setPaused(value) { this.paused=Boolean(value);this.dispatchEvent(new CustomEvent('motionchange',{detail:{paused:this.paused}})); }
  setSelection(id) {
    for(const [key,node] of this.nodes)node.setAttribute('aria-pressed',String(key===id));
  }
  setFilter(kind) {
    this.items.forEach(item=>{const show=kind==='all'||item.kind===kind;const node=this.nodes.get(item.id);node.dataset.dim=String(!show);node.disabled=!show;});
  }
}
customElements.define('spiral-gallery',SpiralGallery);
