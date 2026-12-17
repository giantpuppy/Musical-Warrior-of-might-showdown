function picture(src){
  return new Promise((resolve,reject)=>{
    const im=new Image();
    im.onload=()=>resolve(im);
    im.onerror=reject;
    im.src=src;
  });
}
async function prepareCard(game,canvas){
  const {champ,bye,pardon,route}=game;
  const {no,title,lyrics}=songs[champ];
  const [icon]=await Promise.all([
    picture('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(StageIcons.still(songs[champ].icon))),
    document.fonts.load('80px brush')
  ]);
  const c=canvas.getContext('2d');
  const ink='#191815',red='#a5241c',paper='#f4f1e8';
  const serif='"Songti SC","Noto Serif CJK SC",serif';
  const grain=document.createElement('canvas');
  grain.width=grain.height=170;
  const g=grain.getContext('2d');
  for(let j=0;j<14500;j++){
    g.fillStyle='rgba(40,30,20,'+Math.random()*.105+')';
    g.fillRect(Math.random()*170,Math.random()*170,1.6,1.6);
  }
  function rule(y,w=2){c.fillStyle=ink;c.fillRect(58,y,964,w)}
  function print(s,y,font,x=540,align='center',color=ink,width=926){
    c.fillStyle=color;c.font=font;c.textAlign=align;c.fillText(s,x,y,width);
  }
  return function paint(id){
    c.fillStyle=paper;c.fillRect(0,0,1080,1440);
    rule(46,8);rule(62);
    print('雌雄 · 号外',168,'108px brush');
    rule(200);rule(209,6);
    print(edition===1?'一轮':'二轮',150,'bold 36px '+serif,142,'center',red);
    print(no,292,'bold 52px Georgia,serif');
    c.drawImage(icon,462,318,156,156);
    const fs=Math.min(156,Math.floor(930/title.length));
    if(champ===0){
      print('一九三九年',592,'90px brush');
      print('十一月十八日晚上',692,'90px brush');
    }else print(title,601+fs*.35,fs+'px brush,serif');
    lyrics.forEach((s,i)=>print(s,792+72*i,'48px '+serif));
    rule(926,3);
    print('晋级历程',997,'55px brush');
    if(champ===pardon){
      c.save();c.translate(886,982);c.rotate(-.14);
      c.strokeStyle=red;c.lineWidth=5;c.strokeRect(-66,-48,132,77);
      print('特赦',10,'54px brush',0,'center',red);c.restore();
    }
    const rows=route.map(r=>[r.stage,r.win===champ?r.lose:r.win,r.win!==champ]);
    if(champ===bye)rows.unshift(['初选',null,false]);
    rows.forEach(([stage,i,loss],j)=>{
      const y=1065+j*48;
      print(stage,y,'bold 32px '+serif,98,'left',ink,136);
      if(i===null)print('轮空',y,'32px '+serif,275,'left');
      else{
        print(songs[i].no,y,'bold 31px Georgia,serif',275,'left');
        print(songs[i].title,y,'32px '+serif,391,'left',ink,455);
        print(loss?'落选':'胜出',y,'31px '+serif,980,'right',loss?red:ink);
      }
    });
    rule(1294);rule(1302,5);
    print('本期署名　@'+(id.trim().replace(/^@+/,'')||'佚名'),1380,'bold 40px '+serif);
    c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,1080,1440);
  };
}
async function saveCard(canvas,status){
  const data=canvas.toDataURL('image/png'),api=window.xhs?.miniTool;
  status.textContent='';
  try{
    if(api?.saveImageToPhotosAlbum){
      let filePath=data;
      if(api.writeTempFile){
        try{filePath=(await api.writeTempFile({data})).filePath||data}catch{}
      }
      await api.saveImageToPhotosAlbum({filePath});
      status.textContent='已保存至相册';
    }else if(!window.xhs && 'download' in document.createElement('a')){
      const a=document.createElement('a');
      a.download='雌雄-号外.png';a.href=data;document.body.append(a);a.click();a.remove();
    }else previewCard(data);
  }catch{status.textContent='保存未完成，请检查相册权限';previewCard(data)}
}
function previewCard(data){
  const d=document.createElement('dialog');
  d.innerHTML='<img alt="雌雄号外"><button>长按图片保存 · 关闭</button>';
  d.querySelector('img').src=data;
  d.querySelector('button').onclick=()=>d.remove();
  document.body.append(d);
  if(d.showModal)d.showModal();else d.setAttribute('open','');
}
