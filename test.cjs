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
