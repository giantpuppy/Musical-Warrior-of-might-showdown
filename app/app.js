const page=document.querySelector('#page'),key='warrior.showdown.1';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let game,busy=false;
try{
  const stored=JSON.parse(localStorage.getItem(key));
  simulate(stored);game=stored;
}catch{}
function save(){
  try{localStorage.setItem(key,JSON.stringify(game))}catch{}
}
function home(){
  page.innerHTML='<section class="home"><div class="mast">WARRIOR OF MIGHT</div><div class="film"><img src="./assets/poster.webp" alt="雌雄"></div><h1>歌曲二选一<small>Showdown</small></h1><button class="action">开始选择 <i>Start</i></button>'+
    (game?.picks.length?'<button id="resume">'+(game.picks.length===30?'查看号外':'继续选择 · '+game.picks.length+' / 30')+'</button>':'')+'</section>';
  page.querySelector('.action').onclick=()=>{
    if(game?.picks.length&&game.picks.length<30&&!confirm('重新开始会清除本局进度，确定吗？'))return;
    game=draw();save();render();
  };
  if(document.querySelector('#resume'))document.querySelector('#resume').onclick=render;
}
function entry(i){
  const {no,title}=songs[i];
  const count=i===0?8:i===8?6:title.length;
  const size=count===1?64:count===2?52:count<=4?40:count<=6?34:28;
  const words=i===0?'<span>一九三九年</span><span>十一月十八日晚上</span>':'<span>'+title.replace(' rep.','<small> rep.</small>')+'</span>';
  return '<button class="choice" data-id="'+i+'"><b class="no">'+no+'</b>'+Kubai.markup(i)+'<div class="name" style="--sz:'+size+'px;--fit:calc((100dvh - 240px) / '+(count*1.16)+')">'+words+'</div></button>';
}
function choose(button){
  if(busy)return;
  busy=true;
  const i=Number(button.dataset.id);
  const special=game.picks.length===14;
  button.classList.add(special?'pardoned':'chosen');
  if(!special&&!reduced.matches)Kubai.play(button.querySelector('svg'),i);
  game.picks.push(i);save();
  setTimeout(()=>{busy=false;render()},reduced.matches?100:480);
}
function undo(){if(!busy&&game.picks.length){game.picks.pop();save();render()}}
function render(){
  window.scrollTo(0,0);
  const state=simulate(game),{stage,step,options,bye}=state;
  if(step===30)return result(state);
  const special=step===14;
  const body=special?'<p>从落选的十四首中，特赦一首</p><div class="grid">'+options.map(i=>'<button data-id="'+i+'"><b>'+songs[i].no+'</b>'+songs[i].title+'</button>').join('')+'</div>':'<div class="duel">'+options.map(entry).join('')+'</div>';
  page.innerHTML='<section class="'+(special?'amnesty':'')+'"><header><button aria-label="返回首页">雌雄</button><em>'+stage+'</em><b>'+(step+1)+' / 30</b></header><div class="progress" style="width:'+step/30*100+'%"></div>'+body+
    '<footer><button id="undo" '+(step?'':'disabled')+'>← 撤销</button><span>Showdown</span><button id="back">首页</button></footer></section>';
  page.querySelectorAll('[data-id]').forEach(b=>{
    b.onclick=()=>choose(b);
    if(!special&&!reduced.matches)Kubai.play(b.querySelector('svg'),Number(b.dataset.id));
  });
  document.querySelector('#undo').onclick=undo;
  page.querySelectorAll('header button,#back').forEach(b=>b.onclick=()=>{if(!busy)home()});
  if(special)page.querySelector("p").insertAdjacentHTML("beforeend","<br><small>"+songs[bye].no+" "+songs[bye].title+" 已轮空晋级</small>");
}
async function result(state){
  page.innerHTML='<section class="result"><canvas width="1080" height="1440" aria-label="雌雄号外 '+songs[state.champ].title+'"></canvas><label class="line">本期署名　@<input maxlength="22" placeholder="填写 ID" autocomplete="off"></label><button class="action" disabled>保存图片</button><p class="status" role="status"></p><div class="line"><button id="undo">← 撤销</button><button id="preview">查看大图</button><button id="again">再来一次</button></div></section>';
  const canvas=page.querySelector('canvas'),input=page.querySelector('input'),btn=page.querySelector('.action'),status=page.querySelector('.status');
  document.querySelector('#again').onclick=()=>{game=draw();save();render()};
  document.querySelector('#undo').onclick=undo;
  document.querySelector('#preview').onclick=()=>previewCard(canvas.toDataURL());
  try{
    const paint=await prepareCard(state,canvas);
    input.oninput=()=>{paint(input.value);status.textContent=''};
    input.oninput();btn.disabled=false;
    btn.onclick=async()=>{btn.disabled=true;try{await saveCard(canvas,status)}finally{btn.disabled=false}};
  }catch(e){status.textContent='生成失败，请重新加载';console.error(e)}
}
home();
