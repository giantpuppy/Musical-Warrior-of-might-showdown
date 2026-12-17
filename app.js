const page=document.querySelector('#page');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let game,busy=false,edition,songs,total,key;
function selectEdition(v){
  edition=v;
  songs=editionSongs(v);
  total=songs.length+1;
  key=v===1?'warrior.showdown.first':'warrior.showdown.1';
  game=null;
  try{
    const stored=JSON.parse(localStorage.getItem(key));
    simulate(stored,songs.length);game=stored;
  }catch{}
}
selectEdition(new URLSearchParams(location.search).get('v')==='1'?1:2);
function gallery(){
  page.removeAttribute('data-stage');
  const items=[...orders[1]];items.splice(8,0,8);
  const number=(v,i)=>editionSongs(v).find(s=>s.icon===i)?.no||'—';
  page.innerHTML='<article class="catalog"><header><button id="exit">雌雄</button><em>曲目图标</em><b>31</b></header><p>点击图标重播动效 · 同行异名按一轮 / 二轮排列</p><div class="legend"><span>图标</span><span>歌曲 / 图标</span><span>一轮</span><span>二轮</span></div>'+
    items.map(i=>'<button class="item" data-icon="'+i+'">'+StageIcons.markup(i)+'<span>'+(i===26?'判决与特赦 / 特赦':catalog[i].title)+'<small>'+StageIcons.label(i)+' · '+StageIcons.name(i)+'</small></span><b>'+number(1,i)+'</b><b>'+number(2,i)+'</b></button>').join('')+'</article>';
  page.querySelector('#exit').onclick=()=>{location.hash='';window.scrollTo(0,0)};
  page.querySelectorAll('.item').forEach(b=>b.onclick=()=>StageIcons.play(b.querySelector('svg'),Number(b.dataset.icon)));
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(game))}catch{}
}
function home(){
  page.removeAttribute('data-stage');
  const selector='<div class="editions"><button data-v="1" aria-pressed="'+(edition===1)+'">一轮 · 30 首</button><button data-v="2" aria-pressed="'+(edition===2)+'">二轮 · 29 首</button></div>';
  page.innerHTML='<section class="home"><div class="mast">WARRIOR OF MIGHT</div><div class="film"><img src="./assets/poster.webp" alt="雌雄"></div><h1>歌曲二选一<small>Showdown</small></h1>'+selector+'<button class="action">开始选择 <i>Start</i></button>'+
    (game?.picks.length?'<button id="resume">'+(game.picks.length===total?'查看号外':'继续选择 · '+game.picks.length+' / '+total)+'</button>':'')+'</section>';
  page.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
    selectEdition(Number(b.dataset.v));
    try{history.replaceState(null,'','?v='+edition)}catch{}
    home();
  });
  page.querySelector('.action').onclick=()=>{
    if(game?.picks.length&&game.picks.length<total&&!confirm('重新开始会清除本局进度，确定吗？'))return;
    game=draw(songs.length);save();render();
  };
  if(document.querySelector('#resume'))document.querySelector('#resume').onclick=render;
}
function entry(i){
  const {no,title}=songs[i];
  const count=i===0?8:title.includes("rep.")?6:title.length;
  const size=count===1?64:count===2?52:count<=4?40:count<=6?34:28;
  const words=i===0?'<span>一九三九年</span><span>十一月十八日晚上</span>':'<span>'+title.replace(' rep.','<small> rep.</small>')+'</span>';
  return '<button class="choice" data-id="'+i+'"><b class="no">'+no+'</b>'+StageIcons.markup(songs[i].icon)+'<div class="name" style="--units:'+(count*1.14)+';--sz:'+size+'px;--fit:calc((100dvh - var(--top) - 230px) / '+(count*1.16)+')">'+words+'</div></button>';
}
function choose(button){
  if(busy)return;
  busy=true;
  const i=Number(button.dataset.id);
  const special=game.picks.length===total-16;
  if(!special)page.dataset.pick=button.previousElementSibling?'right':'left';
  button.classList.add(special?'pardoned':'chosen');
  if(!special&&!reduced.matches)StageIcons.play(button.querySelector('svg'),songs[i].icon);
  game.picks.push(i);save();
  setTimeout(()=>{busy=false;render()},reduced.matches?100:480);
}
function undo(){if(!busy&&game.picks.length){game.picks.pop();save();render()}}
function render(){
  delete page.dataset.pick;
  window.scrollTo(0,0);
  const state=simulate(game,songs.length),{stage,step,options,bye}=state;
  if(step===total){page.removeAttribute('data-stage');return result(state)}
  page.dataset.stage=stage;
  const special=stage==='特赦';
  const body=special?'<p>从落选的'+(edition===1?'十五':'十四')+'首中，特赦一首</p><div class="grid">'+options.map(i=>'<button data-id="'+i+'"><b>'+songs[i].no+'</b>'+songs[i].title+'</button>').join('')+'</div>':'<div class="duel">'+options.map(entry).join('')+'</div>';
  page.innerHTML='<section class="'+(special?'amnesty':'')+'"><header><button aria-label="返回首页">雌雄</button><em>'+stage+'</em><b>'+(step+1)+' / '+total+'</b></header><div class="progress" style="width:'+step/total*100+'%"></div>'+body+
    '<footer><button id="undo" '+(step?'':'disabled')+'>← 撤销</button><span>'+(edition===1?'一轮':'二轮')+' · Showdown</span><button id="back">首页</button></footer></section>';
  page.querySelectorAll('[data-id]').forEach(b=>{
    b.onclick=()=>choose(b);
    if(!special&&!reduced.matches)StageIcons.play(b.querySelector('svg'),songs[Number(b.dataset.id)].icon);
  });
  document.querySelector('#undo').onclick=undo;
  page.querySelectorAll('header button,#back').forEach(b=>b.onclick=()=>{if(!busy)home()});
  if(special&&bye!==null)page.querySelector("p").insertAdjacentHTML("beforeend","<br><small>"+songs[bye].no+" "+songs[bye].title+" 已轮空晋级</small>");
}
async function result(state){
  page.innerHTML='<section class="result"><canvas width="1080" height="1440" aria-label="雌雄号外 '+songs[state.champ].title+'"></canvas><label class="line">本期署名　@<input maxlength="22" placeholder="填写 ID" autocomplete="off"></label><button class="action" disabled>保存图片</button><p class="status" role="status"></p><div class="line"><button id="undo">← 撤销</button><button id="back">首页</button><button id="preview">查看大图</button><button id="again">再来一次</button></div></section>';
  const canvas=page.querySelector('canvas'),input=page.querySelector('input'),btn=page.querySelector('.action'),status=page.querySelector('.status');
  document.querySelector('#back').onclick=home;
  document.querySelector('#again').onclick=()=>{game=draw(songs.length);save();render()};
  document.querySelector('#undo').onclick=undo;
  document.querySelector('#preview').onclick=()=>previewCard(canvas.toDataURL());
  try{
    const paint=await prepareCard(state,canvas);
    input.oninput=()=>{paint(input.value);status.textContent=''};
    input.oninput();btn.disabled=false;
    btn.addEventListener('click', async function(event){
      if(!event.isTrusted || btn.disabled)return;
      btn.disabled=true;
      status.textContent='';
      try{
        const dataUrl=canvas.toDataURL('image/png');
        if(window.xhs?.miniTool?.saveImageToPhotosAlbum){
          await window.xhs.miniTool.saveImageToPhotosAlbum({filePath:dataUrl});
          status.textContent='已保存至相册';
        }else if(!window.xhs && 'download' in document.createElement('a')){
          const a=document.createElement('a');
          a.download='雌雄-号外.png';
          a.href=dataUrl;
          document.body.append(a);
          a.click();
          a.remove();
        }else previewCard(dataUrl);
      }catch{
        status.textContent='保存未完成，请检查相册权限或点击「查看大图」';
      }finally{
        btn.disabled=false;
      }
    });
  }catch(e){status.textContent='生成失败，请重新加载';console.error(e)}
}
function routePage(){if(location.hash==='#icons')gallery();else home()}
window.addEventListener('hashchange',routePage);
routePage();
