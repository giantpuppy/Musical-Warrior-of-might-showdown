// A shuffled draw and chronological choices are the entire saved game.
function draw(){
  const order=Array.from({length:29},(_,i)=>i);
  for(let i=28;i>0;i--){
    let j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return {order,picks:[]};
}
function simulate({order,picks}){
  if(!Array.isArray(order)||order.length!==29||new Set(order).size!==29||
     !order.every(i=>Number.isInteger(i)&&i>=0&&i<29)||!Array.isArray(picks)||picks.length>30)throw Error('存档无效');
  let pool=order.slice(0,28), step=0;
  const bye=order[28], lost=[], log=[];
  let pardon;
  function pick(options){
    const chosen=picks[step++];
    if(!options.includes(chosen))throw Error('选项无效');
    return chosen;
  }
  for(const stage of ['初选','十六强','八强','半决赛','决赛']){
    const next=[];
    for(let j=0;j<pool.length;j+=2){
      const options=pool.slice(j,j+2);
      if(step===picks.length)return {stage,options,step,bye,pardon};
      const win=pick(options),lose=options.find(i=>i!==win);
      next.push(win);
      lost.push(lose);
      log.push({stage,win,lose});
    }
    if(stage==='初选'){
      const options=lost.slice().sort((a,b)=>a-b);
      if(step===picks.length)return {stage:'特赦',options,step,bye};
      pardon=pick(options);
      // Separate the bye and pardoned entry, and avoid an immediate rematch.
      next.splice(1,0,bye);
      next.splice(next[14]===log.find(g=>g.lose===pardon).win?3:15,0,pardon);
    }
    pool=next;
  }
  const champ=pool[0];
  return {champ,bye,pardon,step,log,route:log.filter(g=>g.win===champ||g.lose===champ)};
}
