// Native scrolling remains intact; only the scrollbar visibility marker changes.
let installed=false;
export function initGlassScrollActivity(){
 if(installed||typeof document==='undefined')return;
 installed=true;
 const timers=new WeakMap();
 document.addEventListener('scroll',event=>{
  const theme=document.documentElement.getAttribute('data-theme');
  if(theme!=='light-glass'&&theme!=='dark-glass')return;
  const target=event.target;
  if(!(target instanceof HTMLElement))return;
  clearTimeout(timers.get(target));
  target.setAttribute('data-glass-scrolling','');
  timers.set(target,setTimeout(()=>{target.removeAttribute('data-glass-scrolling');timers.delete(target);},600));
 },{capture:true,passive:true});
}
