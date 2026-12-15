// @ts-nocheck
/* Homepage motion: preloader, hero, showreel, 3D steps, work rail, pinned question.
   Expects window.gsap, window.ScrollTrigger, window.Lenis and window.THREE (set in Motion.tsx). */
export function runHome(){
var PG=window.PG;

var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var root=$('#top');
var hasG=!!(window.gsap&&window.ScrollTrigger);
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var desk=matchMedia('(min-width: 900px)');

/* ---------- theme ---------- */
var theme='dark',glTheme=function(){};
try{theme=localStorage.getItem('pigmint-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}
function setTheme(t){theme=t;root.classList.toggle('t-light',t==='light');root.classList.toggle('t-dark',t!=='light');
$('#themeBtn').setAttribute('aria-label',t==='light'?'Switch to dark theme':'Switch to light theme');
try{localStorage.setItem('pigmint-theme',t)}catch(e){}glTheme(t)}
$('#themeBtn').addEventListener('click',function(){setTheme(theme==='light'?'dark':'light')});
setTheme(theme);

/* ---------- services: steps ---------- */
var STEPS=[['Meet','We sit down and understand the product and the customer.'],['Diagnose','We audit the current pack and name the real problem.'],['Design','Structure, graphics and material, solved together.'],['Hand over','Print-ready dielines and specs for your own vendor.'],['Prototype','Physical samples you can hold and test.'],['Produce','Printing, die-cutting and finishing, quality checked.'],['Deliver','Finished packs at your door, ready to fill.']];
var CAPS=['Around the table','Finding the real problem','Structure, graphics, material','Dielines and specs, handed over','A sample to hold and test','On the press','Stacked at your door'];
var ol=$('#steps'),mode='design',step=0,max=4,glShow=function(){},svcST=null,lenis=null;
ol.innerHTML=STEPS.map(function(s,i){return '<li data-i="'+(i+1)+'"><button type="button"><span class="n">0'+(i+1)+'</span><span><span class="t">'+s[0]+'</span><span class="b"><span>'+s[1]+'</span></span></span></button></li>'}).join('');
var lis=$$('#steps li');
function setStep(n){n=Math.max(1,Math.min(max,n));
lis.forEach(function(li,i){li.classList.toggle('off',i>=max);li.classList.toggle('on',i===n-1);var b=li.firstChild;if(i===n-1)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
$('#cap').textContent=CAPS[n-1];$('#cnt').textContent='0'+n+' / 0'+max;
$('#gl').setAttribute('aria-label','3D illustration: '+STEPS[n-1][0]+'. '+CAPS[n-1]);
if(n!==step){step=n;glShow(n-1)}}
function stepFromProgress(p){return Math.min(max,Math.floor(p*max*0.9999)+1)}
function setMode(m){mode=m;max=m==='design'?4:7;$('#tog').classList.toggle('make',m==='make');
$('#bDesign').setAttribute('aria-pressed',m==='design');$('#bMake').setAttribute('aria-pressed',m==='make');
if(svcST&&svcST.isActive)setStep(stepFromProgress(svcST.progress));else setStep(Math.min(step||1,max))}
$('#bDesign').addEventListener('click',function(){setMode('design')});
$('#bMake').addEventListener('click',function(){setMode('make')});
ol.addEventListener('click',function(e){var li=e.target.closest('li');if(!li)return;var i=+li.getAttribute('data-i');
if(svcST){var y=svcST.start+((i-.5)/max)*(svcST.end-svcST.start);if(lenis)lenis.scrollTo(y);else window.scrollTo(0,y)}else setStep(i)});

/* ---------- services: 3D scenes ---------- */
function initGL(){
if(!window.THREE)return;
var T=THREE,cv=$('#gl'),stage=$('#stage'),R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
var scene=new T.Scene(),cam=new T.PerspectiveCamera(27,1,.1,100);
cam.position.set(5.8,4.6,8.6);cam.lookAt(0,.85,0);
scene.add(new T.HemisphereLight(0xffffff,0x6b5a45,.82));
var sun=new T.DirectionalLight(0xffffff,.62);sun.position.set(3,6,4);scene.add(sun);
var world=new T.Group();scene.add(world);
function L(c){return new T.MeshLambertMaterial({color:c})}
var M={kraft:L(0xC89B6C),kin:L(0xA97F54),cocoa:L(0x8B5A44),cream:L(0xF3ECDD),ember:L(0xD9663F),fig:L(0xE8DCC8),disc:new T.MeshBasicMaterial({color:0x17221C})};
function add(m,x,y,z,p){m.position.set(x||0,y||0,z||0);(p||world).add(m);return m}
function bx(w,h,d,m,x,y,z,p){return add(new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z,p)}
function cyl(a,b,h,m,x,y,z,p){return add(new T.Mesh(new T.CylinderGeometry(a,b,h,28),m),x,y,z,p)}
function sph(r,m,x,y,z,p){return add(new T.Mesh(new T.SphereGeometry(r,24,18),m),x,y,z,p)}
function grp(x,y,z,p){return add(new T.Group(),x,y,z,p)}
function fig(p,x,z,ry,aL,aR,y0){var g=grp(x,y0||0,z,p);g.rotation.y=ry||0;
cyl(.22,.22,.75,M.fig,0,.375,0,g);sph(.22,M.fig,0,.75,0,g);g.head=sph(.25,M.fig,0,1.32,0,g);
[[-1,aL||[0,.3]],[1,aR||[0,.3]]].forEach(function(a){var pv=grp(a[0]*.25,.76,0,g);cyl(.075,.075,.7,M.fig,0,-.35,0,pv);sph(.075,M.fig,0,-.7,0,pv);pv.rotation.x=a[1][0];pv.rotation.z=a[0]*a[1][1];g[a[0]<0?'aL':'aR']=pv});
return g}
function net(p,s,m,x,y,z){var t=.04,g=grp(x,y,z,p);bx(s,t,s,m,0,t/2,0,g);
var px=grp(s/2,0,0,g),nx=grp(-s/2,0,0,g),pz=grp(0,0,s/2,g),nz=grp(0,0,-s/2,g),lp=grp(0,0,-s,nz);
bx(s,t,s,m,s/2,t/2,0,px);bx(s,t,s,m,-s/2,t/2,0,nx);bx(s,t,s,m,0,t/2,s/2,pz);bx(s,t,s,m,0,t/2,-s/2,nz);bx(s,t,s,m,0,t/2,-s/2,lp);
g.fold=function(a,b){px.rotation.z=a;nx.rotation.z=-a;pz.rotation.x=-a;nz.rotation.x=a;lp.rotation.x=b};g.lid=lp;return g}
var H=Math.PI/2;
function closed(p,s,x,y,z){var g=net(p,s,M.kraft,x,y,z);g.fold(H,H);bx(s*.2,.03,s+.03,M.cocoa,0,s+.03,0,g);bx(s*.2,s*.4,.03,M.cocoa,0,s*.8,s/2+.03,g);return g}
cyl(3.0,3.0,.04,M.disc,0,-.04,0);
var S=[];
function sc(build){var g=grp(0,0,0);g.visible=false;var u=build(g)||function(){};S.push({g:g,u:u})}

/* 01 Meet */
sc(function(g){
cyl(1.15,1.15,.08,M.cream,0,.84,0,g);cyl(.12,.12,.8,M.cocoa,0,.4,0,g);cyl(.55,.55,.06,M.cocoa,0,.03,0,g);
var a=fig(g,-1.95,0,H,[0,.25],[-1.2,.1]),b=fig(g,1.95,0,-H,[-1.0,.1],[0,.25]);
var n=net(g,.5,M.kraft,-.3,.88,.05);n.fold(H,-.5);n.rotation.y=.4;
var d=sph(.15,M.ember,.42,1.05,.1,g);
return function(t){d.position.y=1.08+Math.sin(t*2.2)*.06;a.head.position.y=1.32+Math.max(0,Math.sin(t*3))*.05;b.head.position.y=1.32+Math.max(0,Math.sin(t*3+2.4))*.05;a.aR.rotation.x=-1.2+Math.sin(t*3)*.12;b.aL.rotation.x=-1.0+Math.sin(t*3+2.4)*.12}});

/* 02 Diagnose */
sc(function(g){
var n=net(g,1.35,M.kraft,.35,0,-.1);n.fold(1.47,1.78);n.rotation.y=.45;
var d=sph(.11,M.ember,0,.8,.7,n);
fig(g,-1.75,.5,.7,[0,.25],[-1.9,.5]);
var mg=grp(1.2,1.0,1.5,g);add(new T.Mesh(new T.TorusGeometry(.46,.06,12,40),M.cream),0,0,0,mg);
add(new T.Mesh(new T.CircleGeometry(.46,40),new T.MeshBasicMaterial({color:0xF3ECDD,transparent:true,opacity:.16})),0,0,0,mg);
var h=cyl(.06,.06,.6,M.cocoa,.5,-.62,0,mg);h.rotation.z=.68;
return function(t){mg.position.x=1.0+Math.sin(t*.9)*.45;mg.position.y=.95+Math.cos(t*1.3)*.14;mg.lookAt(cam.position);var s=1+Math.sin(t*4)*.18;d.scale.set(s,s,s)}});

/* 03 Design */
sc(function(g){
var n=net(g,.95,M.kraft,-.1,0,.1);n.rotation.y=.5;
[[M.cream,-.75],[M.cocoa,-.2],[M.fig,.35]].forEach(function(s,i){var b=bx(.44,.04,.44,s[0],-2.2,.03,s[1],g);b.rotation.y=.2*(i-1)});
var r=bx(1.5,.04,.22,M.cream,1.75,.03,-1.0,g);r.rotation.y=-.35;
var pn=grp(1.9,.07,1.0,g);pn.rotation.y=.7;var pb=cyl(.06,.06,1.1,M.cream,0,0,0,pn);pb.rotation.z=H;var pt=cyl(.06,0,.18,M.cocoa,-.64,0,0,pn);pt.rotation.z=H;sph(.07,M.ember,.57,0,0,pn);
return function(t){var p=Math.sin(t*.9-H)*.5+.5;p=p*p*(3-2*p);n.fold(Math.min(1,p/.7)*H,Math.max(0,(p-.6)/.4)*H)}});

/* 04 Hand over */
sc(function(g){
var f=net(g,.6,M.kraft,-1.55,0,.5);f.fold(0,0);f.rotation.y=.3;
closed(g,.95,.85,0,-.6).rotation.y=-.35;
var sh=[];for(var i=0;i<3;i++){var s=bx(.75,.025,1.0,M.cream,1.55,.03+i*.035,1.25,g);s.rotation.y=.25+i*.09;sh.push(s)}
var dd=cyl(.09,.09,.012,M.ember,.2,.02,-.3,sh[2]);
fig(g,2.6,.3,-1.2,[-.9,.15],[0,.25]);
return function(t){sh[2].position.y=.14+Math.sin(t*2)*.04}});

/* 05 Prototype */
sc(function(g){
var n=net(g,.85,M.cream,.3,0,.2);n.fold(H,-.45);
bx(.6,.4,.6,M.cocoa,-1.0,.2,.2,g);
var f=fig(g,-1.0,.2,H,[-1.3,.12],[-1.3,.12],.4);
var d=sph(.19,M.ember,.3,2,.2,g);
return function(t){var ph=(t*.45)%1,y=ph<.55?2.1-Math.pow(ph/.55,2)*1.8:.3,s=ph<.1?ph/.1:ph>.85?Math.max(.001,(1-ph)/.15):1;d.position.y=y;d.scale.set(s,s,s);f.aL.rotation.x=f.aR.rotation.x=-1.3+Math.sin(t*2)*.1}});

/* 06 Produce */
sc(function(g){
bx(4.6,.3,1.25,M.cocoa,0,.37,0,g);bx(4.6,.04,1.05,M.kin,0,.54,0,g);
[[-2,.5],[-2,-.5],[2,.5],[2,-.5]].forEach(function(l){bx(.14,.22,.14,M.cocoa,l[0],.11,l[1],g)});
bx(.16,2.0,.16,M.cream,.2,1.0,.78,g);bx(.16,2.0,.16,M.cream,.2,1.0,-.78,g);bx(.5,.2,1.72,M.cream,.2,2.05,0,g);
var head=grp(.2,1.4,0,g);bx(.95,.3,.95,M.fig,0,0,0,head);cyl(.07,.07,.9,M.cream,0,.55,0,head);
var ro=cyl(.24,.24,1.05,M.cream,-1.7,.82,0,g);ro.rotation.x=H;bx(.06,.5,.06,M.cocoa,-1.7,.62,.58,g);bx(.06,.5,.06,M.cocoa,-1.7,.62,-.58,g);
var it=[];for(var i=0;i<4;i++){var q=grp(0,.58,0,g);q.sq=bx(.78,.04,.78,M.cream,0,0,0,q);q.cr=grp(0,0,0,q);bx(.8,.04,.27,M.kraft,0,0,0,q.cr);bx(.27,.04,.8,M.kraft,0,0,0,q.cr);it.push(q)}
fig(g,-.9,1.35,2.6,[0,.25],[-1.0,.3]);
return function(t){var sp=.55;it.forEach(function(q,i){var x=((t*sp+i*1.15)%4.6)-2.3;q.position.x=x;q.sq.visible=x<.2;q.cr.visible=x>=.2});
var ph=((t*sp+2.3-.2)%1.15)/1.15,dn=ph<.12?ph/.12:ph<.24?1-(ph-.12)/.12:0;head.position.y=1.42-dn*.62;ro.rotation.y=t*2}});

/* 07 Deliver */
sc(function(g){
closed(g,.8,-.43,0,.25);closed(g,.8,.43,0,.25);
var c=net(g,.8,M.kraft,0,.86,.25);bx(.16,.32,.03,M.cocoa,0,.64,.43,c);var tp=bx(.16,.03,.83,M.cocoa,0,.03,-.4,c.lid);
bx(.95,1.25,.6,M.cocoa,0,.625,-.72,g);
var f=fig(g,0,-.72,0,[-1.15,.18],[-1.15,.18],1.25);
var d=sph(.12,M.ember,1.55,.12,1.0,g);
return function(t){var o=Math.max(0,Math.sin(t*1.6))*.22;c.fold(H,H-o);f.position.y=1.25+o*.3}});

var cur=-1,t0=performance.now(),vis=true,tx=0,ty=0;
glShow=function(i){
if(cur===i)return;var old=S[cur],nw=S[i];cur=i;
if(!hasG||reduce){S.forEach(function(s){s.g.visible=false});nw.g.visible=true;nw.g.scale.set(1,1,1);return}
if(old){gsap.killTweensOf(old.g.scale);gsap.to(old.g.scale,{x:.001,y:.001,z:.001,duration:.3,ease:'power2.in',onComplete:function(){old.g.visible=false}});gsap.to(old.g.rotation,{y:.7,duration:.3,ease:'power2.in'})}
gsap.killTweensOf(nw.g.scale);gsap.killTweensOf(nw.g.rotation);nw.g.visible=true;
gsap.fromTo(nw.g.scale,{x:.001,y:.001,z:.001},{x:1,y:1,z:1,duration:.8,delay:old?.22:0,ease:'back.out(1.5)'});
gsap.fromTo(nw.g.rotation,{y:-.8},{y:0,duration:1,delay:old?.22:0,ease:'expo.out'})};
glTheme=function(t){M.fig.color.set(t==='light'?0x2B3B32:0xE8DCC8);M.disc.color.set(t==='light'?0xDFD1B9:0x17221C)};
glTheme(theme);
stage.addEventListener('mousemove',function(e){var r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2});
stage.addEventListener('mouseleave',function(){tx=ty=0});
if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(stage);
var W=0,Hh=0;
function frame(){
if(!vis)return;var w=stage.clientWidth,h=stage.clientHeight;
if(w!==W||h!==Hh){W=w;Hh=h;R.setSize(w,h,false);cam.aspect=w/h;var k=Math.max(1,1.25/cam.aspect);cam.position.set(4.9*k,3.9*k,7.3*k);cam.lookAt(0,.85,0);cam.updateProjectionMatrix()}
var t=(performance.now()-t0)/1000;if(S[cur]&&!reduce)S[cur].u(t);
world.rotation.y+=(tx*.105-world.rotation.y)*.08;world.rotation.x+=(ty*.05-world.rotation.x)*.08;
R.render(scene,cam)}
if(hasG)gsap.ticker.add(frame);else(function loop(){frame();requestAnimationFrame(loop)})();
if(step)glShow(step-1);
}
setMode('design');setStep(1);
try{initGL()}catch(e){}

/* ---------- no animation library: static page ---------- */
if(!hasG){document.documentElement.classList.remove('pre');return}
gsap.registerPlugin(ScrollTrigger);

/* ---------- smooth scroll ---------- */
if(window.Lenis&&!reduce){
lenis=new Lenis({duration:1.2,easing:function(t){return t===1?1:1-Math.pow(2,-10*t)}});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
if(window.PG)PG.lenis=lenis;
}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();if(lenis)lenis.scrollTo(t);else t.scrollIntoView()})});

/* nav hide / show */
var nav=$('#nav'),lastY=0;
function navDir(y){nav.classList.toggle('hide',y>lastY&&y>240);lastY=y}
if(lenis)lenis.on('scroll',function(e){navDir(e.scroll)});else window.addEventListener('scroll',function(){navDir(window.scrollY)},{passive:true});

/* cursor */
var cur=$('#cur');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
var cx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'});
window.addEventListener('mousemove',function(e){cur.style.opacity=1;cx(e.clientX);cy(e.clientY)});
$$('[data-cursor]').forEach(function(el){el.addEventListener('mouseenter',function(){cur.firstChild.textContent=el.getAttribute('data-cursor');cur.classList.add('big')});el.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
var talk=$('#talk');
talk.addEventListener('mousemove',function(e){var r=talk.getBoundingClientRect();gsap.to(talk,{x:(e.clientX-r.left-r.width/2)*.35,y:(e.clientY-r.top-r.height/2)*.35,duration:.4})});
talk.addEventListener('mouseleave',function(){gsap.to(talk,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'})});
}

/* ---------- hero intro ---------- */
function heroLoop(){
gsap.to('#hArm',{rotation:6,svgOrigin:'614 311',duration:2.2,ease:'sine.inOut',yoyo:true,repeat:-1});
gsap.fromTo('#hFlapL',{rotation:-1.5},{rotation:1.5,svgOrigin:'510 430',duration:2.4,ease:'sine.inOut',yoyo:true,repeat:-1});
gsap.fromTo('#hFlapR',{rotation:1.5},{rotation:-1.5,svgOrigin:'718 430',duration:2.4,ease:'sine.inOut',yoyo:true,repeat:-1});
gsap.to('#hPress',{y:7,duration:.22,ease:'power2.in',yoyo:true,repeat:1,repeatDelay:.05,delay:3,onComplete:function(){gsap.to('#hPress',{y:7,duration:.22,ease:'power2.in',yoyo:true,repeat:-1,repeatDelay:4.2})}});
}
function heroIntro(){
if(reduce){gsap.set('.ltr,.fgr',{y:0});return}
var tl=gsap.timeline({onComplete:heroLoop});
tl.to('.ltr,.fgr',{y:0,duration:1.15,ease:'expo.out',stagger:.07})
.from('.hf',{opacity:0,y:24,duration:.8,ease:'power3.out',stagger:.08},'-=.8')
.to('#hArm',{rotation:100,svgOrigin:'614 311',duration:.6,ease:'power2.inOut'},'-=.2')
.to('#hArm',{rotation:0,svgOrigin:'614 311',duration:.7,ease:'back.out(1.6)'},'+=.12')
.to('#hPress',{y:12,duration:.16,ease:'power2.in'},'-=.5')
.to('#hPress',{y:0,duration:.5,ease:'elastic.out(1,.45)'});
}
/* ---------- preloader: plays inside the hero logo itself ---------- */
var seen=false;try{seen=sessionStorage.getItem('pigmint-pre')==='1';sessionStorage.setItem('pigmint-pre','1')}catch(e){}
if(reduce){}
else if(seen){gsap.set('.ltr,.fgr',{y:780});heroIntro()}
else{
try{history.scrollRestoration='manual'}catch(e){}
window.scrollTo(0,0);if(lenis)lenis.stop();
var O='614 311';
gsap.set('.ltr',{y:780});gsap.set('#nav,.hf',{opacity:0});gsap.set('.hf',{y:24});
gsap.set('#hExtA,#hExtB,#hSlideFl',{opacity:1});
gsap.set('#hBoxA',{opacity:0,y:150});gsap.set('#hSlide',{x:-1079});gsap.set('#hPress',{y:-48});
gsap.timeline({defaults:{ease:'power2.inOut'}})
.from('.fgr',{opacity:0,duration:.5})
.to('#hArm',{rotation:100,svgOrigin:O,duration:.6},'+=.2')
.set('#hDot',{opacity:0})
.to('#hSlide',{y:9,duration:.09,yoyo:true,repeat:1})
.addLabel('go')
.to('#hSlide',{x:0,duration:1,ease:'power3.inOut'},'go')
.to('#hBoxA',{opacity:1,duration:.25,ease:'power1.out'},'go+=.3')
.to('#hBoxA',{y:0,duration:.6,ease:'back.out(1.3)'},'go+=.3')
.to('#hArm',{rotation:0,svgOrigin:O,duration:.6,ease:'back.out(1.5)'},'go+=.3')
.set('#hDot',{opacity:1,scale:0,transformOrigin:'50% 50%'},'go+=.5')
.to('#hDot',{scale:1,duration:.4,ease:'back.out(2)'},'go+=.5')
.to('#hSlideFl',{opacity:0,duration:.2},'go+=.8')
.to('#hPress',{y:0,duration:.34,ease:'back.out(2.2)'},'go+=1')
.to('#hSlide',{y:6,duration:.08,yoyo:true,repeat:1},'go+=1.2')
.to('.ltr',{y:0,duration:1.1,ease:'expo.out',stagger:.07},'go+=1.3')
.set('#hExtA,#hExtB',{opacity:0})
.to('#nav',{opacity:1,duration:.7,ease:'power1.out'},'-=.5')
.to('.hf',{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.08},'<')
.add(function(){if(lenis)lenis.start();heroLoop()});
}

/* ---------- scroll scenes ---------- */
var mp=$('#maniP');mp.innerHTML=mp.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
document.documentElement.classList.remove('pre');

var mm=gsap.matchMedia();
mm.add({desk:'(min-width: 900px)',mob:'(max-width: 899px)',motion:'(prefers-reduced-motion: no-preference)'},function(ctx){
var D=ctx.conditions.desk,ok=ctx.conditions.motion;
var frame=$('.reel-frame');
if(!ok){gsap.set(frame,D?{scale:.5,xPercent:22,borderRadius:48}:{scale:.6,yPercent:-18,borderRadius:40});gsap.set('.mani p .w',{opacity:1});return}

/* hero drift */
gsap.to('.hero-wm',{yPercent:-16,scale:.88,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* showreel: grow to full bleed, then shrink and land beside the text */
gsap.timeline({scrollTrigger:{trigger:'#reel',pin:true,start:'top top',end:'+=260%',scrub:.6}})
.fromTo(frame,{scale:.4,borderRadius:70},{scale:1,borderRadius:0,duration:1,ease:'power2.inOut'})
.to({},{duration:.35})
.to(frame,D?{scale:.5,xPercent:22,borderRadius:48,duration:1,ease:'power2.inOut'}:{scale:.6,yPercent:-18,borderRadius:40,duration:1,ease:'power2.inOut'})
.from('.reel-text > *',{opacity:0,y:50,stagger:.14,duration:.45,ease:'power2.out'},'-=.5')
.to({},{duration:.25});

/* manifesto */
gsap.to('.mani p .w',{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:'#maniP',start:'top 82%',end:'bottom 45%',scrub:true}});
ScrollTrigger.create({trigger:'#stats',start:'top 85%',once:true,onEnter:function(){
gsap.from('#stats > div',{opacity:0,y:40,duration:.8,ease:'power3.out',stagger:.12});
$$('#stats .num').forEach(function(el){var o={v:0},to=+el.getAttribute('data-to'),suf=el.getAttribute('data-suf');
gsap.to(o,{v:to,duration:1.8,ease:'power2.out',onUpdate:function(){el.textContent=Math.round(o.v)+suf}})})}});

/* headings */
$$('.rv').forEach(function(h){gsap.from(h,{yPercent:60,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 92%'}})});

/* services */
if(D){svcST=ScrollTrigger.create({trigger:'#services',pin:true,start:'top top',end:'+=320%',onUpdate:function(s){setStep(stepFromProgress(s.progress))}});
ctx.add(function(){});}
var kill=function(){svcST=null};

/* selected work */
var rail=$('#rail'),cards=$$('.card');
function tilt(){var x=+gsap.getProperty(rail,'x'),vw=window.innerWidth;
cards.forEach(function(c){var d=(c.offsetLeft+c.offsetWidth/2+x-vw/2)/vw;d=Math.max(-1.4,Math.min(1.4,d));
gsap.set(c,{rotationY:d*-16,z:-Math.abs(d)*60,transformPerspective:0});gsap.set(c.querySelector('.card-img'),{xPercent:d*-5})})}
if(D){
gsap.to(rail,{x:function(){return -(rail.scrollWidth-window.innerWidth)},ease:'none',scrollTrigger:{trigger:'#work',pin:true,start:'top top',end:function(){return '+='+(rail.scrollWidth-window.innerWidth)},scrub:.8,invalidateOnRefresh:true}});
gsap.ticker.add(tilt);
gsap.from(cards,{y:120,opacity:0,duration:1,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:'#work',start:'top 55%'}});
}else{
cards.forEach(function(c){gsap.from(c,{scale:.9,opacity:0,y:50,duration:.9,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 88%'}})});
}

/* pinned question */
var lines=$$('.ask-line span');gsap.set(lines,{yPercent:115});gsap.set('#qFig',{y:320});gsap.set('#qLid',{y:-44});
var q=gsap.timeline({scrollTrigger:{trigger:'#contact',pin:true,start:'top top',end:'+=380%',scrub:.6}});
q.to('.ask-bg',{opacity:1,duration:6,ease:'none'},0);
lines.forEach(function(l,i){var at=i*2;
q.to(l,{yPercent:0,duration:.8,ease:'power3.out'},at).to('#qDot',{y:[80,160,240,320,440][i],duration:.8,ease:'power2.inOut'},at);
if(i<4)q.to(l,{yPercent:-115,duration:.6,ease:'power3.in'},at+1.4)});
q.to('#qFig',{y:0,duration:.9,ease:'back.out(1.3)'},8.7).to('#qFlaps',{opacity:0,duration:.25},9.5).to('#qLid',{y:0,duration:.35,ease:'power2.in'},9.6)
.from('.ask-cta',{opacity:0,y:40,duration:.8,ease:'power2.out'},9.2).to({},{duration:.6});

/* footer */
gsap.from('#footWm',{yPercent:100,ease:'none',scrollTrigger:{trigger:'.foot-wm',start:'top 100%',end:'top 55%',scrub:.5}});

return function(){svcST=null;gsap.ticker.remove(tilt);gsap.set(cards,{clearProps:'all'})};
});

/* manifesto words (split before triggers measure) */
/* marquee, speed tied to scroll velocity */
var mqs=$$('.mq').map(function(el){return {el:el,dir:+el.getAttribute('data-dir'),x:0}});
gsap.ticker.add(function(t,dt){if(reduce)return;var v=lenis?Math.abs(lenis.velocity):0,k=dt/16.7;
mqs.forEach(function(m){var half=m.el.scrollWidth/2;m.x+=m.dir*(1.1+v*.55)*k;if(m.x<=-half)m.x+=half;if(m.x>0)m.x-=half;m.el.style.transform='translate3d('+m.x+'px,0,0)'})});

window.addEventListener('load',function(){ScrollTrigger.refresh()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});

}

/* mobile menu */
export function runMenu(){
var PG=window.PG,mnav=document.getElementById('mnav'),mb=document.getElementById('menuBtn');
function menu(open){mnav.classList.toggle('open',open);mb.setAttribute('aria-expanded',open);if(PG.lenis){if(open)PG.lenis.stop();else PG.lenis.start()}}
mb.addEventListener('click',function(){menu(!mnav.classList.contains('open'))});
Array.prototype.forEach.call(mnav.querySelectorAll('a'),function(a){a.addEventListener('click',function(){menu(false)})});
}
