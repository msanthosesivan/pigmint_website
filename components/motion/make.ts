// @ts-nocheck
/* "What we make" motion: hero intro, scroll reveals, and the optional sound on a category. */
export function runMake(){
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var gsap=window.gsap,ScrollTrigger=window.ScrollTrigger,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* sound plays only after a click, and only while its category is on screen */
var sounds=[];
$$('.snd').forEach(function(b){var a=b.parentNode.querySelector('audio'),s={on:false,view:false};
s.upd=function(){b.textContent=s.on?'Sound on':'Sound off';b.setAttribute('aria-pressed',s.on?'true':'false');
if(s.on&&s.view){var p=a.play();if(p&&p.catch)p.catch(function(){})}else a.pause()};
b.addEventListener('click',function(){var on=!s.on;sounds.forEach(function(o){if(o!==s&&o.on){o.on=false;o.upd()}});s.on=on;s.upd()});
new IntersectionObserver(function(en){s.view=en[en.length-1].isIntersecting;s.upd()},{threshold:.2}).observe(b.parentNode);
sounds.push(s)});

if(reduce){$$('.ph video').forEach(function(v){v.removeAttribute('autoplay');v.pause()});return}
gsap.from('.hf',{opacity:0,y:28,duration:.9,ease:'expo.out',stagger:.08,delay:.1});
$$('.cat').forEach(function(s){
gsap.from($$('.rv',s),{y:40,opacity:0,duration:1,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:s,start:'top 72%'}});
var list=s.querySelector('.items');
if(list)gsap.from($$('li',list),{y:40,opacity:0,duration:.8,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:list,start:'top 88%'}});
});
if(document.querySelector('.mat'))gsap.from('.mat-row > *',{y:30,opacity:0,duration:.8,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'.mat',start:'top 80%'}});
gsap.from('.cta .rv',{y:40,opacity:0,duration:1,ease:'expo.out',stagger:.1,scrollTrigger:{trigger:'.cta',start:'top 70%'}});
ScrollTrigger.refresh();
}
