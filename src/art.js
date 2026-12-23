// ── 絵（すべてこのアプリのために描いたSVG） ──
const C={ink:'#1e3f3a',leaf:'#2f8f5b',leafD:'#1f6b43',yel:'#ffd23f',yelD:'#a87400',sky:'#d3ebf7',skyD:'#7fb7d3',cream:'#fffaf0',coral:'#c93f1f',coralL:'#ffe3da',wood:'#e9d8b4',gray:'#9db0b8'};
const CAST={
  you:{skin:'#f6d3b3',hair:'short',hc:'#4a3426',cl:'#3f7fae'},
  haru:{skin:'#f2c9a4',hair:'bob',hc:'#2c2a33',cl:'#e58b3a'},
  riku:{skin:'#e8b98f',hair:'spiky',hc:'#6b4327',cl:'#5b8f4a'},
  nagi:{skin:'#f6d3b3',hair:'pony',hc:'#7a4a2b',cl:'#8a6fb8'},
  home:{skin:'#f2c9a4',hair:'bun',hc:'#5a4034',cl:'#c9785a'},
  teacher:{skin:'#eec39c',hair:'side',hc:'#3a3a3a',cl:'#35635b',glass:1},
  nurse:{skin:'#f6d3b3',hair:'bob',hc:'#7a5a3b',cl:'#ffffff'},
  counselor:{skin:'#e8b98f',hair:'long',hc:'#33302e',cl:'#6f9fbf'},
  hina:{skin:'#f6d9bd',hair:'long',hc:'#a0693c',cl:'#d98aa0'},
  phone:{skin:'#f2c9a4',hair:'side',hc:'#6b4a36',cl:'#4f8f86',head:1}
};
function bust(o,mood='smile'){
  if(typeof o==='string')o=CAST[o];
  const H=o.hc,S=o.skin,line=C.ink;
  const back={bob:`<path d="M25 42Q22 14 50 13Q78 14 75 42L77 63Q70 68 63 64L37 64Q30 68 23 63Z" fill="${H}"/>`,long:`<path d="M25 42Q22 13 50 13Q78 13 75 42L79 82Q68 88 62 76H38Q32 88 21 82Z" fill="${H}"/>`,pony:`<path d="M66 20Q92 18 90 46Q90 60 80 66Q84 48 72 38Z" fill="${H}"/>`,bun:`<circle cx="50" cy="11" r="10" fill="${H}"/>`}[o.hair]||'';
  const front={short:'M26 41Q24 15 50 14Q77 14 74 41Q70 30 60 27Q46 33 34 28Q28 32 26 41Z',bob:'M26 44Q23 15 50 14Q77 15 74 44Q71 32 62 26Q50 32 38 26Q29 32 26 44Z',spiky:'M25 40Q22 26 30 22L29 13 39 16 44 7 52 14 61 8 63 17 73 16 71 25Q78 31 75 41Q70 31 62 28L56 32 49 27 42 32 36 28Q28 32 25 40Z',pony:'M26 42Q23 14 50 14Q77 14 74 42Q72 28 54 24Q46 36 30 33Q27 36 26 42Z',bun:'M26 42Q24 16 50 15Q76 16 74 42Q70 27 50 25Q30 27 26 42Z',side:'M26 41Q22 15 48 13Q79 12 74 41Q72 30 66 26Q48 30 36 24Q28 30 26 41Z',long:'M26 46Q23 14 50 14Q77 14 74 46Q70 30 50 23Q30 30 26 46Z'}[o.hair];
  const eye={smile:'<path d="M37 44q4-5 8 0M55 44q4-5 8 0"/>',normal:'<path d="M41 42v4M59 42v4"/>',sad:'<path d="M41 44v3M59 44v3M35 38l8-3M65 38l-8-3"/>',worry:'<path d="M41 43v4M59 43v4M36 37l7-2M64 37l-7-2"/>',wow:'<circle cx="41" cy="44" r="2.4"/><circle cx="59" cy="44" r="2.4"/><path d="M36 35q5-3 9 0M55 35q5-3 9 0"/>',think:'<path d="M41 43v4M59 43v4M36 36q4-3 9-2M55 33q5-1 9 2"/>'}[mood];
  const mouth={smile:'<path d="M42 54q8 8 16 0"/>',normal:'<path d="M45 56h10"/>',sad:'<path d="M43 58q7-6 14 0"/>',worry:'<path d="M43 57q3-3 7 0t7 0"/>',wow:'<ellipse cx="50" cy="57" rx="4" ry="5"/>',think:'<path d="M46 57h8"/>'}[mood];
  const cheek=mood==='smile'?'<g fill="#f0937a" opacity=".45"><circle cx="34" cy="52" r="4"/><circle cx="66" cy="52" r="4"/></g>':'';
  const tear=mood==='sad'?'<path d="M63 49q-3 5 0 6q3-1 0-6Z" fill="#5fb0dc"/>':'';
  const extra=(o.glass?`<g fill="none" stroke="${line}" stroke-width="1.8"><circle cx="41" cy="44" r="7"/><circle cx="59" cy="44" r="7"/><path d="M48 44h4"/></g>`:'')+(o.head?`<path d="M27 42Q26 10 50 10Q74 10 73 42" fill="none" stroke="${line}" stroke-width="3"/><rect x="22" y="38" width="8" height="14" rx="4" fill="${line}"/><path d="M26 52q2 11 15 10" fill="none" stroke="${line}" stroke-width="2.2"/>`:'');
  return `${back}<path d="M12 101C12 78 32 71 50 71S88 78 88 101Z" fill="${o.cl}" stroke="${line}" stroke-width="1.6"/><path d="M42 58h16v13q-8 8-16 0Z" fill="${S}"/><path d="M40 71l10 9 10-9" fill="none" stroke="#fff" stroke-width="3"/><circle cx="26" cy="45" r="5" fill="${S}"/><circle cx="74" cy="45" r="5" fill="${S}"/><path d="M27 40Q27 20 50 20T73 40Q74 66 50 67Q26 66 27 40Z" fill="${S}"/>${cheek}<path d="${front}" fill="${H}"/><g fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${eye}${mouth}</g>${tear}${extra}`;
}
const avatar=(who,mood='smile',bg='#e4f1e4')=>`<svg class="ava" viewBox="0 0 100 100" aria-hidden="true"><defs></defs><circle cx="50" cy="50" r="50" fill="${bg}"/><svg x="0" y="0" width="100" height="100" viewBox="-4 -4 108 108" style="border-radius:50%;overflow:hidden">${bust(who,mood)}</svg><circle cx="50" cy="50" r="48" fill="none" stroke="${C.ink}" stroke-width="3"/></svg>`;
const unknownAva=()=>`<svg class="ava" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#e6eaec"/><path d="M16 94C18 70 34 64 50 64S82 70 84 94" fill="#93a5ad"/><circle cx="50" cy="42" r="20" fill="#93a5ad"/><circle cx="50" cy="50" r="48" fill="none" stroke="${C.ink}" stroke-width="3"/></svg>`;
// 位置と大きさを決めて置く
const at=(x,y,s,inner,cls='')=>{if(y+s*101>430)inner=inner.replace('M12 101C12 78','M12 600V101C12 78').replace('S88 78 88 101Z','S88 78 88 101V600Z');return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`};
// SVGの中の文字（ふりがなつき）。等幅の BIZ UDGothic で幅を計算する
const cw=(t,z)=>[...t].reduce((a,c)=>a+(/[ -~]/.test(c)?.5:1)*z,0);
function tx(s,x,y,z,{fill=C.ink,anchor='middle',w=700}={}){
  const T=toks(s);const W=T.reduce((a,t)=>a+cw(t.t,z),0);let p=anchor==='middle'?x-W/2:anchor==='end'?x-W:x,o='';
  for(const t of T){const l=cw(t.t,z);o+=`<text x="${p}" y="${y}" font-size="${z}" textLength="${l}">${esc(t.t)}</text>`;if(t.r)o+=`<text class="srt" x="${p+l/2}" y="${y-z*.98}" font-size="${Math.max(z*.46,9)}" text-anchor="middle" font-weight="400">${t.r}</text>`;p+=l}
  return `<g class="stx" fill="${fill}" font-weight="${w}">${o}</g>`;
}
const bub=(x,y,w,h,tail='bl',fill='#fff')=>{const t={bl:`M${x+w*.2} ${y+h-2}l-14 26 40-26Z`,br:`M${x+w*.8} ${y+h-2}l14 26-40-26Z`,l:`M${x+2} ${y+h*.45}l-24 12 24 14Z`,r:`M${x+w-2} ${y+h*.45}l24 12-24 14Z`,n:''}[tail];
  return `<g fill="${fill}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"><path d="${t}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></g><path d="${t}" fill="${fill}"/>`};
// わた毛（1本）とわた毛の玉
const seed=(x,y,a,s=1,col=C.leafD)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})" stroke="${col}" stroke-linecap="round" fill="none"><path d="M0 0V-20" stroke-width="1.6"/><path d="M0-20l-9-7M0-20l-5-11M0-20v-12M0-20l5-11M0-20l9-7" stroke-width="1.5"/><path d="M0 0v5" stroke-width="3.4" stroke="#8a5a2b"/></g>`;
function puff(x,y,r,o={}){let g='';const L=o.col||'#79b392';const n=o.n||22,miss=o.miss||0;
  for(let i=0;i<n;i++){if(i<miss)continue;const a=360/n*i+(o.rot||0);g+=seed(0,0,a,r/33,L)}
  for(let i=0;i<9;i++){if(miss&&i<miss*.4)continue;g+=seed(0,0,40*i+17,r/54,L)}
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="${miss?'none':'#a9cdb8'}" stroke-width="1.5" opacity="${miss?.45:.95}"/>${g}<circle r="${r*.13}" fill="${C.yelD}"/></g>`}
const stalk=(x,y,h,bend=14)=>`<path d="M${x} ${y}q${bend} ${h*.5} 0 ${h}" fill="none" stroke="${C.leaf}" stroke-width="9" stroke-linecap="round"/>`;
const leaves=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${C.leaf}" stroke="${C.leafD}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0Q-30-14-46-10L-52-24-70-16-84-28-104-18Q-80 4 0 6Z"/><path d="M0 0Q24-22 44-18L52-32 68-24 84-36 100-26Q78 0 0 6Z"/></g>`;
const flower=(x,y,r)=>{let p='';for(let i=0;i<16;i++)p+=`<ellipse cx="0" cy="${-r*.62}" rx="${r*.15}" ry="${r*.4}" transform="rotate(${22.5*i})"/>`;return `<g transform="translate(${x} ${y})"><g fill="${C.yel}" stroke="${C.yelD}" stroke-width="1.5">${p}</g><circle r="${r*.34}" fill="#f5b400" stroke="${C.yelD}" stroke-width="1.5"/></g>`};
const svg=(inner,o={})=>`<svg class="art ${o.cls||''}" viewBox="${o.vb||'0 0 640 480'}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(o.label||'絵')}">${inner}</svg>`;
const ground=(col='#cfe5c5')=>`<rect x="-900" y="-900" width="2440" height="2280" fill="${C.sky}"/><path d="M-900 392H0Q160 362 330 386T640 374H1540V1380H-900Z" fill="${col}"/>`;
const plain=(c='#eaf5fb')=>`<rect x="-900" y="-900" width="2440" height="2280" fill="${c}"/>`;
const phoneSvg=(x,y,w,h,inner='',scr='#fffdf6')=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${w*.11}" fill="${C.ink}"/><rect x="${w*.05}" y="${w*.08}" width="${w*.9}" height="${h-w*.16}" rx="${w*.06}" fill="${scr}"/>${inner}</g>`;
const check=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="24" fill="${C.leaf}"/><path d="M-11 1l8 9L12-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const quest=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="24" fill="${C.yel}" stroke="${C.ink}" stroke-width="3"/><path d="M-8-6q0-9 8-9t8 8q0 5-5 7-3 2-3 5M0 12v1" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/></g>`;
const eyeIcon=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" stroke="${C.ink}" stroke-width="3"><path d="M-22 0Q0-22 22 0Q0 22-22 0Z"/><circle r="7" fill="${C.ink}"/></g>`;
const heart=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 14C-22-2-14-18-4-14Q0-12 0-8Q0-12 4-14C14-18 22-2 0 14Z" fill="#e8674a"/>`;
// 部活の帰りの写真。cover に入れたものは花のシールでかくす
const SPOTS={gate:{x:492,y:246},tag:{x:232,y:436},addr:{x:594,y:150},haru:{x:362,y:342}};
function photo({cover=[],pin=false,zoom}={}){
  const st=(k,r)=>cover.includes(k)?`<g class="pop">${flower(SPOTS[k].x,SPOTS[k].y,r)}</g>`:'';
  let win='';for(let r=0;r<2;r++)for(let c=0;c<6;c++)win+=`<rect x="${46+c*64}" y="${142+r*62}" width="44" height="36" rx="3" fill="#a9d3e6" stroke="#6f97a8" stroke-width="2.5"/><path d="M${68+c*64} ${142+r*62}v36" stroke="#6f97a8" stroke-width="2"/>`;
  const sign=['ポ','ポ','中','学','校'].map((c,i)=>`<text x="492" y="${199+i*28}" font-size="24" text-anchor="middle" font-weight="700" fill="${C.ink}">${c}</text>`).join('')+['ちゅう','がっ','こう'].map((c,i)=>`<text class="srt" x="507" y="${246+i*28}" font-size="9" fill="${C.ink}">${c}</text>`).join('');
  const body=`<rect width="640" height="480" fill="#cfe8f5"/><g fill="#fff"><ellipse cx="520" cy="62" rx="58" ry="17"/><ellipse cx="560" cy="50" rx="36" ry="17"/><ellipse cx="110" cy="36" rx="50" ry="14"/></g>
  <rect x="22" y="112" width="410" height="250" fill="#f8ecd6" stroke="#a08a63" stroke-width="3"/><rect x="14" y="100" width="426" height="18" rx="3" fill="#b98f5e"/><path d="M190 100V62h74v38Z" fill="#f8ecd6" stroke="#a08a63" stroke-width="3"/><circle cx="227" cy="82" r="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M227 74v8l6 4" stroke="${C.ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${win}
  <path d="M0 352H640V480H0Z" fill="#dccfae"/><path d="M0 350H452" stroke="#7fae6c" stroke-width="26"/>
  <rect x="452" y="160" width="80" height="222" rx="4" fill="#c4b9a4" stroke="#8b7f69" stroke-width="3"/><rect x="444" y="148" width="96" height="16" rx="4" fill="#a99c83"/><rect x="470" y="172" width="50" height="146" fill="#fffdf6" stroke="${C.ink}" stroke-width="2.5"/>${sign}
  <path d="M594 0V470" stroke="#9c9c98" stroke-width="22"/><path d="M548 26h92" stroke="#7d7d7a" stroke-width="8"/><rect x="562" y="110" width="66" height="82" rx="5" fill="#2f6f9f" stroke="#fff" stroke-width="3"/>${tx('ポポ町',595,148,19,{fill:'#fff'})}${tx('3-2',595,178,22,{fill:'#fff'})}
  ${at(62,246,2.5,`${bust(CAST.you,'smile')}`)}${at(238,244,2.5,`${bust(CAST.haru,'smile')}`)}
  <g transform="translate(96 384)"><path d="M0 60Q-14 24 0 8" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/><path d="M0 60Q-14 24 0 8" stroke="${CAST.you.cl}" stroke-width="26" stroke-linecap="round"/><g stroke="${CAST.you.skin}" stroke-width="13" stroke-linecap="round"><path d="M-2-18L-12-50M6-18L14-50"/></g><circle cx="2" cy="-8" r="17" fill="${CAST.you.skin}"/></g>
  <rect x="202" y="420" width="62" height="32" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>${tx('ポポタ',233,443,17)}
  ${st('gate',86)}${st('tag',42)}${st('addr',56)}${st('haru',84)}
  ${pin?`<g transform="translate(560 380)" class="pop"><path d="M0 44C-34 4-28-34 0-34S34 4 0 44Z" fill="${C.coral}" stroke="#fff" stroke-width="4"/><circle cy="-6" r="11" fill="#fff"/></g>`:''}`;
  return svg(body,{label:'学校の前で、友だちと写っている写真',vb:zoom||'0 0 640 480',cls:'photo'});
}
// 個人情報のパズル（4つそろうと、だれかわかる）
function puzzle(on,labels=true){
  const L=[['name','本名'],['school','学校の名前'],['tel','電話番号'],['addr','住所']];
  const X=170,Y=62,W=150,H=150;let o=`<defs><clipPath id="pz">${L.map((l,i)=>on.includes(l[0])?`<rect x="${X+(i%2)*W}" y="${Y+(i>>1)*H}" width="${W}" height="${H}"/>`:'').join('')}</clipPath></defs>`;
  o+=`<rect x="${X}" y="${Y}" width="300" height="300" rx="14" fill="#dfe8ea"/><g opacity=".8" fill="#b9c8cd"><path d="M206 362C206 292 266 274 320 274S434 292 434 362Z"/><circle cx="320" cy="190" r="72"/></g>`;
  o+=`<g clip-path="url(#pz)"><rect x="${X}" y="${Y}" width="300" height="300" fill="#fff1b8"/>${at(X,Y,3,bust('you','normal'))}</g>`;
  L.forEach((l,i)=>{const x=X+(i%2)*W,y=Y+(i>>1)*H,a=on.includes(l[0]);
    o+=`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="none" stroke="${C.ink}" stroke-width="${a?4:2.5}" ${a?'':'stroke-dasharray="8 8"'}/>`;
    if(labels){const lx=i%2?556:84,ly=y+80;o+=`<path d="M${i%2?x+W:x} ${ly}h${i%2?14:-14}" stroke="${C.ink}" stroke-width="3"/><rect x="${lx-70}" y="${ly-32}" width="140" height="56" rx="14" fill="${a?C.yel:'#fff'}" stroke="${C.ink}" stroke-width="3"/>`+tx(l[1],lx,ly+10,20)}
    if(!a)o+=`<text x="${x+W/2}" y="${y+W/2+18}" font-size="48" font-weight="700" text-anchor="middle" fill="#fff" stroke="${C.ink}" stroke-width="1">？</text>`});
  return o;
}
const ICON={
  back:'<path d="M20 7l-9 9 9 9"/>',help:'<path d="M11 12q0-6 5-6t5 5q0 3-3 4.500-2 1.500-2 4M16 25v.5"/>',
  snd:'<path d="M5 13v6h5l7 6V7l-7 6ZM21 12q3 4 0 8M24 9q6 7 0 14"/>',mute:'<path d="M5 13v6h5l7 6V7l-7 6ZM22 13l6 6M28 13l-6 6"/>',
  read:'<path d="M6 7h13a3 3 0 013 3v5a3 3 0 01-3 3h-6l-5 5v-5H6a3 3 0 01-3-3v-5a3 3 0 013-3ZM25 9q4 4 0 8M8 11h9M8 14h6"/>',
  stop:'<rect x="9" y="9" width="14" height="14" rx="2"/>',ruby:'',talk:'<path d="M5 6h15a3 3 0 013 3v6a3 3 0 01-3 3h-8l-6 5v-5H5a3 3 0 01-3-3V9a3 3 0 013-3ZM26 13h1a3 3 0 013 3v5a3 3 0 01-3 3v4l-5-4h-6"/>',
  next:'<path d="M12 7l9 9-9 9"/>',redo:'<path d="M8 13a9 9 0 11-1 6M8 6v7h7"/>',lock:'<rect x="8" y="14" width="16" height="12" rx="3"/><path d="M11 14v-3a5 5 0 0110 0v3"/>'};
const ic=(n)=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${ICON[n]}</svg>`;
