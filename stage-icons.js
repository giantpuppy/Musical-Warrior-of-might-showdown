// Bespoke stage motifs keyed by catalog ID. Each path also works in an exported SVG.
const StageIcons=(()=>{
  const p=(d,fill='none')=>'<path d="'+d+'" fill="'+fill+'"/>';
  const ink='currentColor';
  const solid=d=>p(d,ink);
  const g=(name,s,t='')=>'<g class="'+name+'"><g transform="'+t+'">'+s+'</g></g>';
  const circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const shine=(x,y,r)=>g('','<path stroke-width="'+(2.4/r)+'" d="M0 -5 Q.8 -.8 4 0 Q.8 .8 0 5 Q-.8 .8 -4 0 Q-.8 -.8 0 -5Z"/>','translate('+x+' '+y+') scale('+r+')');
  const xi=p('M0 2H17M2 7H15M8.5 0V7M2 11H15V17H2ZM4 17L6 22M13 17L11 22M0 22H17M2 27H15V34H2Z');
  const cuff=circle(0,0,9)+p('M-6 0A6 6 0 0 0 6 0M-3 -9V-13H3V-9M0 -12V-10');
  const pan=p('M0 0L-7 13H7ZM-7 13Q0 24 7 13');
  const mask=(mouth)=>p('M-9 -9Q0 -6 9 -9L8 1Q7 8 0 11Q-7 8 -8 1ZM-6 -3L-3 -2M3 -2L6 -3'+mouth);
  const icons={
    0:['双喜','double-happiness',g('left',xi,'translate(5 7)')+g('right',xi,'translate(26 7)')+p('M22 9H26M22 29H26')],
    1:['飞蛾扑火','moth-flame',g('fire',p('M28 44C15 42 14 31 22 22Q22 28 25 28Q32 22 29 8C47 23 46 41 34 44C38 36 34 32 31 30Q26 37 28 44Z'))+
      g('moth',g('',p('M0 -4Q-5 -10 -11 -8Q-12 0 -6 1Q-9 7 -5 7L0 3L5 7Q9 7 6 1Q12 0 11 -8Q5 -10 0 -4ZM0 -4V6M0 -4L-2 -10M0 -4L3 -10'),'translate(14 14) rotate(-40) scale(.86)'))],
    5:['对称手铐','handcuffs',p('M16 13L20 10H28L32 13M22 8V12M26 8V12')+g('left',cuff,'translate(12 27) rotate(19)')+g('right',cuff,'translate(36 27) rotate(-19)')],
    7:['攥紧的拳头','clenched-fist',g('fist',p('M10 26V13A4 4 0 0 1 18 13V20Q14 24 10 20M18 18V9A4 4 0 0 1 26 9V19Q22 23 18 19M26 18V11A4 4 0 0 1 34 11V21Q30 25 26 20M34 20V16A4 4 0 0 1 42 16V25Q42 32 36 37V43H14V38L6 29Q3 25 7 21L10 18M9 23L23 23Q27 23 25 28L17 30Q21 31 21 35M34 21Q38 25 42 22'))],
    9:['乌鸦','raven',g('bird',solid('M4 39L12 24Q16 16 23 15Q25 4 34 8L37 12L45 17L35 17Q35 31 23 33L13 34Z')+p('M21 33L20 40H24M28 32L30 40H34M13 41H39')+'<path d="M31 12h1.45M12 30Q23 27 26 21" stroke="var(--paper,#f4f1e8)" stroke-width="2"/>')],
    10:['法槌','gavel',p('M5 42H32L29 36H8Z')+g('strike',p('M6 9H24V14H6ZM6 26H24V31H6ZM9 14V26M21 14V26M21 18H42Q46 20 42 23H21'))+g('impact',p('M5 32L2 29M25 32L29 29'))],
    11:['黑色勃朗宁','browning',solid('M4 11H41L44 16L39 22L43 37L31 39L27 22H9V19H4Z')+p('M17 21Q16 31 28 28M22 22Q21 25 24 25')+'<path d="M8 15H28M36 14L35 18M40 14L39 18M33 27L35 34" stroke="var(--paper,#f4f1e8)" stroke-width="2"/>'],
    13:['三张面具','three-masks',g('left',mask('M-3 4Q0 7 3 4'),'translate(12 15) rotate(-16) scale(.92)')+g('right',mask('M-3 5Q0 2 3 5'),'translate(36 15) rotate(16) scale(.92)')+g('front',mask('M-3 4H3'),'translate(24 33)')],
    14:['亮剑','draw-sword',g('blade',p('M14 28L35 7L43 5L41 13L20 34ZM9 25L23 39M14 32L6 40L9 43L17 35M6 39L10 43M20 28L37 11'))+g('flash',shine(17,10,1.26)+shine(37,25,.75))],
    23:['大鼓','drum',p('M6 22C6 14 42 14 42 22C42 30 6 30 6 22ZM6 22V37C6 45 42 45 42 37V22M7 26L13 40L19 28L25 42L31 28L36 40L41 26')+g('stick1',p('M3 5L17 19')+circle(18,20,2))+g('stick2',p('M45 5L31 19')+circle(30,20,2))],
    26:['倾斜天平','tilted-scales',p('M24 5V41M15 42H33M19 38H29')+g('tilt',p('M9 8L39 18')+circle(24,13,2)+g('',pan,'translate(9 8)')+g('',pan,'translate(39 18)'))],
    27:['双星','twin-stars',g('star1',shine(16,28,3))+g('star2',shine(36,12,1.8))]
  };
  const effects={
    0:[['left','translateX(4px)'],['right','translateX(-4px)']],
    1:[['moth','translate(11px,11px) scale(.55) rotate(24deg)'],['fire','scale(.94,1.17)']],
    5:[['left','rotate(-19deg)'],['right','rotate(19deg)']],
    7:[['fist','scale(1.12) translateY(-1px)']],
    9:[['bird','rotate(10deg)','50% 85%']],
    10:[['strike','rotate(34deg)','88% 42%'],['impact','scale(1.2)']],
    11:[['svg','rotate(-9deg)','78% 76%']],
    13:[['left','rotate(-16deg)'],['right','rotate(16deg)'],['front','translateY(-4px)']],
    14:[['blade','translate(-5px,5px)'],['flash','scale(.15) rotate(45deg)']],
    23:[['stick1','rotate(-36deg)','10% 10%'],['stick2','rotate(36deg)','90% 10%',130]],
    26:[['tilt','rotate(-22deg)','50% 27%']],
    27:[['star1','scale(.65) rotate(36deg)'],['star2','scale(.4) rotate(-40deg)',null,140]]
  };
  function svg(i,still){
    const attrs=still?'width="184" height="184" color="#191815"':'aria-hidden="true"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" '+attrs+' fill="none" stroke="currentColor" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round">'+icons[i][2]+'</svg>';
  }
  function play(el,i){
    if(!el.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    for(const [part,transform,origin,delay] of effects[i]){
      const target=part==='svg'?el:el.querySelector('.'+part);
      target.style.transformBox=origin?'view-box':'fill-box';
      target.style.transformOrigin=origin||'center';
      target.getAnimations().forEach(a=>a.cancel());
      const frames=part==='strike'?[{transform:'none'},{transform,offset:.38},{transform:'rotate(-8deg)',offset:.68},{transform:'none'}]:[{transform:'none'},{transform,offset:.42},{transform:'none',offset:.8},{transform:'none'}];
      target.animate(frames,{duration:part==='strike'?390:560,delay:delay||0,easing:'ease-in-out'});
    }
  }
  return {
    label:i=>icons[i]?.[0]||iconNames[i],
    name:i=>icons[i]?.[1]||Kubai.name(i),
    markup:i=>icons[i]?svg(i,false):Kubai.markup(i),
    still:i=>icons[i]?svg(i,true):Kubai.still(i),
    play:(el,i)=>icons[i]?play(el,i):Kubai.play(el,i)
  };
})();
