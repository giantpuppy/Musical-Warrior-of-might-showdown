const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{}};
for(const name of ['songs','kubai','stage-icons','game'])vm.runInNewContext(fs.readFileSync('app/'+name+'.js','utf8'),ctx);
const {draw,simulate}=ctx;
ctx.Kubai=ctx.window.Kubai;
const Kubai=vm.runInNewContext('StageIcons',ctx);
assert.equal(ctx.editionSongs(1)[27].title,'判决与特赦');
assert.equal(ctx.editionSongs(2)[26].title,'特赦');
for(const [song,icon] of Object.entries({'那天':'raven','拳头':'clenched-fist','吾往矣':'draw-sword','飞蛾扑火':'moth-flame','旅程':'twin-stars'})){
 for(const v of [1,2])assert.equal(Kubai.name(ctx.editionSongs(v).find(s=>s.title===song).icon),icon);
}
assert.equal(vm.runInNewContext('catalog.length',ctx),31);
for(let i=0;i<31;i++){
  assert.match(Kubai.still(i),/<path/);
  assert(!/undefined|NaN/.test(Kubai.markup(i)));
}
for(const v of [1,2]){
const songs=ctx.editionSongs(v),n=songs.length,m=Math.floor(n/2);
assert.equal(n,31-v);
assert.equal(new Set(songs.map(s=>s.icon)).size,n);
assert.equal(songs[22].title,'告众人书');
assert.equal(songs[8].title,v===1?'那天':'什么情况 rep.');
assert.equal(songs[15].title,v===1?'人山人海':'罪');
assert.equal(songs[26].title,v===1?'这个人':'特赦');
for(let k=0;k<1000;k++){
 const game=draw(n),pool=new Set(),losers=new Set();
 for(let s=0;s<n+1;s++){
   const {options,step,stage}=simulate(game,n);
   assert.equal(step,s);
   assert.equal(options.length,s===m?m:2);
   const choice=options[Math.floor(Math.random()*options.length)];
   if(s<m)losers.add(options.find(i=>i!==choice));
   if(s===m)assert.deepEqual(new Set(options),losers);
   if(stage==='十六强')options.forEach(i=>pool.add(i));
   game.picks.push(choice);
   if(s===m||s===n){
     game.picks.pop();
     assert.deepEqual(simulate(game,n).options,options);
     game.picks.push(choice);
   }
 }
 const {champ,step,log,bye,pardon,route}=simulate(game,n);
 assert.equal(pool.size,16);assert((n===30?bye===null:pool.has(bye))&&pool.has(pardon));
 assert.equal(step,n+1);assert.equal(log.length,n);assert.equal(champ,game.picks.at(-1));
 assert.equal(route.length,champ===bye?4:5);
 assert(!log.slice(m,m+8).some(g=>[g.win,g.lose].includes(pardon)&&[g.win,g.lose].includes(log.find(x=>x.lose===pardon).win)));
}
}
console.log('31 icons, 2000 tournaments OK');

async function checkUserSave(){
  const handlers={},nodes={};
  function querySelector(key){
    return nodes[key]??={addEventListener(type,fn){handlers[type]=fn}};
  }
  const calls=[];
  const page={querySelector};
  const canvas=querySelector('canvas');
  canvas.toDataURL=()=> 'data:image/png;base64,AA==';
  const env={page,document:{querySelector},songs:[{title:'测试'}],home(){},undo(){},
    prepareCard:async()=>()=>{},window:{xhs:{miniTool:{saveImageToPhotosAlbum(arg){
      calls.push(arg.filePath);
      return calls.length===1?Promise.reject(Error('denied')):Promise.resolve();
    }}}}};
  const source=fs.readFileSync('app/app.js','utf8');
  vm.runInNewContext(source.slice(source.indexOf('async function result'),source.indexOf('function routePage')),env);
  await env.result({champ:0});
  nodes.input.oninput();
  await handlers.click({isTrusted:false});
  assert.equal(calls.length,0);
  const first=handlers.click({isTrusted:true});
  assert.equal(calls.length,1);
  await handlers.click({isTrusted:true});
  await first;
  assert.equal(calls.length,1);
  assert.equal(nodes['.action'].disabled,false);
  await handlers.click({isTrusted:true});
  assert.equal(calls.length,2);
  assert.equal(nodes['.status'].textContent,'已保存至相册');
  console.log('Save gesture, denial, duplicate click & retry OK');
}
checkUserSave().catch(e=>{console.error(e);process.exitCode=1});

const layout={window:{addEventListener(){}}};
vm.runInNewContext(fs.readFileSync('app/insets.js','utf8'),layout);
const rect=bottom=>({width:90,height:32,bottom});
assert.equal(layout.topInset({safeArea:{top:40},menuButtons:{capsule:rect(78.2)}}),91);
assert.equal(layout.topInset({safeArea:{top:48},menuButtons:{me:rect(85),back:rect(81)}}),97);
assert.equal(layout.topInset({menuButtons:{capsule:null}}),96);
assert.equal(layout.topInset({safeArea:{top:59}}),115);
console.log('Capsule, legacy buttons and inset fallback OK');
