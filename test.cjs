const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{}};
for(const name of ['songs','kubai','game'])vm.runInNewContext(fs.readFileSync('app/'+name+'.js','utf8'),ctx);
const {draw,simulate,window:{Kubai}}=ctx;
assert.equal(vm.runInNewContext('songs.length',ctx),29);
for(let i=0;i<29;i++){
  assert.match(Kubai.still(i),/<path/);
  assert(!/undefined|NaN/.test(Kubai.markup(i)));
}
for(let k=0;k<1000;k++){
 const game=draw(),pool=new Set(),losers=new Set();
 for(let s=0;s<30;s++){
   const {options,step,stage}=simulate(game);
   assert.equal(step,s);
   assert.equal(options.length,s===14?14:2);
   const choice=options[Math.floor(Math.random()*options.length)];
   if(s<14)losers.add(options.find(i=>i!==choice));
   if(s===14)assert.deepEqual(new Set(options),losers);
   if(stage==='十六强')options.forEach(i=>pool.add(i));
   game.picks.push(choice);
   if(s===15||s===29){
     game.picks.pop();
     assert.deepEqual(simulate(game).options,options);
     game.picks.push(choice);
   }
 }
 const {champ,step,log,bye,pardon,route}=simulate(game);
 assert.equal(pool.size,16);assert(pool.has(bye)&&pool.has(pardon));
 assert.equal(step,30);assert.equal(log.length,29);assert.equal(champ,game.picks.at(-1));
 assert.equal(route.length,champ===bye?4:5);
 assert(!log.slice(14,22).some(g=>[g.win,g.lose].includes(pardon)&&[g.win,g.lose].includes(log.find(x=>x.lose===pardon).win)));
}
console.log('29 icons, 1000 tournaments OK');
