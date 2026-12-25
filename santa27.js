/* Santa kit (from the BHC app, 24/12/2026; B PHARMACIES 25/12/2026: season 20/12 to 7/1 every year, plus 3 scenes: hangs from under the letters, leans in from a side, pops out of the logo's ring; all throw snowballs). A small original Santa that lives behind a logo: breathes, blinks, grips the
   top edge of the letters and rises slowly, gets startled and shy, tiptoes over the letters, dangles its legs under them,
   and throws snowballs that fall to the bottom of the screen. One timer, all motion is CSS. Stops when the page is hidden
   and with "reduce motion". Never blocks a tap (pointer-events:none). See README.md. */
(function(){
var Santa=window.Santa={
  /* when it shows: 24/12 to 7/1, and never with "reduce motion". Replace to tie it to your app's own setting. */
  on:function(d){d=d||new Date();var m=d.getMonth()+1,g=d.getDate();if(!((m===12&&g>=20)||(m===1&&g<=7)))return false;
    try{return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return true;}},
  /* mount(host, {left,width,top,bottom,size,legs}) : all numbers are % of the host box.
     left/width = where the logo's letters sit across; top/bottom = y of the letters' top and bottom edges;
     size = Santa's height (default 22); legs = height of the strip under the letters where the legs show (default 8). */
  mount:function(host,g){if(!host||!Santa.on()||host.querySelector('.snt'))return;g=g||{};
    host._sg=g;var L=g.left==null?0:g.left,W=g.width==null?100:g.width,T=g.top==null?40:g.top,B=g.bottom==null?80:g.bottom,S=g.size||22,H=S/.72,LG=g.legs||8;
    host.classList.add('sntHost');host.insertAdjacentHTML('afterbegin',sntHtml());
    var t=host.querySelector('.sntT'),b=host.querySelector('.sntB');
    t.style.cssText='left:'+L+'%;width:'+W+'%;top:'+(T-H)+'%;height:'+H+'%';
    b.style.cssText='left:'+L+'%;width:'+W+'%;top:'+B+'%;height:'+LG+'%';
    b.querySelector('.sntF').style.height=(S/LG*100)+'%';
    sntArm();},
  start:function(){sntArm();},
  /* play one scene now, for a preview: p in 0..1 picks it (0.1 peek, 0.4 shy, 0.6 walk, 0.75 legs, 0.9 snowballs) */
  play:function(host,p){var el=host.querySelector('.snt');if(el&&el.className==='snt')return sntAct(el,p);}
};
var SNT_SVG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 56" aria-hidden="true">'
  +'<defs><linearGradient id="snR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F04E3E"/><stop offset="1" stop-color="#B4221A"/></linearGradient></defs>'
  +'<g class="snL1"><rect x="12" y="40" width="6.5" height="11" rx="2" fill="#A8221A"/><path d="M8.5 50h10.5v4.5a1.5 1.5 0 0 1-1.5 1.5H10.5a2 2 0 0 1-2-2z" fill="#23272B"/></g>'
  +'<g class="snL2"><rect x="21.5" y="40" width="6.5" height="11" rx="2" fill="#A8221A"/><path d="M21 50h10.5v4a2 2 0 0 1-2 2H22.5a1.5 1.5 0 0 1-1.5-1.5z" fill="#23272B"/></g>'
  +'<g class="snBd"><rect x="8" y="24" width="24" height="20" rx="8" fill="url(#snR)"/><rect x="18.4" y="25" width="3.2" height="11" fill="#fff"/>'
  +'<rect x="8.6" y="41" width="22.8" height="3.4" rx="1.7" fill="#fff" stroke="#9FB3BD" stroke-width=".5"/>'
  +'<rect x="8" y="34.6" width="24" height="4" fill="#23272B"/><rect x="17" y="33.7" width="6" height="5.8" rx="1" fill="#E2BE5A"/></g>'
  +'<g class="snHK"><g class="snH"><circle cx="20" cy="18" r="8" fill="#F6CDA8"/>'
  +'<path d="M11.4 17.5q-.6 13 8.6 13t8.6-13q-4 4.2-8.6 4.2t-8.6-4.2z" fill="#fff" stroke="#9FB3BD" stroke-width=".6"/>'
  +'<g class="snBl" opacity="0"><ellipse cx="13.8" cy="19.7" rx="2.4" ry="1.7" fill="#F26D6D"/><ellipse cx="26.2" cy="19.7" rx="2.4" ry="1.7" fill="#F26D6D"/></g>'
  +'<circle class="snMo" cx="20" cy="24.6" r="1.25" fill="#7E241C" opacity="0"/>'
  +'<path d="M15.2 21.7q2.4 2.6 4.8 .2q2.4 2.4 4.8-.2q-.9 3-4.8 1.5q-3.9 1.5-4.8-1.5z" fill="#fff" stroke="#9FB3BD" stroke-width=".5"/>'
  +'<g class="snEK"><g class="snE"><ellipse cx="16.8" cy="17.7" rx="1.15" ry="1.4" fill="#23272B"/><ellipse cx="23.2" cy="17.7" rx="1.15" ry="1.4" fill="#23272B"/>'
  +'<circle cx="17.2" cy="17.2" r=".4" fill="#fff"/><circle cx="23.6" cy="17.2" r=".4" fill="#fff"/></g></g>'
  +'<circle cx="20" cy="20.3" r="1.7" fill="#E58E7A"/>'
  +'<path d="M11 13Q19 -5 31.5 6.5L29 13.5z" fill="url(#snR)"/><rect x="9" y="10.8" width="22" height="5" rx="2.5" fill="#fff" stroke="#9FB3BD" stroke-width=".6"/>'
  +'<circle class="snPm" cx="32.5" cy="6.5" r="3.3" fill="#fff" stroke="#9FB3BD" stroke-width=".6"/></g></g>'
  +'<g class="snA1"><rect x="2.5" y="26" width="7" height="12" rx="3.5" fill="#C62B21"/><circle cx="6" cy="38.5" r="3" fill="#fff" stroke="#9FB3BD" stroke-width=".6"/></g>'
  +'<g class="snA2"><rect x="30.5" y="26" width="7" height="12" rx="3.5" fill="#C62B21"/><circle cx="34" cy="38.5" r="3" fill="#fff" stroke="#9FB3BD" stroke-width=".6"/>'
  +'<circle class="snSb" cx="34.4" cy="42.6" r="3.2" fill="#fff" stroke="#8FB4C6" stroke-width=".7" opacity="0"/></g></svg>';
function sntHtml(){if(!Santa.on())return '';return '<span class="snt" aria-hidden="true"><span class="sntT"><span class="sntG"><i></i><i></i></span><span class="sntF">'+SNT_SVG+'</span></span><span class="sntB"><span class="sntF">'+SNT_SVG+'</span></span><span class="sntX"><span class="sntW">'+SNT_SVG+'</span></span></span>';}
var SNT_T=0,SNT_V=0;
function sntArm(){try{if(!SNT_V){SNT_V=1;document.addEventListener('visibilitychange',function(){if(!document.hidden)sntArm();});}
  if(SNT_T||document.hidden||!Santa.on())return;SNT_T=setTimeout(sntTick,900+Math.random()*1600);}catch(e){}}
function sntTick(){SNT_T=0;try{var a=document.querySelectorAll('.sntHost .snt'),v=[],i,r;
    for(i=0;i<a.length;i++){r=a[i].getBoundingClientRect();if(r.width>0&&r.bottom>0&&r.top<window.innerHeight&&a[i].className==='snt')v.push(a[i]);}
    if(v.length&&!document.hidden)sntAct(v[Math.floor(Math.random()*v.length)],Math.random());}catch(e){}
  sntArm();}
/* p من 0 لـ 1 بيختار المشهد: a يبص ويتكسف، b يطلع كله ويشاور ويغطي عينيه، c يمشي فوق الحروف، d يدلدل رجليه، e يرمي كور تلج */
var SNT_MS={a:6200,b:7200,c:5600,d:4400,e:5400,f:5200,g:5600,h:5000};
function sntKind(p){return p<.16?'a':p<.3?'b':p<.4?'c':p<.47?'d':p<.6?'e':p<.73?'f':p<.87?'g':'h';}
function sntAct(el,p,x,x2){var k=sntKind(p);if(k==='f'||k==='g'||k==='h')return sntAct2(el,k);var T=el.querySelector('.sntT'),F0=T.querySelector('.sntF'),R=T.clientWidth/(F0.offsetWidth||1),M=Math.max(8,100-100/R-6);if(x==null)x=6+Math.random()*(M-6);if(x2==null){x2=6+Math.random()*(M-6);if(Math.abs(x2-x)<M*.3)x2=x<M/2?Math.min(M,x+M*.4):Math.max(6,x-M*.4);}
  el.style.setProperty('--x',x.toFixed(1)+'%');el.style.setProperty('--rx',((x2-x)*R).toFixed(0)+'%');el.style.setProperty('--hx',((x2-x)*R/2).toFixed(0)+'%');el.style.setProperty('--fl',x2<x?'-1':'1');
  el.className='snt k-'+k;var f=el.querySelector(k==='d'?'.sntB .sntF':'.sntT .sntF');
  var done=function(e){if(e&&e.target!==f)return;f.removeEventListener('animationend',done);el.className='snt';};
  f.addEventListener('animationend',done);setTimeout(function(){f.removeEventListener('animationend',done);if(el.className==='snt k-'+k)el.className='snt';},SNT_MS[k]+900);
  if(k==='e'){setTimeout(function(){sntThrow(f,1,1);},SNT_MS.e*.405);setTimeout(function(){sntThrow(f,1,0);},SNT_MS.e*.725);}
  return k;}
/* المشاهد الجديدة: f يتدلى من تحت الحروف، g يطل من جنب اللوجو، h يطلع من جوه دايرة الـ B. كلهم بيرموا تلج. */
function sntAct2(el,k){var host=el.parentNode,g=host._sg||{},hr=host.getBoundingClientRect(),X=el.querySelector('.sntX'),Wr=X.querySelector('.sntW');if(!hr.width||!hr.height)return;
  var L=g.left==null?0:g.left,W=g.width==null?100:g.width,T=g.top==null?40:g.top,B=g.bottom==null?80:g.bottom,S=(g.size||22)/100*hr.height/.72,SW=S*40/56,css='';
  if(k==='g'){var room=[hr.left,window.innerWidth-hr.right],side=room[1]>=SW*.8?1:room[0]>=SW*.8?0:-1;if(side<0)k='f';
    else{var top=hr.height*(T+B)/200-S/2;css=(side?'left:'+(hr.width*(L+W)/100).toFixed(1):'left:'+(hr.width*L/100-SW).toFixed(1))+'px;top:'+top.toFixed(1)+'px;width:'+SW.toFixed(1)+'px;height:'+S.toFixed(1)+'px;transform:scaleX('+(side?1:-1)+')';}}
  if(k==='f'){var x0=hr.width*L/100+Math.random()*Math.max(0,hr.width*W/100-SW);css='left:'+x0.toFixed(1)+'px;top:'+(hr.height*B/100).toFixed(1)+'px;width:'+SW.toFixed(1)+'px;height:'+S.toFixed(1)+'px';}
  if(k==='h'){var c=g.ring||[34.9,48.4,25.6],cs=c[2]/100*hr.width,ch=cs;css='left:'+(c[0]/100*hr.width-cs/2).toFixed(1)+'px;top:'+(c[1]/100*hr.height-ch/2).toFixed(1)+'px;width:'+cs.toFixed(1)+'px;height:'+ch.toFixed(1)+'px;border-radius:50%';}
  X.style.cssText=css;el.className='snt k-'+k;
  var done=function(e){if(e&&e.target!==Wr)return;Wr.removeEventListener('animationend',done);if(el.className==='snt k-'+k)el.className='snt';};
  Wr.addEventListener('animationend',done);setTimeout(function(){done();},SNT_MS[k]+900);
  var sv=Wr.querySelector('svg');setTimeout(function(){sntThrow(sv,1,1);},SNT_MS[k]*.42);setTimeout(function(){sntThrow(sv,1,0);},SNT_MS[k]*.7);
  return k;}
/* كور التلج: بتطلع من إيده لحظة الرمية، تتحدف لفوق شوية وتنزل لحد آخر الشاشة وتختفي. واحدة كبيرة ومعاها فتافيت صغيرة. */
function sntThrow(f,n,big0){try{if(!f.isConnected||document.hidden)return;var r=f.getBoundingClientRect();if(!r.width)return;
  var L=document.getElementById('sntS');if(!L){L=document.createElement('div');L.id='sntS';L.setAttribute('aria-hidden','true');document.body.appendChild(L);}
  var m=n+2+Math.floor(Math.random()*2),dir=Math.random()<.5?-1:1;
  for(var i=0;i<m;i++){(function(i){var big=i<n&&(big0||Math.random()<.5),s=i<n?(big?11+Math.round(Math.random()*4):7+Math.round(Math.random()*2)):3+Math.round(Math.random()*2),c=document.createElement('i');
    c.style.cssText='left:'+(r.left+r.width*.86-s/2).toFixed(0)+'px;top:'+(r.top+r.height*.2).toFixed(0)+'px;width:'+s+'px;height:'+s+'px;animation-duration:'+(2.4+Math.random()*1.6).toFixed(2)+'s;animation-delay:'+(i<n?0:.05+i*.04).toFixed(2)+'s';
    c.style.setProperty('--dx',(dir*(30+Math.random()*90)+(i<n?0:(Math.random()*2-1)*26)).toFixed(0)+'px');c.style.setProperty('--dy',(window.innerHeight-r.top+30).toFixed(0)+'px');
    c.addEventListener('animationend',function(){c.remove();});L.appendChild(c);})(i);}}catch(e){}}
})();
