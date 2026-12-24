// ── 画面の動き ──
const $=s=>document.querySelector(s);
const S=(s,cls='',tag='p',say)=>`<${tag} class="${cls}" data-say="${esc(say||s)}">${R(s)}</${tag}>`;
const B=(act,arg,label,cls='',icon='')=>`<button type="button" class="btn ${cls}" data-act="${act}" data-arg="${esc(String(arg??''))}">${icon?ic(icon):''}<span data-say="${esc(label)}">${R(label)}</span></button>`;
const done=(()=>{try{return new Set(JSON.parse(sessionStorage.getItem('net_done')||'[]'))}catch(e){return new Set()}})();
const markDone=k=>{done.add(k);try{sessionStorage.setItem('net_done',JSON.stringify([...done]))}catch(e){}};
let cfg=Object.assign({n:3,tel:true,school:'',quiz:6},store.get('cfg',{}));
let ruby=store.get('ruby',true);
let acts={},backTo=null,topic='other',nowText='',alive=0;
const main=$('#main'),sheet=$('#sheet'),intro=$('#intro');
function setNow(t){nowText=t;$('#now span').innerHTML=R(t)}
function toast(t){const e=$('#toast');e.innerHTML=R(t);e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function screen(html,{now,back,on,cls=''}){Voice.stop();alive++;main.className=cls;main.innerHTML=html;main.scrollTop=0;acts=on||{};backTo=back||null;$('#back').hidden=!back;setNow(now)}
// 左（上）に絵、右（下）に文とボタン
const PH=['考える','選ぶ','止まる','結果'];
function play({now,phase,stage,panel,on,back}){
  const ph=phase==null?'':`<ol class="ph" aria-label="いまの段階">${PH.map((p,i)=>`<li class="${i===phase?'on':i<phase?'was':''}"><i>${i+1}</i><b>${R(p)}</b></li>`).join('')}</ol>`;
  screen(`<section id="stage"></section><section id="panel" class="scroll">${ph}${panel}</section>`,{now,back,on,cls:'play'});
  const st=$('#stage');if(typeof stage==='function')stage(st);else st.innerHTML=stage;
}
// ── ホーム ──
function home(){topic='other';
  screen(`<div class="scroll homewrap"><header class="title">${svg(stalk(120,96,150,16)+leaves(122,236,.62)+puff(120,86,66,{miss:3,rot:42})+`<g class="drift">${seed(214,66,68,2.1)}${seed(262,28,60,1.8)}${seed(252,104,80,1.7)}</g>`,{vb:'20 0 270 250',cls:'logo',label:'わた毛が飛ぶたんぽぽ'})}<div><h1 data-say="ちょっと待って、送る前に">${R('ちょっと待って、')}<br>${R('送る前に')}</h1>${S('SNS・ネットの使いかた','sub')}</div></header>
  <div class="gates">
   <button class="gate a" data-act="watch">${svg(plain('#d3ebf7')+phoneSvg(236,60,168,300,`<rect x="22" y="38" width="124" height="120" rx="10" fill="${C.leaf}"/><path d="M70 74l44 24-44 24Z" fill="#fff"/><rect x="22" y="180" width="110" height="14" rx="7" fill="${C.gray}"/><rect x="22" y="208" width="80" height="14" rx="7" fill="${C.gray}"/>`)+eyeIcon(150,210,2.6)+eyeIcon(490,210,2.6),{vb:'60 40 520 340'})}<strong data-say="見るだけ">${R('見るだけ')}</strong>${S('絵の説明を見るよ','', 'small')}</button>
   <button class="gate b" data-act="try">${svg(plain('#dcf0d8')+phoneSvg(236,60,168,300,`<rect x="20" y="40" width="84" height="38" rx="14" fill="${C.sky}"/><rect x="58" y="92" width="88" height="38" rx="14" fill="${C.yel}"/><rect x="20" y="144" width="100" height="38" rx="14" fill="${C.sky}"/><rect x="58" y="210" width="88" height="46" rx="18" fill="${C.leaf}"/>`)+`<g transform="translate(392 300) rotate(-24)" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" fill="${CAST.you.skin}"><path d="M-14 8V-44q0-14 14-14t14 14V-8q30 0 44 14 8 8 4 30l-6 44H2L-34 30q-8-12 2-18 8-4 18 8Z"/></g>`,{vb:'60 40 520 340'})}<strong data-say="さわって試す">${R('さわって試す')}</strong>${S('6つの場面で、選んでみるよ','','small')}</button>
   <button class="gate c" data-act="quiz">${svg(plain('#fff1c2')+`<rect x="150" y="70" width="250" height="290" rx="22" fill="#fff" stroke="${C.ink}" stroke-width="6"/>${[130,200,270].map((y,i)=>`<circle cx="196" cy="${y}" r="17" fill="${i===1?C.leaf:'#fff'}" stroke="${C.ink}" stroke-width="5"/><rect x="232" y="${y-9}" width="${[130,110,122][i]}" height="18" rx="9" fill="${C.gray}"/>`).join('')}<path d="M188 200l7 8 12-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`+quest(462,170,2.6),{vb:'60 40 520 340'})}<strong data-say="問題">${R('問題')}</strong>${S('どうするか、考えるよ','','small')}</button>
  </div><button class="adult" data-act="adult">${R('先生・家の人へ')}</button></div>`,
  {now:'やりたいものを選んでね',on:{watch:watchMenu,try:tryMenu,quiz:quizTop,adult:adultPage},cls:'home'});
}
const card=(i,x,art,mark)=>`<button class="card" data-act="go" data-arg="${i}"><div class="th">${art}</div><span class="ct"><strong data-say="${esc(x.name)}">${R(x.name)}</strong>${S(x.lead,'','small')}</span>${done.has(mark)?`<em class="okm">${R(mark[0]==='w'?'見たよ':'できたよ')}</em>`:''}</button>`;
function watchMenu(){screen(`<div class="scroll menuwrap"><div class="cards n8">${W.map((w,i)=>card(i,w,i===0?W[0].pages[0].s():thumb(w),'w'+w.k)).join('')}</div></div>`,{now:'見たい説明を選んでね',back:home,on:{go:i=>watch(+i,0)}})}
const thumb=w=>({photo:photo(),personal:W[2].pages[2].s(),words:W[3].pages[2].s(),stranger:W[4].pages[1].s(),money:W[5].pages[1].s(),fake:W[6].pages[2].s(),talk:W[7].pages[0].s()}[w.k]);
function tryMenu(){const T={photo:photo({cover:['tag']}),personal:svg(plain()+puzzle(['name'])),group:W[3].pages[0].s(),stranger:W[4].pages[0].s(),money:W[5].pages[0].s(),fake:W[6].pages[0].s()};
  screen(`<div class="scroll menuwrap"><div class="cards n6">${SC.map((s,i)=>card(i,s,T[s.k],'s'+s.k)).join('')}</div></div>`,{now:'試したい場面を選んでね',back:home,on:{go:i=>scene(+i)}})}
const dots=(n,i)=>`<div class="dots" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k===i?'on':k<i?'was':''}"></i>`).join('')}</div>`;
const termBox=k=>`<div class="term"><small>${R('教科書の言葉')}</small>${S(TERMS[k][0],'tn','strong')}${S(TERMS[k][1])}</div>`;
// ── 見るだけ ──
function watch(i,p){const w=W[i],g=w.pages[p],end=p===w.pages.length-1;topic={spread:'photo',words:'group',talk:'other'}[w.k]||w.k;if(end)markDone('w'+w.k);
  play({now:`「${w.name}」を見ているよ`,back:watchMenu,
    stage:g.sp?el=>{const s=new Spread(el,g.lab),my=alive;let t=350;g.sp.forEach((k,n)=>{setTimeout(()=>{if(my!==alive)return;k==='x'?s.erase():s.go(k)},t);t+=k==='x'?0:1700});}:g.s(),
    panel:`${dots(w.pages.length,p)}${S(g.t,'big')}${end?termBox(w.term):''}<div class="foot ${end&&i<W.length-1?'three':''}">${p?B('p',p-1,'もどる','sub','back'):''}${end?(i<W.length-1?B('w',i+1,'次の説明','main','next'):'')+B('m','','説明を選ぶ',i<W.length-1?'sub':'main'):B('p',p+1,'次へ','main','next')}</div>`,
    on:{p:x=>watch(i,+x),w:x=>watch(+x,0),m:watchMenu}})}
// ── 架空のSNS「わたげ」の部品 ──
const snsHead=(t='わたげ')=>`<header class="snsh"><svg viewBox="0 0 80 80" aria-hidden="true">${puff(40,40,34,{n:14})}</svg><b>${R(t)}</b><span>${R('架空のSNS')}</span></header>`;
const sns=(body,t,cls='')=>`<div class="sns ${cls}">${snsHead(t)}<div class="snsb">${body}</div></div>`;
// 声の使い分け：男性の絵の人の言葉は「やまと」、ほかは「おねえさん」
const MEN=['you','riku','teacher','phone'],vo=w=>MEN.includes(w)?'m':'';
const msg=m=>`<div class="msg ${m.me?'me':''}" data-v="${vo(m.me?'you':m.who)}">${m.me?'':m.un?unknownAva():avatar(m.who,m.mood||'normal')}<div><small>${m.me?R('あなた'):R(m.name)}</small><${m.act?`button type="button" data-act="${m.act}" data-arg="${m.arg}"`:'p'} class="bb ${m.cls||''}" data-say="${esc(m.t)}">${R(m.t)}${m.tag?`<em>${R(m.tag)}</em>`:''}</${m.act?'button':'p'}></div></div>`;
const react=(c,extra='')=>`<div class="react"><div class="rb ${c.g===2?'good':''}" data-v="${vo(c.who[0])}" data-say="${esc(c.say)}">${R(c.say)}</div><svg viewBox="0 0 100 100" class="rface" role="img" aria-label="${c.who[1]}">${bust(...c.who)}</svg>${extra}</div>`;
// ── さわって試す ──
let sc=null;
function scene(i){sc={i,d:SC[i],tried:new Set(),asked:false};topic=SC[i].topic;sIntro()}
const nav=()=>({back:tryMenu});
function sIntro(){const d=sc.d;const st={photo:()=>sns(`<div class="post">${photo()}</div>`,'わたげ'),personal:()=>sns(prof(['nick']),'プロフィール'),group:()=>groupChat(),stranger:()=>sns(msg({un:1,name:'ヒナタ',t:STRMSG[0].t}),'メッセージ','chat'),money:()=>gachaStage(0),fake:()=>fakePost()}[d.k]();
  play({now:'どんな場面か、読んでね',phase:0,...nav(),stage:st,panel:`<h2>${R(d.name)}</h2>${S(d.intro,'big')}<div class="foot">${B('n','','始める','main','next')}</div>`,on:{n:()=>EXP[d.k]()}})}
const groupChat=(mine)=>sns(msg({who:'riku',name:'リク',t:'あしたの発表、がんばろう！',mood:'smile'})+msg({who:'haru',name:'ハル',t:'ごめん、絵がまだ終わってない…',mood:'worry'})+(mine?msg({me:1,t:mine}):''),'班のグループ（4人）');
const fakePost=()=>sns(`<article class="fake"><div class="fh">${unknownAva()}<b>${R('まちの うわさ')}</b></div>${S('【拡散希望】\nあした、ポポ中は休みになるらしい！\nみんなに教えて！','ft')}<div class="fw">${svg(plain('#dfe8ea')+`<rect x="150" y="150" width="340" height="230" fill="#f8ecd6" stroke="${C.ink}" stroke-width="5"/><path d="M130 150h380M320 230v150" stroke="${C.ink}" stroke-width="9"/>${[190,250,360,420].map(x=>`<rect x="${x}" y="180" width="36" height="34" fill="#a9d3e6" stroke="${C.ink}" stroke-width="3"/>`).join('')}<path d="M210 260L430 360M430 260L210 360" stroke="${C.coral}" stroke-width="16" stroke-linecap="round"/>`,{vb:'60 110 520 290',label:'学校にバツがついた絵'})}</div></article>`,'わたげ');
const prof=(on)=>`<div class="prof">${avatar('you','smile','#fff1b8')}<dl>${PROFILE.filter(p=>on.includes(p.k)).map(p=>`<div class="${p.p?'pv':''}"><dt>${R(p.t)}</dt><dd>${R(p.v)}</dd></div>`).join('')}</dl></div>`;
const EXP={
  photo(){const found=new Set(),keys=['gate','tag','addr','haru'];const S0={gate:[76.9,51,17,38],tag:[36.4,90,17,15],addr:[93,31,13,22],haru:[56.6,72,17,30]};
    const draw=()=>{const all=found.size===4;play({now:all?'全部見つけたよ':'写真の中の「わかるもの」をさがしてね',phase:0,...nav(),
      stage:sns(`<div class="post spots">${photo()}${keys.map(k=>{const[x,y,w,h]=S0[k];return `<button type="button" class="spot ${found.has(k)?'got':''}" data-act="f" data-arg="${k}" aria-label="${found.has(k)?SPOTINFO[k][0]:'写真の一部'}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${found.has(k)?`<i>${keys.indexOf(k)+1}</i>`:''}</button>`}).join('')}</div>`),
      panel:`${S(all?'写真1枚から、こんなにわかるんだね。':'場所や、だれなのかが、わかるものがあるよ。タップしてね。','big')}<ul class="finds">${keys.map((k,i)=>found.has(k)?`<li class="got"><i>${i+1}</i><div>${S(SPOTINFO[k][0],'','strong')}${S(SPOTINFO[k][1],'','span')}</div></li>`:`<li><i>${i+1}</i><div>？</div></li>`).join('')}</ul><div class="foot">${all?B('n','','次へ','main','next'):B('h','','ヒントを見る','sub')}</div>`,
      on:{f:k=>{if(!found.has(k)){found.add(k);SFX.good();draw()}},h:()=>{const k=keys.find(k=>!found.has(k));const e=document.querySelector(`.spot[data-arg=${k}]`);e.classList.remove('hint');void e.offsetWidth;e.classList.add('hint')},n:choose}})};draw()},
  personal(){sc.on=sc.on||['nick'];const pv=()=>sc.on.filter(k=>PROFILE.find(p=>p.k===k).p);
    const draw=()=>{const keep=$('#panel')?.scrollTop||0;play({now:'プロフィールに書くものを選んでね',phase:0,...nav(),stage:`<div class="duo">${sns(prof(sc.on),'プロフィール')}<div class="pz">${svg(puzzle(pv()),{vb:'0 40 640 340',label:`だれかわかるパズル。${pv().length}つうまっている`})}${S(['これだけでは、だれかわからないよ。','少し、わかってきたよ。','かなり、わかってきたよ。','ほとんど、だれかわかるよ。','だれなのか、わかってしまうよ。'][pv().length],'pzt')}</div></div>`,
      panel:`${S('書くものだけ、「書く」にしてね。','big')}<div class="togs">${PROFILE.map(p=>{const o=sc.on.includes(p.k);return `<button type="button" class="tog" role="switch" aria-checked="${o}" data-act="t" data-arg="${p.k}"><span data-say="${esc(p.t+'、'+(o?'書く':'書かない'))}">${R(p.t)}</span><em>${R(o?'書く':'書かない')}</em></button>`}).join('')}</div><div class="foot">${B('n','','これで公開する','main','next')}</div>`,
      on:{t:k=>{const i=sc.on.indexOf(k);i<0?sc.on.push(k):sc.on.splice(i,1);SFX.tap();draw()},n:()=>{const v=pv();const names=v.map(k=>PROFILE.find(p=>p.k===k).t);
        pause(v.length?{g:v.length>1?0:1,t:`${names.join('、')}を書いて公開する`,scope:'all',who:['you','worry'],say:'知らない人に、わたしのことが伝わってしまった。',pz:v,r:[`知らない人も、あなたの${names.join('、')}を、見られるようになったよ。`,'ひとつだけでも、ほかの投稿と合わせると、だれかわかることがあるよ。']}:{g:2,t:'個人情報を書かないで公開する',scope:'all',who:['you','smile'],say:'好きなもののことで、話せる人が見つかるといいな。',pz:[],r:['プロフィールは、知らない人も見られるもの。','だれかわかる情報を書かないで、安全に楽しめるね。']},draw)}}});$('#panel').scrollTop=keep};draw()},
  group(){let pick=null;const A=[['worry','困っている','そうだね。「ごめん」や「…」から、困っていそうだね。'],['sad','悲しい','そうかもしれないね。言いにくいことを、がんばって伝えたのかも。'],['smile','ふざけている','文字だけだと、そう読めることもあるね。でも「ごめん」とも書いているね。']];
    const draw=()=>play({now:'ハルの気持ちを考えてね',phase:0,...nav(),stage:groupChat(),panel:`${S('ハルは、どんな気持ちかな？','big')}<div class="faces">${A.map((a,i)=>`<button type="button" class="face ${pick===i?'on':''}" aria-pressed="${pick===i}" data-act="p" data-arg="${i}"><svg viewBox="0 0 100 100" aria-hidden="true">${bust('haru',a[0])}</svg><span data-say="${a[1]}">${R(a[1])}</span></button>`).join('')}</div>${pick==null?'':S(A[pick][2],'note')}<div class="foot">${pick==null?'':B('n','','返事を選ぶ','main','next')}</div>`,on:{p:i=>{pick=+i;SFX.tap();draw()},n:choose}});draw()},
  stranger(){const seen=new Set();let last=null,shown=1;
    const draw=()=>{const f=[...seen].filter(i=>STRMSG[i].f).length,all=f===3;play({now:all?'3つの合図に気づいたね':'気になる言葉をタップしてね',phase:0,...nav(),
      stage:sns(STRMSG.map((m,i)=>msg({un:1,name:'ヒナタ',t:m.t,act:'m',arg:i,cls:seen.has(i)?(m.f?'flag':'seen'):'',tag:seen.has(i)&&m.f?m.n:''})).join(''),'メッセージ','chat'),
      panel:`${S(all?'この3つは、相談する合図だよ。':'連絡が続いているよ。「あれ？」と思う言葉は、どれかな？','big')}<div class="count">${R('見つけた合図')} <b>${f}</b> / 3</div>${last==null?'':S(STRMSG[last].w,'note')}<div class="foot">${all?B('n','','次へ','main','next'):''}</div>`,
      on:{m:i=>{last=+i;if(!seen.has(+i)&&STRMSG[i].f)SFX.good();else SFX.tap();seen.add(+i);const y=$('.snsb').scrollTop;draw();$('.snsb').scrollTop=y},n:choose}})};draw()},
  money(){let n=0,hit=0,lastR=null;const draw=()=>play({now:'ためしに、ガチャを引いてみてね',phase:0,...nav(),stage:gachaStage(n,lastR),
      panel:`${S(n?`${n}回引いたよ。使ったお金は、${n*300}円だよ。`:'これは練習だから、本物のお金はへらないよ。1回300円だよ。','big')}${n>=10?S(hit?'めずらしく当たったね。でも、次も当たるとはかぎらないよ。':'まだ当たらないね。1%は、100回引いても当たらない人が、100人のうち37人くらいいる割合だよ。','note'):''}${n>=30?S('「あと少しで当たるかも」と思っても、当たりやすさは同じだよ。','note'):''}<div class="pair">${B('g',1,'1回引く','sub')}${B('g',10,'10回引く','sub')}</div><div class="foot">${n>=10?B('n','','次へ','main','next'):''}</div>`,
      on:{g:c=>{lastR=[];for(let k=0;k<+c;k++){const h=Math.random()<.01;hit+=h;lastR.push(h)}n+=+c;SFX.tap();draw()},n:choose}});draw()},
  fake(){const seen=new Set();let cur=null;const draw=()=>play({now:seen.size===3?'3つとも、たしかめたね':'3つのことを、たしかめてね',phase:0,...nav(),
      stage:cur==null?fakePost():`<div class="stack">${fakePost()}<div class="magn pop"><small>${R(FAKECHK[cur].n)}</small>${S(FAKECHK[cur].a)}</div></div>`,
      panel:`${S(seen.size===3?'この情報は、本当ではなさそうだね。':'本当の情報かな？ ボタンをおして、たしかめてね。','big')}<div class="chks">${FAKECHK.map((c,i)=>`<button type="button" class="chk ${seen.has(i)?'seen':''} ${cur===i?'cur':''}" data-act="c" data-arg="${i}"><span data-say="${c.t}">${R(c.t)}</span><em>${seen.has(i)?R('見た'):R('調べる')}</em></button>`).join('')}</div><div class="foot">${seen.size===3?B('n','','次へ','main','next'):''}</div>`,
      on:{c:i=>{cur=+i;seen.add(cur);SFX.tap();draw()},n:choose}});draw()}
};
function gachaStage(n,last){const yen=n*300;return `<div class="game"><header>${R('ポポクエスト')}<span>${R('架空のゲーム')}</span></header><div class="gm">${svg(`<path d="M190 300h260l24 150H166Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="6"/><circle cx="320" cy="180" r="150" fill="#eef8fb" stroke="${C.ink}" stroke-width="6"/>${[[230,240],[290,262],[352,262],[410,238],[260,190],[322,204],[382,184],[240,140],[300,142],[360,130],[402,132]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="29" fill="${['#f7b39c',C.yel,'#a9d3e6','#c9e3bd'][i%4]}" stroke="${C.ink}" stroke-width="4"/><path d="M-29 0h58" stroke="${C.ink}" stroke-width="4"/></g>`).join('')}<circle cx="320" cy="372" r="34" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M320 350v44" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><g transform="rotate(-8 320 40)"><rect x="170" y="8" width="300" height="60" rx="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>${tx('当たる割合 1%',320,52,28,{fill:'#fff'})}</g>`,{vb:'120 -14 400 474',label:'ガチャの機械。当たる割合は1%'})}</div>${last?`<div class="res">${last.map(h=>`<i class="${h?'hit':''}">${R(h?'当たり':'ふつう')}</i>`).join('')}</div>`:''}<div class="yen"><span>${R('使ったお金（練習）')}</span><b>${yen.toLocaleString()}${R('円')}</b></div></div>`}
function choose(){const d=sc.d;let L=d.choices.map((c,i)=>[c,i]);if(cfg.n===2)L=L.filter(([c])=>c.g!==1);
  if(!sc.order)sc.order=shuffle(L.map(l=>l[1]));
  const st={photo:()=>sns(`<div class="post">${photo()}</div>`),group:()=>groupChat(),stranger:()=>sns(STRMSG.map(m=>msg({un:1,name:'ヒナタ',t:m.t,cls:m.f?'flag':'',tag:m.f?m.n:''})).join(''),'メッセージ','chat'),money:()=>gachaStage(0),fake:()=>fakePost()}[d.k];
  play({now:'どうするか、選んでね',phase:1,...nav(),stage:st(),panel:`${S({photo:'この写真、どうする？',group:'ハルに、どう返事する？',stranger:'ヒナタさんに、どうする？',money:'ガチャ、どうする？',fake:'この投稿、どうする？'}[d.k],'big')}<div class="opts">${sc.order.map(i=>`<button type="button" class="opt" data-act="c" data-arg="${i}"><span data-say="${esc(d.choices[i].t)}">${R(d.choices[i].t)}</span>${sc.tried.has(i)?`<em>${R('試した')}</em>`:''}</button>`).join('')}</div>${S('どれを選んでも、選び直せるよ。','hintline')}`,on:{c:i=>pause(d.choices[i],choose,+i)}})}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 送る前に止まる：だれが見る？
const WHOSEE={all:'知らない人まで、だれでも見られるよ。',friends:'友だちが見るよ。友だちが保存して、外に出ることもあるよ。',group:'グループの人が見るよ。画面を保存して、ほかの人に見せることもできるよ。',one:'相手が見るよ。相手がだれに見せるかは、わからないよ。',none:'まだ、だれにも広がっていないよ。',buy:'家の人のお金から、はらうことになるよ。',keep:'お金は、へっていないよ。'};
function pause(c,again,idx){const money=/buy|keep/.test(c.scope),reply=sc.d.k==='stranger'&&c.g===1;
  play({now:money?'買う前に、ひと息ついてね':'送る前に、ひと息ついてね',phase:2,back:again,
    stage:money?svg(plain()+wallet(170,230)+(c.pay?`<path d="M290 240h90" stroke="${C.ink}" stroke-width="8"/><path d="M404 240l-32-20v40Z" fill="${C.ink}"/><g class="pop">${`<rect x="424" y="176" width="186" height="120" rx="16" fill="#d9efd6" stroke="${C.ink}" stroke-width="5"/>`+tx(c.pay+'円',517,252,42)}</g>`:`${bub(330,150,270,120,'l')}${tx('そのまま',465,205,30)}${tx('残っているよ',465,250,30)}`),{label:'家の人のさいふとお金'}):
      el=>{const lab=sc.d.k==='group'?['グループの人','ほかの友だち','知らない人']:undefined,s=new Spread(el,lab,sc.d.k==='group'?3:8),my=alive,go=(k,t,o)=>setTimeout(()=>my===alive&&s.go(k,o),t);
        if(c.scope==='all'){go(0,300);go(1,1500);go(2,2900)}if(c.scope==='friends'){go(0,300);go(1,2200,1)}if(c.scope==='group'){go(0,300);go(1,2200,2)}if(c.scope==='one'){go(2,300,1);go(2,2200,5)}},
    panel:`<div class="chosen"><small>${R('選んだこと')}</small>${S(c.t)}</div><div class="breath" id="breath">${`<svg viewBox="0 0 100 100" aria-hidden="true">${puff(50,50,40)}</svg>`}<b>3</b>${S('ゆっくり、息をしてね','','span')}</div><div id="after" class="after" hidden>${S(money?'お金は、どうなる？':'だれが見る？','q')}${S(reply?'返事は相手だけが見るよ。広がることはなさそうだね。':WHOSEE[c.scope],'big')}<div class="foot col">${B('go','',c.g===2||c.scope==='none'||c.scope==='keep'?'これで進む':'このまま進んでみる','main','next')}${B('re','','選び直す','sub','redo')}</div></div>`,
    on:{go:()=>result(c,again,idx),re:again}});
  const my=alive;let n=3;const tick=()=>{if(my!==alive)return;n--;const b=$('#breath b');if(n>0){b.textContent=n;setTimeout(tick,1000)}else{$('#breath').hidden=true;$('#after').hidden=false;SFX.tone(660,0,.25,.04)}};setTimeout(tick,1000)}
function result(c,again,idx){const d=sc.d;if(idx!=null)sc.tried.add(idx);c.g===2?SFX.good():SFX.think();
  let extra='';if(c.side)extra=`<div class="side">${unknownAva()}<div><small>${R(c.side[0])}</small><p data-say="${esc(c.side[1])}">${R(c.side[1])}</p></div></div>`;
  if(c.cover&&c.g===2)extra=`<div class="mini">${photo({cover:c.cover})}</div>`;if(c.pz)extra=`<div class="mini p">${svg(puzzle(c.pz,false),{vb:'150 50 340 330',label:'パズル'})}</div>`;
  const good=c.g===2;
  play({now:good?'どうなったか、見てみよう':'選び直して、くらべてみてね',phase:3,back:again,stage:`<div class="rs ${good?'good':''}">${react(c,extra)}</div>`,
    panel:`<h2 class="rh ${good?'good':''}">${ic(good?'talk':'redo')}<span>${R(good?'安心して進めたね':['こんなことが、起きるかも','ここまで、いいね。あと少し'][c.g])}</span></h2>${S(c.r[0],'big')}${S(c.r[1])}<div class="foot col">${good?B('m','','まとめを見る','main','next')+B('re','','ほかの選び方も試す','sub','redo'):d.k==='stranger'?B('talk','','相談の言い方を練習する','main','talk')+B('re','','選び直す','sub','redo'):B('re','','選び直す','main','redo')+B('talk','','相談の言い方を練習する','talk','talk')}</div>`,
    on:{re:again,m:matome,talk:()=>openTalk()}})}
const FIELD=`<svg viewBox="0 0 640 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 92Q160 70 330 88T640 78V130H0Z" fill="#cfe5c5"/>${stalk(500,44,62,8)}${puff(500,36,28,{miss:3,rot:40})}${stalk(560,66,40,-6)}${flower(560,62,16)}${stalk(90,68,40,6)}${flower(90,62,16)}${seed(552,16,64,1)}${seed(590,30,72,.9)}</svg>`;
function matome(){const d=sc.d;markDone('s'+d.k);const nx=(sc.i+1)%SC.length;
  play({now:'大事なことを、たしかめてね',back:tryMenu,stage:`<div class="sum">${S(`「${d.name}」のポイント`,'st','h2')}<ol>${d.points.map((p,i)=>`<li><i>${i+1}</i>${S(p)}</li>`).join('')}</ol>${FIELD}</div>`,
    panel:`${S('困ったら、止まって、考えて、相談する。','big')}${termBox(d.term)}<div class="foot col">${done.size&&SC.every(s=>done.has('s'+s.k))?B('q','','問題に進む','main','next'):B('n',nx,'次の場面へ','main','next')}${B('talk','','相談の言い方を練習する','talk','talk')}${B('m','','場面を選ぶ','sub')}</div>`,
    on:{n:x=>scene(+x),m:tryMenu,q:quizTop,talk:()=>openTalk()}})}
// ── 問題 ──
const QART={photo:()=>photo(),puzzle:()=>W[2].pages[1].s(),erase:()=>svg(plain()+phoneSvg(60,90,180,310,`<rect x="24" y="44" width="132" height="120" rx="10" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="9 9"/>${tx('消した',90,118,26)}`)+[[380,150],[520,210],[400,320]].map(([x,y])=>`<g>${phoneSvg(x-42,y-70,84,130,`<rect x="12" y="24" width="60" height="50" rx="6" fill="${C.yel}"/>`)}${quest(x+44,y-62,.8)}</g>`).join('')+`<path d="M258 230h60" stroke="${C.ink}" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>`),
  wait:()=>svg(plain()+at(40,190,2.7,bust('you','think'))+bub(300,80,250,86,'bl')+tx('あしたの持ち物は？',425,133,23)+`<g fill="none" stroke="${C.ink}" stroke-width="5"><circle cx="450" cy="310" r="66" fill="#fff"/><path d="M450 268v42l28 18" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  anger:()=>svg(plain('#ffe9dc')+at(180,170,3,bust('you','think'))+`<path d="M420 90c-20 26 26 30 4 62M464 78c-20 26 26 30 4 62M508 90c-20 26 26 30 4 62" fill="none" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>`),
  secret:()=>svg(plain()+`<svg x="50" y="150" width="190" height="190" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#dfe6e9"/><path d="M16 94C18 70 34 64 50 64S82 70 84 94" fill="#93a5ad"/><circle cx="50" cy="42" r="20" fill="#93a5ad"/></svg>`+bub(280,150,320,150,'l')+tx('ふたりだけの',440,212,32)+tx('ひみつね',440,264,32)),
  mask:()=>W[4].pages[1].s(),coin:()=>W[5].pages[1].s(),gacha:()=>`<div class="qg">${gachaStage(0).match(/<svg[\s\S]*<\/svg>/)[0]}</div>`,news:()=>svg(plain('#fff6d6')+at(30,200,2.7,bust('nagi','wow'))+bub(270,90,320,150,'bl')+tx('急いで広めて！',430,180,36)),
  lock:()=>svg(plain()+at(30,210,2.5,bust('you','think'))+at(370,210,2.5,bust('riku','smile'))+bub(330,50,270,110,'br')+tx('パスワード教えて',465,114,26)+`<g transform="translate(150 60)"><rect x="-6" y="50" width="100" height="78" rx="14" fill="${C.yel}" stroke="${C.ink}" stroke-width="5"/><path d="M14 50V30a30 30 0 0160 0v20" fill="none" stroke="${C.ink}" stroke-width="8"/><circle cx="44" cy="84" r="9" fill="${C.ink}"/></g>`),
  talk:()=>W[7].pages[0].s()};
let qz=null;
function quizTop(){topic='other';screen(`<div class="scroll qtop">${svg(ground()+at(40,200,2.7,bust('you','think'))+quest(310,110,1.9)+stalk(510,200,220,14)+leaves(512,430,.9)+puff(510,190,86),{label:'考えている人とたんぽぽ'})}<div class="qtx">${S('困りそうな場面が出るよ。あなたなら、どうする？','big')}${S('まちがえても、何回でも選び直せるよ。')}<div class="foot col">${B('s',6,'6問やってみる','main','next')}${B('s',12,'12問ぜんぶやってみる','sub')}</div></div></div>`,{now:'問題の数を選んでね',back:home,on:{s:n=>{let L=shuffle(QUIZ.map((_,i)=>i));if(+n===6){const G=[[0,1,2],[3,4],[5,6],[7,8],[9,10],[11]];L=shuffle(G.map(g=>shuffle(g)[0]))}qz={L,p:0,first:0,rev:[]};ask()}}})}
function ask(){const q=QUIZ[qz.L[qz.p]];topic={photo:'photo',puzzle:'personal',erase:'photo',wait:'group',anger:'group',secret:'stranger',mask:'stranger',coin:'money',gacha:'money',news:'fake',lock:'personal',talk:'stranger'}[q.i];
  let ord=shuffle([0,1,2]);if(cfg.n===2)ord=ord.filter(i=>i!==2);const no=new Set();let ok=false,last=null;
  const draw=()=>{play({now:ok?'理由を読んでね':'いちばん安心な方法を選んでね',back:quizTop,stage:QART[q.i](),
    panel:`<div class="qn">${R('問題')} ${qz.p+1} <small>/ ${qz.L.length}</small></div>${S(q.q,'big')}<div class="opts">${ord.map(i=>{const r=ok&&q.o[i][2],x=no.has(i);return `<button type="button" class="opt ${r?'right':x?'no':''}" ${ok||x?'disabled':''} data-act="a" data-arg="${i}"><span data-say="${esc(q.o[i][0])}">${R(q.o[i][0])}</span>${r?`<em>○ ${R('これが安心')}</em>`:x?`<em>${R('ほかを見てみよう')}</em>`:''}</button>`}).join('')}</div>${last==null?'':`<div class="why ${ok?'good':''}">${S(ok?'○ そうだね。':'もう一度、考えてみてね。','','strong')}${S(q.o[last][1])}</div>`}<div class="foot">${ok?B('n','',qz.p<qz.L.length-1?'次の問題':'結果を見る','main','next'):''}</div>`,
    on:{a:i=>{last=+i;if(q.o[i][2]){ok=true;SFX.good();if(!no.size)qz.first++;else qz.rev.push(qz.L[qz.p])}else{no.add(+i);SFX.think()}draw();const p=$('#panel');requestAnimationFrame(()=>{const t=(ok&&$('#panel .foot'))||$('.why');t&&t.scrollIntoView({block:'nearest',behavior:'smooth'})})},n:()=>{qz.p++;qz.p<qz.L.length?ask():quizEnd()}}})};draw()}
function quizEnd(){topic='other';markDone('quiz');const list=[...new Set([...qz.rev,...qz.L])].slice(0,4);SFX.good();
  play({now:'さいごまで考えられたね',back:home,stage:`<div class="sum">${S('おぼえておきたいこと','st','h2')}<ol>${list.map((i,k)=>`<li><i>${k+1}</i>${S(QUIZ[i].o[0][0])}</li>`).join('')}</ol>${FIELD}</div>`,
    panel:`${S(`${qz.L.length}問、全部考えられたね。`,'big')}${S(`1回目で選べた問題は、${qz.first}問だよ。`)}${S('選び直した問題も、理由がわかればだいじょうぶ。','note')}<div class="foot col">${B('q','','もう一度やる','main','redo')}${B('t','','場面で試す','sub')}${B('h','','最初の画面へ','sub')}</div>`,on:{q:quizTop,t:tryMenu,h:home}})}
// ── 相談する（いつでも開ける） ──
let tk=null,tkActs={},tkNow='';
function openTalk(){if(!sheet.hidden)return;Voice.stop();tk={s:0,back:nowText};sheet.hidden=false;document.body.classList.add('talking');$('#back').hidden=false;tkDraw()}
function closeTalk(){Voice.stop();sheet.hidden=true;sheet.innerHTML='';document.body.classList.remove('talking');$('#back').hidden=!backTo;setNow(tk.back)}
const line=()=>{const w=tk.w,t=tk.t,a=tk.a,c=w.cas;return[w.call,c?t.c:t.p,c?a.c:a.p]};
function tkDraw(){Voice.stop();const st=(n)=>`<ol class="tsteps">${['だれに','どんなこと','お願い','言ってみる'].map((x,i)=>`<li class="${i===n?'on':i<n?'was':''}"><i>${i+1}</i><b>${R(x)}</b></li>`).join('')}</ol>`;
  const grid=(arr,act,fn,cls)=>`<div class="tg ${cls}">${arr.map((x,i)=>`<button type="button" class="tc ${cls==='tp'&&x.k===topic?'rec':''}" data-act="${act}" data-arg="${i}">${fn(x)}<span data-say="${esc(x.name)}">${R(x.name)}</span>${cls==='tp'&&x.k===topic&&topic!=='other'?`<em>${R('今の場面')}</em>`:''}</button>`).join('')}</div>`;
  let h='',now='';
  if(tk.s===0){now='だれに話すか、選んでね';h=st(0)+S('だれになら、話しやすいかな？','big')+grid(WHO,'w',x=>`<svg viewBox="0 0 100 100" aria-hidden="true">${bust(x.cast,'smile')}</svg>`,'wh')+`<div class="foot">${B('x','','相談をとじる','sub')}${cfg.tel||cfg.school?B('tel','','相談先を見る','sub','talk'):''}</div>`}
  if(tk.s===1){now='困っていることを選んでね';h=st(1)+S('どんなことを話す？','big')+grid(TOPIC,'t',()=>'','tp')+`<div class="foot">${B('b','','もどる','sub','back')}</div>`}
  if(tk.s===2){now='お願いしたいことを選んでね';h=st(2)+S('どうしてほしい？','big')+grid(ASK,'a',()=>'','as')+`<div class="foot">${B('b','','もどる','sub','back')}</div>`}
  if(tk.s===3){const L=line();now='声に出して、言ってみてね';h=st(3)+`<div class="say2"><div class="ln" data-v="${vo('you')}">${L.map(x=>S(x)).join('')}</div><svg viewBox="0 0 100 100" aria-hidden="true">${bust('you','normal')}</svg></div>${S('言いにくいときは、この画面を見せてもいいよ。','cen')}<div class="foot">${B('b','','もどる','sub','back')}${B('ok','','言ってみた','main','next')}</div>`}
  if(tk.s===4){now='相談の練習ができたね';h=`<div class="say2 r"><svg viewBox="0 0 100 100" aria-hidden="true">${bust(tk.w.cast,'smile')}</svg><div class="ln" data-v="${vo(tk.w.cast)}">${S(tk.a.r)}</div></div>${S('本当に困ったときも、同じように話していいよ。すぐに伝わらなかったら、べつの大人にも話してね。','cen')}<div class="foot">${B('again','','ほかの言い方も作る','sub','redo')}${cfg.tel||cfg.school?B('tel','','相談先を見る','sub','talk'):''}${B('x','','前の画面にもどる','main')}</div>`}
  if(tk.s===5){now='相談先を、たしかめてね';h=S('まず、近くの大人に話してね。電話で相談することもできるよ。','big')+(cfg.school?`<div class="sch"><small>${R('学校の相談先')}</small>${S(cfg.school)}</div>`:'')+(cfg.tel?`<ul class="tels">${TEL.map(t=>`<li>${S(t.n,'','strong')}<b data-say="${t.say}">${t.no}</b>${S(t.d)}<small>${R(t.t)}</small></li>`).join('')}</ul>${S('今すぐ危ないときは、近くの大人をよんで、110番だよ。','cen')}`:'')+`<div class="foot">${B('b0','','もどる','sub','back')}${B('x','','相談をとじる','main')}</div>`}
  sheet.innerHTML=`<div class="scroll tin s${tk.s}">${h}</div>`;setNow(now);
  tkActs={w:i=>{tk.w=WHO[i];tk.s=1;tkDraw()},t:i=>{tk.t=TOPIC[i];tk.s=2;tkDraw()},a:i=>{tk.a=ASK[i];tk.s=3;tkDraw()},b:()=>{tk.s--;tkDraw()},b0:()=>{tk.s=tk.from||0;tkDraw()},ok:()=>{tk.s=4;SFX.good();tkDraw()},again:()=>{tk.s=0;tkDraw()},tel:()=>{tk.from=tk.s;tk.s=5;tkDraw()},x:closeTalk}}
// ── 最初の説明 ──
const INTRO=[
  {t:'送る前に止まって考える練習を、するアプリだよ。',h:'何がわかるの？',s:()=>W[0].pages[0].s()},
  {t:'出てくるSNSも人も、全部つくりもの。失敗しても、だいじょうぶ。',h:'練習だから安心',s:()=>svg(plain('#eaf6e6')+at(30,210,2.6,bust('you','smile'))+phoneSvg(330,50,220,380,`<svg x="66" y="40" width="88" height="88" viewBox="0 0 80 80">${puff(40,40,34,{n:14})}</svg>${tx('わたげ',110,168,30)}<rect x="28" y="196" width="164" height="54" rx="16" fill="${C.yel}" stroke="${C.ink}" stroke-width="3"/>${tx('練習用',110,234,26)}<rect x="28" y="270" width="164" height="50" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/>${tx('選び直す',110,306,22)}`)+check(268,150,1.5),{label:'練習用のSNS'})},
  {t:'考える。選ぶ。送る前に、一度止まる。この順番で進むよ。',h:'進み方',s:()=>svg(plain('#fff6d6')+[['考える',`<g transform="translate(-60 -62) scale(1.2)">${bust('you','think')}</g>`],['選ぶ',`<rect x="-52" y="-46" width="104" height="34" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-52" y="6" width="104" height="34" rx="12" fill="${C.leaf}" stroke="${C.ink}" stroke-width="4"/>`],['止まる',puff(0,0,50)]].map(([a,b],i)=>`<g class="pop" style="animation-delay:${i*.4}s"><g transform="translate(${118+i*202} 200)"><rect x="-86" y="-90" width="172" height="250" rx="26" fill="#fff" stroke="${C.ink}" stroke-width="4"/>${b}</g>${tx(a,118+i*202,326,33)}</g>`).join(''),{label:'考える、選ぶ、止まる'})},
  {t:'このボタンは、いつおしてもいいよ。',h:'さわり方',keys:1}
];
let inI=0;
function openIntro(){Voice.stop();inI=0;intro.hidden=false;introDraw()}
function closeIntro(){Voice.stop();intro.hidden=true;intro.innerHTML='';try{sessionStorage.setItem('net_intro','1')}catch(e){}}
function introDraw(){Voice.stop();const p=INTRO[inI],end=inI===INTRO.length-1;
  const keys=[['talk','相談する','困ったときの言い方を、作れるよ','talk'],['read','読み上げ','画面の文を、声で読むよ',''],['rb','ふりがな','出したり、消したりできるよ',''],['snd','音','音を、消せるよ',''],['help','説明','この説明を、もう一度見られるよ','']];
  intro.innerHTML=`<div class="ibox" role="dialog" aria-modal="true" aria-label="説明"><div class="ih">${dots(INTRO.length,inI)}<button type="button" class="skip" data-act="skip">${R(end?'とじる':'飛ばす')}</button></div><div class="iart">${p.keys?`<ul class="keys">${keys.map(k=>`<li><i class="${k[3]}">${k[0]==='rb'?'<b class="aic">あ</b>':ic(k[0])}</i><div>${S(k[1],'','strong')}${S(k[2],'','span')}</div></li>`).join('')}</ul>`:p.s()}</div><div class="itx">${S(p.h,'ihd','h2')}${S(p.t,'big')}${inI?'':'<p class="cred">こえ：ぴよよみあげ（chibi-tts / chibi-runtime / chibi-yomi）と「おねえさん」のこえ　<br>Copyright 2026 Sakasegawa (simulacra-inc)　Apache License 2.0</p>'}<div class="foot">${inI?B('ib','','もどる','sub','back'):''}${B('iread','','読み上げ','sub','read')}${end?B('skip','','始める','main','next'):B('in','','次へ','main','next')}</div></div></div>`}
const introActs={skip:closeIntro,in:()=>{inI++;introDraw()},ib:()=>{inI--;introDraw()},iread:()=>readNow()};
// ── 先生・家の人へ ──
function adultPage(){const draw=()=>{const y=$('.adultp')?.scrollTop||0;screen(`<div class="scroll adultp"><article>
  <h2>${R('ねらい')}</h2><p>${R('困りそうな場面で、止まって考え、大人に相談できるようになることを、目的にしています。失敗を責める表現や、大きな警告音は使っていません。')}</p>
  <h2>${R('授業での使い方（例）')}</h2><ol><li>${R('「見るだけ」の「投稿の広がり方」を、大きな画面で全員で見る。')}</li><li>${R('「さわって試す」から1つ選び、よくない選び方も試して、どうなるかをくらべる。')}</li><li>${R('「相談する」で文を作り、二人組で声に出して練習する。')}</li></ol>
  <h2>${R('設定（この端末だけに残ります）')}</h2>
  <div class="set"><span>${R('選択肢の数')}</span><div class="stp"><b>${cfg.n}</b><button type="button" data-act="n" data-arg="3" aria-label="ふやす">△</button><button type="button" data-act="n" data-arg="2" aria-label="へらす">▽</button></div></div>
  <div class="set"><span>${R('電話の相談先を表示する')}</span><button type="button" class="tog sm" role="switch" aria-checked="${cfg.tel}" data-act="tel"><em>${R(cfg.tel?'表示する':'表示しない')}</em></button></div>
  <label class="set col"><span>${R('学校の相談先（「相談先を見る」に出ます）')}</span><input id="schin" maxlength="60" value="${esc(cfg.school)}" placeholder="例：1階の相談室　月・水の昼休み"></label>
  <h2>${R('お願い')}</h2><p>${R('このアプリの練習中に、実際に困っていることを話してくれる生徒がいるかもしれません。画面の外でも、話を聞ける時間を用意してください。')}</p>
  <h2>${R('内容の確認に使ったページ')}</h2><ul class="src">
  <li>文部科学省「24時間子供SOSダイヤル」 mext.go.jp/a_menu/shotou/seitoshidou/1306988.htm</li><li>法務省「こどもの人権110番」 moj.go.jp/JINKEN/jinken112.html</li><li>消費者庁「消費者ホットライン」 caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/</li><li>警察庁「令和7年版 犯罪被害者白書」相談先一覧（#9110） npa.go.jp/hanzaihigai/whitepaper/2025/</li><li>総務省「インターネットトラブル事例集」 soumu.go.jp/use_the_internet_wisely/trouble/</li><li>国民生活センター（子どものオンラインゲーム課金） kokusen.go.jp/news/data/n-20240313_1.html</li><li>文部科学省「中学校学習指導要領解説 技術・家庭編」</li></ul>
  <p class="fine">電話番号と受付時間は、2026年12月23日に確認しました。変わることがあるので、使う前に各ページで確かめてください。出てくるSNS、ゲーム、学校、町、人は、すべて架空のものです。人数や金額は、説明のための例です。</p>
  <p class="fine">読み上げは「ぴよよみあげ」を使っています。声は、男性の人物が「やまと」、女性の人物と説明の文が「おねえさん」です。アプリを開いたときに声のデータを読みこみます。用意が間に合わないときや、使えないときは、端末の声で読みます。</p>
  <p class="fine">chibi-tts / chibi-runtime / chibi-yomi：Copyright 2026 Sakasegawa (simulacra-inc)、Apache License 2.0<br>「おねえさん」の声：chibi-ttsの声の追加機能で学習したモデル。Copyright 2026 Sakasegawa、Apache License 2.0</p></article></div>`,
  {now:'大人の方へのページです',back:()=>{sv();home()},on:{n:v=>{sv();cfg.n=+v;store.set('cfg',cfg);draw()},tel:()=>{sv();cfg.tel=!cfg.tel;store.set('cfg',cfg);draw()}}});$('.adultp').scrollTop=y;$('#schin').addEventListener('input',sv)};
  const sv=()=>{const e=$('#schin');if(e){cfg.school=e.value.trim();store.set('cfg',cfg)}};draw()}
// ── 上のボタン ──
function readBtn(){const b=$('#read');if(!b)return;const on=Voice.playing;b.classList.toggle('on',on);b.querySelector('.ibx').innerHTML=ic(on?'stop':'read');b.querySelector('.lb').innerHTML=R(on?'止める':'読み上げ')}
function readNow(){if(Voice.playing){Voice.stop();return}if(!soundOn){toast('音が消えているよ。「音」のボタンで出せるよ。');return}
  const root=!intro.hidden?intro:!sheet.hidden?sheet:main;const vis=e=>e.offsetParent!==null&&!e.closest('[hidden]');
  let L=[...root.querySelectorAll('#panel [data-say]')].filter(vis);if(!L.length||root!==main)L=[...root.querySelectorAll('[data-say]')].filter(vis);else L=[...root.querySelectorAll('#stage [data-say]')].filter(vis).concat(L);
  const items=L.filter(e=>!e.closest('.foot,.ih')).map(el=>({el,text:P(el.dataset.say),v:el.closest('[data-v]')?.dataset.v})).filter(x=>x.text.trim());if(items.length)Voice.read(items)}
function setRuby(){document.documentElement.classList.toggle('norb',!ruby);$('#ruby').setAttribute('aria-pressed',ruby);$('#ruby .st').innerHTML=R(ruby?'あり':'なし')}
function setSnd(){$('#snd').setAttribute('aria-pressed',soundOn);$('#snd .ibx').innerHTML=ic(soundOn?'snd':'mute');$('#snd .lb').innerHTML=R(soundOn?'音あり':'音なし')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();
  if(b.id==='back'){SFX.tap();if(!sheet.hidden)closeTalk();else backTo&&backTo();return}
  if(b.id==='talk'){SFX.tap();sheet.hidden?openTalk():closeTalk();return}
  if(b.id==='read'){readNow();return}
  if(b.id==='ruby'){ruby=!ruby;store.set('ruby',ruby);setRuby();SFX.tap();return}
  if(b.id==='snd'){soundOn=!soundOn;store.set('sound',soundOn);if(soundOn)Voice.load();else Voice.stop();setSnd();SFX.tap();return}
  if(b.id==='help'){SFX.tap();openIntro();return}
  const a=b.dataset.act;if(!a)return;const set=!intro.hidden&&intro.contains(b)?introActs:sheet.contains(b)?tkActs:acts;if(set[a]){if(b.classList.contains('btn')||b.classList.contains('card')||b.classList.contains('gate')||b.classList.contains('tc')||b.classList.contains('opt'))SFX.tap();set[a](b.dataset.arg,b)}});
// iPad：拡大やはね返りを止める（ボタンと、なぞって動かす所はそのまま）
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest('.scroll,.snsb'))e.preventDefault()},{passive:false});
let lastT=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastT<300&&!e.target.closest('button,input,label'))e.preventDefault();lastT=n},{passive:false});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)Voice.stop()});
$('#back').innerHTML=ic('back');$('#help .ibx').innerHTML=ic('help');$('#help .lb').innerHTML=R('説明');$('#talk .ibx').innerHTML=ic('talk');$('#talk .lb').innerHTML=R('相談する');$('#ruby .lb').innerHTML=R('ふりがな');
setRuby();setSnd();readBtn();home();if(soundOn)Voice.load();
let seen=false;try{seen=!!sessionStorage.getItem('net_intro')}catch(e){}if(!seen)openIntro();
