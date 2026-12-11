
/* 江小招（招商SOLO端 PC）页内打开：保留平台顶栏，覆盖左侧导航和主内容区。 */
(function(){
 var layer,frame,reset,tb,pending='';
 var soloUrl=new URL("./index.html",document.currentScript.src).href;
 function place(){
  var h=document.querySelector('header.brand-topbar');
  var top=h?Math.max(0,h.getBoundingClientRect().bottom):0;
  layer.style.top=top+'px';layer.style.left='0';layer.style.right='0';layer.style.bottom='0';
  var d=h&&(h.querySelector('.pc-top-date-wrap>div')||h.querySelector('.pc-top-date-wrap'));
  if(tb&&h){var r=h.getBoundingClientRect(),dr=d?d.getBoundingClientRect():null;tb.style.top=(r.top+r.height/2)+'px';tb.style.right=(dr?window.innerWidth-dr.left+20:260)+'px';}
 }
 function flush(){if(pending&&frame&&frame.dataset.ready){try{frame.focus()}catch(_){}frame.contentWindow.postMessage({type:'jxz-embed-prefill',text:pending},'*');pending='';}}
 function build(){
  layer=document.createElement('section');layer.id='jxz-solo-layer';layer.hidden=true;layer.setAttribute('aria-label','江小招 · 招商智能体');
  layer.innerHTML='<div class="jxz-solo-bar"><span class="jxz-solo-from"></span><i>/</i><b>江小招 · 招商智能体</b><button type="button" class="jxz-solo-reset">重置演示</button><button type="button" class="jxz-solo-back">返回</button></div>';
  frame=document.createElement('iframe');frame.title='江小招';
  frame.addEventListener('load',function(){frame.dataset.ready='1';flush();});
  frame.src=soloUrl;layer.appendChild(frame);document.body.appendChild(layer);
  layer.querySelector('.jxz-solo-back').addEventListener('click',close);
  tb=document.createElement('div');tb.id='jxz-solo-topbtns';tb.hidden=true;tb.innerHTML='<button type="button" id="jxz-solo-topback">‹ 返回平台</button><button type="button" id="jxz-solo-topreset">重置演示</button>';document.body.appendChild(tb);reset=tb.querySelector('#jxz-solo-topreset');tb.querySelector('#jxz-solo-topback').addEventListener('click',close);
  document.addEventListener('click',function(e){if(!layer.hidden&&e.target.closest&&e.target.closest('header.brand-topbar>div:first-child'))close();},true);
  var rmenu=document.createElement('div');rmenu.id='jxz-solo-resetmenu';rmenu.hidden=true;rmenu.innerHTML='<small>重置并从第一问开始</small><button type="button" data-story="S">智能制造篇 · 海豚之星</button><button type="button" data-story="B">生物医药篇 · 中科超精</button>';document.body.appendChild(rmenu);reset.addEventListener('click',function(e){e.stopPropagation();var r=reset.getBoundingClientRect();rmenu.style.top=(r.bottom+6)+'px';rmenu.style.right=(window.innerWidth-r.right)+'px';rmenu.hidden=!rmenu.hidden;});rmenu.addEventListener('click',function(e){var b=e.target.closest('button[data-story]');if(!b)return;rmenu.hidden=true;if(window.xbParentReset)window.xbParentReset();try{frame.contentWindow.postMessage({type:'xb-reset',story:b.dataset.story},'*')}catch(_){}});document.addEventListener('click',function(e){if(!rmenu.hidden&&!rmenu.contains(e.target))rmenu.hidden=true;});
 }
 function open(opts){
  if(!layer)build();
  var v=window.__vm;layer.querySelector('.jxz-solo-from').textContent=(v&&v.currentView)||'工作台';
  layer.hidden=false;tb.hidden=false;place();document.body.classList.add('jxz-solo-open');
  pending=(opts&&opts.prompt)||'';flush();
 }
 function close(){if(!layer)return;layer.hidden=true;tb.hidden=true;document.body.classList.remove('jxz-solo-open');}
 window.openJxzSolo=open;window.closeJxzSolo=close;
 window.addEventListener('resize',function(){if(layer&&!layer.hidden)place();});
})();
