// ── 「だれが見る？」 投稿がわた毛のように飛んでいく図 ──
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
class Spread{
  constructor(host,labels=['友だち','友だちの友だち','知らない人'],n0=8){
    this.host=host;this.cv=document.createElement('canvas');this.cv.setAttribute('role','img');this.cv.setAttribute('aria-label','投稿を見る人が広がる図');host.classList.add('spread');host.append(this.cv);
    this.lab=labels.map((l,i)=>{const d=document.createElement('div');d.className='ringlab r'+i;d.innerHTML=R(l);host.append(d);return d});
    this.me=document.createElement('div');this.me.className='ringlab me';this.me.innerHTML=R('あなた');host.append(this.me);
    const r=rng(7);this.nodes=[];
    [n0,17,30].forEach((n,k)=>{const gap=[.62,.62,.5][k];for(let i=0;i<n;i++){const a=-Math.PI/2+gap+(Math.PI*2-gap*2)*(i/(n-1));this.nodes.push({k,a:a+(r()-.5)*.06,d:1+(r()-.5)*(k?.13:.06),lit:0,t:0})}});
    this.seeds=[];this.level=0;this.erased=0;this.T=0;this.last=0;this.puff=1;
    this.ro=new ResizeObserver(()=>this.size());this.ro.observe(host);this.size();
    this.loop=t=>{if(!this.host.isConnected){this.ro.disconnect();return}const dt=Math.min(this.last?(t-this.last)/1000:0,1/30);this.last=t;this.step(dt);this.draw();requestAnimationFrame(this.loop)};requestAnimationFrame(this.loop);
  }
  size(){const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,2);this.w=w;this.h=h;this.cv.width=w*d;this.cv.height=h*d;this.ctx=this.cv.getContext('2d');this.ctx.setTransform(d,0,0,d,0,0);
    const top=this.top=h*.02,ch=h*.9;this.cx=w/2;this.cy=top+ch/2;this.rx=[w*.17,w*.31,w*.455];this.ry=[ch*.2,ch*.335,ch*.47];
    this.lab.forEach((l,i)=>{l.style.left=this.cx+'px';l.style.top=this.cy-this.ry[i]+'px'});this.me.style.left=this.cx+'px';this.me.style.top=this.cy+Math.min(w,h)*.085+'px';this.draw()}
  pos(n){return[this.cx+Math.cos(n.a)*this.rx[n.k]*n.d,this.cy+Math.sin(n.a)*this.ry[n.k]*n.d]}
  fly(from,n,delay){if(n.t)return;n.t=1;if(REDUCE){n.lit=1;return}this.seeds.push({from,n,t:-delay,d:.9+Math.random()*.5,w:(Math.random()-.5)*50})}
  go(k,only){ // k=0..2 の輪へ飛ばす。only は人数
    this.level=Math.max(this.level,k+1);const src=k?this.nodes.filter(n=>n.k===k-1&&n.t):[];let list=this.nodes.filter(n=>n.k===k);if(only)list=list.filter((_,i)=>i%Math.ceil(list.length/only)===1).slice(0,only);
    list.forEach((n,i)=>this.fly(src.length?src[i%src.length]:null,n,(k?.05:.12)*i*.5+Math.random()*.25));this.lab[k].classList.add('on');SFX.fluff()}
  erase(){this.erased=1;this.me.classList.add('gone')}
  step(dt){this.T+=dt;for(const s of this.seeds){s.t+=dt/s.d;if(s.t>=1)s.n.lit=1}this.seeds=this.seeds.filter(s=>s.t<1);if(this.level)this.puff=Math.max(.35,this.puff-dt*.4);for(const n of this.nodes)if(n.lit&&n.lit<2)n.lit=Math.min(2,n.lit+dt*3)}
  person(x,y,s,lit){const c=this.ctx;const j=lit>0&&lit<2?1+Math.sin((lit-1)*Math.PI)*.35:1;s*=j;c.lineWidth=2;c.fillStyle=lit?C.yel:'#fff';c.strokeStyle=lit?C.ink:'#8aa3ad';c.beginPath();c.arc(x,y+s*1.25,s*.98,Math.PI,0);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(x,y-s*.28,s*.6,0,7);c.fill();c.stroke();if(lit)this.tuft(x+s*.75,y-s*.75,s*.05,.5,C.leafD)}
  tuft(x,y,s,a,col){const c=this.ctx;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.strokeStyle=col;c.lineCap='round';c.lineWidth=1.8;c.beginPath();c.moveTo(0,8);c.lineTo(0,-10);for(const[q,v]of[[-10,-18],[-5,-22],[0,-23],[5,-22],[10,-18]]){c.moveTo(0,-10);c.lineTo(q,v)}c.stroke();c.strokeStyle='#8a5a2b';c.lineWidth=3.5;c.beginPath();c.moveTo(0,8);c.lineTo(0,13);c.stroke();c.restore()}
  draw(){const c=this.ctx;if(!c)return;const{w,h,cx,cy}=this;c.clearRect(0,0,w,h);const f=['#fff6d6','#eef7e6','#e2f1f9'];
    for(let k=2;k>=0;k--){c.beginPath();c.ellipse(cx,cy,this.rx[k]*1.0+(k<2?w*.045:w*.04),this.ry[k]+(k<2?h*.045:h*.028),0,0,7);c.fillStyle=f[k];c.fill();c.lineWidth=2;c.strokeStyle='#bcd3cf';c.setLineDash([3,7]);c.stroke();c.setLineDash([])}
    const m=Math.min(w,h);for(const n of this.nodes){const[x,y]=this.pos(n);this.person(x,y,m*[.032,.027,.022][n.k],n.lit)}
    const r=m*.062;c.save();c.translate(cx,cy-m*.02);if(this.erased){c.setLineDash([5,6]);c.strokeStyle='#8aa3ad';c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.setLineDash([])}else{c.fillStyle='#fff';c.beginPath();c.arc(0,0,r*1.12,0,7);c.fill();const N=Math.round(18*this.puff);c.restore();for(let i=0;i<18;i++){if(i*7%18>=N)continue;const a=i/18*Math.PI*2+Math.sin(this.T*1.2)*.05;this.tuft(cx+Math.sin(a)*r*.42,cy-m*.02-Math.cos(a)*r*.42,r/38,a,C.leafD)}c.save();c.translate(cx,cy-m*.02);c.fillStyle=C.yelD;c.beginPath();c.arc(0,0,r*.16,0,7);c.fill()}c.restore();
    for(const s of this.seeds){if(s.t<0)continue;const[x1,y1]=this.pos(s.n);const[x0,y0]=s.from?this.pos(s.from):[cx,cy-m*.02];const e=s.t*s.t*(3-2*s.t);this.tuft(x0+(x1-x0)*e,y0+(y1-y0)*e-Math.sin(e*Math.PI)*(26+Math.abs(s.w)),m/900+.25,Math.sin(this.T*4+s.w)*.35+(x1>x0?.35:-.35),C.leafD)}
  }
}
