// The capsule and the safe area share the same coordinate origin.
function topInset(info){
  const menu=info?.menuButtons||{};
  const visible=r=>r?.width>0&&r.height>0&&Number.isFinite(r.bottom)&&r.bottom>0;
  const rects=visible(menu.capsule)?[menu.capsule]:[menu.back,menu.me,menu.share].filter(visible);
  const safe=Number(info?.safeArea?.top)||0;
  return rects.length?Math.ceil(Math.max(safe,...rects.map(r=>r.bottom)))+12:Math.max(96,safe+56);
}
let measurement=0;
async function measureInsets(){
  const api=window.xhs?.miniTool;
  if(!api)return;
  const root=document.documentElement;
  root.dataset.host='xhs';
  const ticket=++measurement;
  if(typeof api.getWindowInfo!=='function')return;
  try{
    const info=await api.getWindowInfo();
    if(ticket===measurement)root.style.setProperty('--host-top',topInset(info)+'px');
  }catch{/* Older hosts use the CSS fallback. */}
}
measureInsets();
window.addEventListener('load',measureInsets);
window.addEventListener('resize',measureInsets);
