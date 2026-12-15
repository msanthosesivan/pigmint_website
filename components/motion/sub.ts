// @ts-nocheck
/* Inner-page motion: page titles, the freestyle work grid and filters, scroll reveals, and the contact send. */
export function runSub(){

var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var hasG=!!(window.gsap&&window.ScrollTrigger),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,PG=window.PG;
/* split the big page titles into letters, with the ember dot as the full stop */
$$('.wh-l').forEach(function(h){var t=h.getAttribute('data-t');h.setAttribute('aria-label',t);
h.innerHTML=t.split('').map(function(c,i){return c===' '?'<span class="sp"></span>':(c==='.'&&i===t.length-1)?'<span class="dotI"></span>':'<span>'+c+'</span>'}).join('')});

/* ---------- Unboxed: freestyle layout + filters ---------- */
var P=[['1 / span 7','4 / 3',0],['9 / span 4','4 / 5',180],['2 / span 4','1 / 1',40],['7 / span 6','16 / 10',150],['1 / span 5','4 / 5',20],['7 / span 5','4 / 3',220],['3 / span 8','16 / 9',60],['1 / span 4','1 / 1',0],['6 / span 6','4 / 3',130]];
var cards=$$('.wk'),tabs=$$('.ftab'),cur='all';
function layout(){var i=0;cards.forEach(function(c){var on=cur==='all'||c.getAttribute('data-svc')===cur;c.hidden=!on;if(!on)return;var p=P[i%P.length];
c.style.setProperty('--col',p[0]);c.style.setProperty('--mt',p[2]+'px');c.querySelector('.wk-pic').style.setProperty('--ar',p[1]);i++})}
function pick(v){cur=v;tabs.forEach(function(t){t.setAttribute('aria-pressed',t.getAttribute('data-f')===v)});
if(!hasG||reduce){layout();return}
gsap.to('#grid',{opacity:0,y:30,duration:.25,ease:'power2.in',onComplete:function(){layout();ScrollTrigger.refresh();gsap.fromTo(cards.filter(function(c){return !c.hidden}).map(function(c){return c.firstChild}),{opacity:0,y:60},{opacity:1,y:0,duration:.8,ease:'expo.out',stagger:.06});gsap.set('#grid',{opacity:1,y:0})}})}
tabs.forEach(function(t){t.addEventListener('click',function(){pick(t.getAttribute('data-f'))})});
layout();

/* ---------- Contact: the message becomes a parcel, leaves on the truck, then opens WhatsApp ---------- */
(function(){
var form=$('#dForm');if(!form)return;
var txt=$('#dText'),nm=$('#dName'),msg=$('#dMsg'),again=$('#dAgain'),hint=$('#dHint'),link=$('#dWa'),busy=false,url='';
var MSG0=msg.textContent,HINT0=hint.textContent;
function wa(){var n=nm.value.trim();return 'https://wa.me/'+form.getAttribute('data-wa')+'?text='+encodeURIComponent(txt.value.trim()+(n?'\n\n- '+n:''))}
function done(){msg.textContent='Packed and on its way. WhatsApp is opening, just press send.';again.hidden=false;link.href=url;link.hidden=false;busy=false;setTimeout(function(){window.location.href=url},900)}
function send(){if(busy)return;if(!txt.value.trim()){hint.textContent='Write a message first, then press Enter.';hint.style.color='var(--emt)';txt.focus();return}
busy=true;hint.textContent=HINT0;hint.style.color='';url=wa();
try{fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:nm.value.trim(),message:txt.value.trim()}),keepalive:true}).catch(function(){})}catch(e){}
if(!hasG||reduce){form.style.visibility='hidden';done();return}
gsap.timeline({onComplete:done})
.to(form,{scale:.1,opacity:0,x:function(){var f=form.getBoundingClientRect(),b=document.getElementById('dBox').getBoundingClientRect();return b.left+b.width/2-(f.left+f.width/2)},y:function(){var f=form.getBoundingClientRect(),b=document.getElementById('dBox').getBoundingClientRect();return b.top-40-(f.top+f.height/2)},rotation:-8,transformOrigin:'50% 50%',duration:.6,ease:'power3.in'})
.set(form,{visibility:'hidden'})
.fromTo('#dDot',{opacity:1,y:90,scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.2,ease:'back.out(3)',immediateRender:false},'-=.1')
.to('#dDot',{y:215,duration:.35,ease:'power2.in'})
.to('#dBox',{y:6,duration:.08,yoyo:true,repeat:1})
.to('#dFl',{opacity:0,duration:.15})
.fromTo('#dLid',{opacity:1,y:-50},{y:0,duration:.3,ease:'back.out(2.2)',immediateRender:false},'<')
.to('#dBox',{x:700,duration:.9,ease:'power3.inOut'},'+=.1')
.set('#dBox',{opacity:0})
.to('#dTruck',{y:5,duration:.09,yoyo:true,repeat:1})
.to('#dTruck',{x:1300,duration:1.25,ease:'power2.in'},'+=.1')
.to('#dW1',{rotation:900,svgOrigin:'830 262',duration:1.25,ease:'power2.in'},'<')
.to('#dW2',{rotation:900,svgOrigin:'1085 262',duration:1.25,ease:'power2.in'},'<');
}
function reset(){txt.value='';msg.textContent=MSG0;again.hidden=true;link.hidden=true;form.style.visibility='';
if(hasG){gsap.set(form,{clearProps:'all'});gsap.set('#dBox,#dTruck,#dW1,#dW2,#dFl,#dDot,#dLid',{clearProps:'all'});
if(!reduce){gsap.from(form,{opacity:0,y:30,duration:.6,ease:'power3.out'});gsap.from('#dTruck',{x:1300,duration:1.1,ease:'power3.out'});gsap.from('#dBox',{opacity:0,y:40,duration:.5,delay:.3})}}txt.focus()}
form.addEventListener('submit',function(e){e.preventDefault();send()});
txt.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}});
again.addEventListener('click',reset);

})();

if(!hasG||reduce)return;
/* ---------- page intros and scroll reveals (set up the first time a page is opened) ---------- */
var inited={};
function initPage(r){var root='[data-page="'+r+'"] ';
$$(root+'.rise').forEach(function(el){gsap.from(el,{y:70,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}})});
if($(root+'.whero'))gsap.to(root+'.whero .wh-l',{yPercent:-18,ease:'none',scrollTrigger:{trigger:root+'.whero',start:'top top',end:'bottom top',scrub:true}});
if(r==='work'){var SP=[-30,-110,-70,-20,-90,-40,-60,-100,-25];
cards.forEach(function(c,i){gsap.from(c.firstChild,{y:90,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 94%'}});
gsap.to(c,{y:SP[i%SP.length],ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}});
gsap.fromTo(c.querySelector('.wk-img'),{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}})})}
if(r==='about'){var o={v:0},b=$('.big30');gsap.to(o,{v:+b.getAttribute('data-to')||30,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:b,start:'top 90%'},onUpdate:function(){b.textContent=Math.round(o.v)+'+'}})}
ScrollTrigger.refresh()}
function intro(r){var root='[data-page="'+r+'"] ';
gsap.fromTo(root+'.wh-l span:not(.dotI)',{yPercent:115},{yPercent:0,duration:1.15,ease:'expo.out',stagger:.035});
gsap.fromTo(root+'.dotI',{scale:0},{scale:1,duration:.6,ease:'back.out(3)',delay:.75});
gsap.fromTo(root+'.wh-f',{opacity:0,y:24},{opacity:1,y:0,duration:.8,ease:'power3.out',stagger:.08,delay:.3});
if(r==='contact'){gsap.fromTo('#dTruck',{x:1300},{x:0,duration:1.3,ease:'power3.out',delay:.2});gsap.fromTo('#dBox',{opacity:0,y:40},{opacity:1,y:0,duration:.6,delay:.6})}}
['work','services','about','contact'].forEach(function(r){PG.enter[r]=function(){if(!inited[r]){inited[r]=1;initPage(r)}intro(r)}});
if(PG.cur!=='home')PG.enter[PG.cur]();

}

/* Shared behaviour for the inner pages (the homepage carries its own copy in home.ts). */
export function runCommon(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var gsap=window.gsap,ScrollTrigger=window.ScrollTrigger,PG=window.PG,root=$('#top'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,lenis=null;
var theme=root.classList.contains('t-light')?'light':'dark';
function setTheme(t){theme=t;root.classList.toggle('t-light',t==='light');root.classList.toggle('t-dark',t!=='light');
$('#themeBtn').setAttribute('aria-label',t==='light'?'Switch to dark theme':'Switch to light theme');try{localStorage.setItem('pigmint-theme',t)}catch(e){}}
$('#themeBtn').addEventListener('click',function(){setTheme(theme==='light'?'dark':'light')});
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!reduce){lenis=new window.Lenis({duration:1.2,easing:function(t){return t===1?1:1-Math.pow(2,-10*t)}});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);PG.lenis=lenis}
$$('a[href^="#"]').forEach(function(a){var hr=a.getAttribute('href');if(hr.length<2)return;a.addEventListener('click',function(e){var t=$(hr);if(!t)return;e.preventDefault();if(lenis)lenis.scrollTo(t);else t.scrollIntoView()})});
var nav=$('#nav'),lastY=0;function navDir(y){nav.classList.toggle('hide',y>lastY&&y>240);lastY=y}
if(lenis)lenis.on('scroll',function(e){navDir(e.scroll)});else window.addEventListener('scroll',function(){navDir(window.scrollY)},{passive:true});
var cu=$('#cur');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){var cx=gsap.quickTo(cu,'x',{duration:.35,ease:'power3'}),cy=gsap.quickTo(cu,'y',{duration:.35,ease:'power3'});
window.addEventListener('mousemove',function(e){cu.style.opacity=1;cx(e.clientX);cy(e.clientY)});
$$('[data-cursor]').forEach(function(el){el.addEventListener('mouseenter',function(){cu.firstChild.textContent=el.getAttribute('data-cursor');cu.classList.add('big')});el.addEventListener('mouseleave',function(){cu.classList.remove('big')})})}
if(!reduce)gsap.from('#footWm',{yPercent:100,ease:'none',scrollTrigger:{trigger:'.foot-wm',start:'top 100%',end:'top 55%',scrub:.5}});
window.addEventListener('load',function(){ScrollTrigger.refresh()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
}
