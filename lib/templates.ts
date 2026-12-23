// Server-side HTML for every public page. Markup is kept as tested HTML strings;
// all editable content is injected (escaped) from data/content.json.
import type { Content, Project } from "./content";
import type { MakeCategory } from "./make";
import { ART } from "./art";

export const e = (v: unknown) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n: number) => String(n).padStart(2, "0");
const SERVICE: Record<string, string> = { design: "Design only", make: "Design + Manufacture" };
const BG = ["#DFD1B9", "#C89B6C", "#2B3B32", "#D2C2A5", "#8B5A44"];

function picture(p: Project, cls: string, i: number) {
  const alt = e(p.name + ": " + p.solution);
  if (p.image) return `<img class="${cls}" src="${e(p.image)}" alt="${alt}" loading="lazy" decoding="async">`;
  const svg = ART[p.art] || ART[Object.keys(ART)[i % 8]];
  return svg.replace("__CLS__", cls);
}
function yearSpan(c: Content) {
  const ys = c.projects.map((p) => parseInt(p.year, 10)).filter((n) => !isNaN(n));
  if (!ys.length) return "";
  const a = Math.min(...ys), b = Math.max(...ys);
  return a === b ? String(a) : a + " to " + b;
}
function reel(c: Content) {
  const v = c.home.reelVideo, poster = c.home.reelPoster;
  if (v) return `<video src="${e(v)}"${poster ? ` poster="${e(poster)}"` : ""} muted autoplay loop playsinline preload="metadata" aria-label="pigmint showreel"></video>`;
  if (poster) return `<img src="${e(poster)}" alt="pigmint showreel" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;
  return `<span class="disp" style="position:relative;color:#C9CDBF;font-weight:600;font-size:clamp(1.5rem,4vw,3.5rem)">Showreel coming soon</span>`;
}
function stats(c: Content) {
  return c.home.stats.map((s) => `<div style="display:flex;flex-direction:column;gap:6px"><span class="disp num" data-to="${e(s.value)}" data-suf="${e(s.suffix)}" style="font-weight:600;font-size:64px;line-height:1">${e(s.value)}${e(s.suffix)}</span><span style="color:var(--mut)">${e(s.label)}</span></div>`).join("\n");
}
function homeCards(c: Content) {
  let list = c.projects.filter((p) => p.featured);
  if (!list.length) list = c.projects.slice(0, 6);
  return list.map((p, i) => `<a class="card" href="/work" data-cursor="View">
<div class="card-pic" style="background:${BG[i % BG.length]}">${picture(p, "card-img", i)}</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px"><span class="disp" style="font-weight: 600; font-size: 28px; line-height: 1.15">${e(p.name)}</span><span style="color: var(--mut); font-size: 14px">${e(p.year)}</span></div>
<span style="font-size: 12px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--mut)">${e(p.industry)}</span>
<span style="font-size: 15px">${e(p.problem)} <span aria-hidden="true">\u2192</span> ${e(p.solution)}</span>
</div>
</a>`).join("\n");
}
function workCards(c: Content) {
  return c.projects.map((p, i) => `<a class="wk" href="/contact" data-svc="${e(p.service)}" data-cursor="View"><div class="wk-in">
<div class="wk-pic" style="background:${BG[i % BG.length]}">${picture(p, "wk-img", i)}</div>
<div class="wk-meta"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:16px"><h3 class="disp">${e(p.name)}</h3><span style="color:var(--mut);font-size:14px">${e(p.year)}</span></div>
<p>${e(p.problem)} <span aria-hidden="true">\u2192</span> ${e(p.solution)}</p>
<div class="tags"><span>${e(p.industry)}</span><span>${SERVICE[p.service] || ""}</span></div></div>
</div></a>`).join("\n");
}
function photo(c: Content) {
  if (c.about.founderPhoto) return `<div class="photo rise" style="max-width:460px;padding:0"><img src="${e(c.about.founderPhoto)}" alt="${e(c.about.founderName)}" style="width:100%;height:100%;object-fit:cover"></div>`;
  return `<div class="photo rise" style="max-width:460px">Photo coming soon</div>`;
}
function founderLine(c: Content) {
  return c.about.founderLine ? `<p style="margin:0;max-width:44ch">${e(c.about.founderLine)}</p>` : "";
}

const THEME = `<script>(function(){try{var t=localStorage.getItem('pigmint-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light'){var r=document.getElementById('top');r.classList.remove('t-dark');r.classList.add('t-light')}}catch(e){}})()</script>`;
const PRE = `<script>(function(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('pre');setTimeout(function(){d.classList.remove('pre')},6000)}})()</script>`;

export function shellTop(c: Content, page: string) {
  const nav = NAV.replace(new RegExp('data-r="' + page + '"', "g"), 'data-r="' + page + '" aria-current="page"');
  return SYMBOL + `<div id="cur" aria-hidden="true"><span></span></div>\n<div id="top" class="pg t-dark">` + THEME + (page === "home" ? PRE : "") + nav;
}
export function shellBottom(c: Content) {
  return footer(c) + "</div>";
}
const SYMBOL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="wm" viewBox="120 110 2336 660">
<g fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M185.5 311.5V711.5"></path><circle cx="293" cy="418" r="106.5"></circle></g>
<g><circle cx="614" cy="186" r="37" fill="currentColor"></circle><path d="M581.5 418V311.5a32.5 32.5 0 0 1 65 0V418z" fill="currentColor"></path><path d="M597 326L550 440" stroke="currentColor" stroke-width="30" stroke-linecap="round"></path><g><path d="M622 318L712 228" stroke="currentColor" stroke-width="38" stroke-linecap="round"></path><circle cx="725" cy="205" r="33" fill="#D9663F"></circle></g><g><rect x="502" y="418" width="223" height="139" rx="12" fill="#C89B6C"></rect><path d="M510 430L455 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path><path d="M718 430L772 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path></g></g>
<g fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><circle cx="929" cy="418" r="106.5"></circle><path d="M1036.5 311.5V605A107 107 0 0 1 929.5 712H864.5"></path></g>
<g fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M1157.5 525V311.5M1157.5 390A79 79 0 0 1 1315.5 390V525M1315.5 390A79 79 0 0 1 1473.5 390V525"></path></g>
<g><circle cx="1692.5" cy="186" r="37" fill="currentColor"></circle><g><rect x="1581" y="428" width="223" height="129" rx="12" fill="#C89B6C"></rect></g><g><path d="M1660 377V311.5a32.5 32.5 0 0 1 65 0V377z" fill="currentColor"></path><path d="M1692 306L1600 366M1692 306L1785 366" stroke="currentColor" stroke-width="32" stroke-linecap="round"></path><rect x="1553" y="377" width="279" height="51" rx="10" fill="#8B5A44"></rect></g></g>
<g fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M1911.5 525V311.5M1911.5 418A106.5 106.5 0 0 1 2124.5 418V525"></path></g>
<g fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M2292.5 186V457A68 68 0 0 0 2360.5 525H2390M2227 311.5H2385"></path></g>
</symbol>
</svg>

`;
const NAV = `<div class="nav px s-base" id="nav">
<a href="/" aria-label="pigmint, home" style="display:flex;align-items:center;min-height:44px">
<svg viewBox="0 0 2336 660" aria-hidden="true" style="height:42px;width:auto;display:block;color:var(--fg)"><use href="#wm"></use></svg>
</a>
<nav class="nav-links" aria-label="Primary">
<a href="/work" data-r="work">Work</a><a href="/what-we-make" data-r="what-we-make">What we make</a><a href="/services" data-r="services">Services</a><a href="/about" data-r="about">About</a><a href="/contact" data-r="contact">Contact</a>
</nav>
<div style="display:flex;align-items:center;gap:12px">
<button type="button" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="mnav"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg></button>
<button type="button" id="themeBtn" aria-label="Switch theme" style="width:44px;height:44px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--fg);display:flex;align-items:center;justify-content:center;cursor:pointer">
<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"></circle><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"></path></svg>
</button>
<a class="pill" href="/contact" style="display:inline-flex;align-items:center;min-height:44px;padding:0 22px;border-radius:999px;background:var(--fg);color:var(--bg);font-size:15px;font-weight:500;text-decoration:none">Let's talk</a>
</div>
</div>

<div id="mnav" class="s-base">
<a href="/">Home</a>
<a href="/work" data-r="work">Work</a>
<a href="/what-we-make" data-r="what-we-make">What we make</a>
<a href="/services" data-r="services">Services</a>
<a href="/about" data-r="about">About</a>
<a href="/contact" data-r="contact">Contact</a>
</div>

`;
export function homeHtml(c: Content) {
  return `<main class="page" data-page="home">` + `
<!-- 1. HERO -->
<header class="hero s-base px">
<div class="lab hf" style="display:flex;justify-content:space-between;gap:24px;padding-top:28px;color:var(--mut)">
<span>Packaging studio</span><span>A unit of ${e(c.site.parent)} · ${e(c.site.years)}+ years</span>
</div>
<div class="hero-wm">
<svg viewBox="120 110 2336 660" role="img" aria-label="pigmint">
<g class="ltr" fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M185.5 311.5V711.5"></path><circle cx="293" cy="418" r="106.5"></circle></g>
<g class="fgr"><circle cx="614" cy="186" r="37" fill="currentColor"></circle><path d="M581.5 418V311.5a32.5 32.5 0 0 1 65 0V418z" fill="currentColor"></path><rect id="hExtA" x="581.5" y="410" width="65" height="147" fill="currentColor" opacity="0"></rect><path d="M597 326L550 440" stroke="currentColor" stroke-width="30" stroke-linecap="round"></path><g id="hArm"><path d="M622 318L712 228" stroke="currentColor" stroke-width="38" stroke-linecap="round"></path><circle id="hDot" cx="725" cy="205" r="33" fill="#D9663F"></circle></g><g id="hBoxA"><rect x="502" y="418" width="223" height="139" rx="12" fill="#C89B6C"></rect><path id="hFlapL" d="M510 430L455 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path><path id="hFlapR" d="M718 430L772 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path></g></g>
<g class="ltr" fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><circle cx="929" cy="418" r="106.5"></circle><path d="M1036.5 311.5V605A107 107 0 0 1 929.5 712H864.5"></path></g>
<g class="ltr" fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M1157.5 525V311.5M1157.5 390A79 79 0 0 1 1315.5 390V525M1315.5 390A79 79 0 0 1 1473.5 390V525"></path></g>
<g class="fgr"><circle cx="1692.5" cy="186" r="37" fill="currentColor"></circle><rect id="hExtB" x="1660" y="340" width="65" height="217" fill="currentColor" opacity="0"></rect><g id="hSlide"><rect x="1581" y="428" width="223" height="129" rx="12" fill="#C89B6C"></rect><path id="hSlideFl" d="M1589 440L1534 362M1797 440L1851 362" fill="none" stroke="#C89B6C" stroke-width="28" stroke-linecap="round" opacity="0"></path></g><g id="hPress"><path d="M1660 377V311.5a32.5 32.5 0 0 1 65 0V377z" fill="currentColor"></path><path d="M1692 306L1600 366M1692 306L1785 366" stroke="currentColor" stroke-width="32" stroke-linecap="round"></path><rect x="1553" y="377" width="279" height="51" rx="10" fill="#8B5A44"></rect></g></g>
<g class="ltr" fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M1911.5 525V311.5M1911.5 418A106.5 106.5 0 0 1 2124.5 418V525"></path></g>
<g class="ltr" fill="none" stroke="currentColor" stroke-width="65" stroke-linecap="round" stroke-linejoin="round"><path d="M2292.5 186V457A68 68 0 0 0 2360.5 525H2390M2227 311.5H2385"></path></g>
</svg>
</div>
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 48px;padding-bottom:36px">
<h1 class="disp hf" style="margin:0;font-weight:600;font-size:clamp(1.75rem,2.8vw,2.5rem);line-height:1.1">${e(c.home.tagline)}</h1>
<div class="hf" style="display:flex;align-items:flex-end;gap:48px;flex-wrap:wrap">
<p style="margin:0;max-width:360px;color:var(--mut)">${e(c.home.heroLine)}</p>
<a href="#reel" class="lab" style="display:inline-flex;align-items:center;gap:12px;min-height:44px;text-decoration:none">Scroll
<svg viewBox="0 0 12 28" width="12" height="28" aria-hidden="true"><path d="M6 1v25M1.5 21.5L6 26l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
</div>
</div>
</header>

<!-- 2. SHOWREEL -->
<section id="reel" class="reel s-base" aria-label="Showreel">
<div class="reel-text">
<div class="lab"><span style="color:var(--emt)">[02]</span> Showreel</div>
<h2 class="disp" style="margin:0;font-weight:600;font-size:clamp(2rem,4.4vw,4rem);line-height:1.04">${e(c.home.reelHeading)}</h2>
<button type="button" class="pill" data-cursor="Play" style="display:inline-flex;align-items:center;gap:12px;min-height:56px;padding:0 28px;border:0;border-radius:999px;background:var(--fg);color:var(--bg);font:500 16px Inter,system-ui,sans-serif;cursor:pointer"><span style="width:10px;height:10px;border-radius:999px;background:#D9663F"></span>Play reel</button>
</div>
<div class="reel-frame" data-cursor="Play">
${reel(c)}
</div>
</section>

<!-- 3. MANIFESTO -->
<section id="about" class="mani s-alt px" style="background:var(--bg);color:var(--fg);padding-top:180px;padding-bottom:180px">
<div style="max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:48px">
<div class="lab"><span style="color:var(--emt)">[ ! ]</span> Why packaging</div>
<p class="disp" id="maniP" style="margin:0;font-weight:600;font-size:clamp(2rem,4.6vw,4.125rem);line-height:1.1">${e(c.home.manifesto)}</p>
<div class="rv" style="display:flex;flex-wrap:wrap;align-items:baseline;gap:12px 28px;margin-top:24px">
<span class="lab"><span style="color:var(--emt)">[ Legacy ]</span> Since day one</span>
<p class="disp" style="margin:0;max-width:30ch;font-weight:600;font-size:clamp(1.375rem,2.2vw,2rem);line-height:1.15">${e(c.home.legacyLine)}</p>
</div>
<div id="stats" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:32px;margin-top:24px;padding-top:32px;border-top:1px solid var(--line)">
${stats(c)}
</div>
</div>
</section>

<!-- 4. HOW WE WORK -->
<section id="services" class="svc s-surf px">
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px 32px">
<div style="display:flex;flex-direction:column;gap:14px">
<div class="lab"><span style="color:var(--emt)">[04]</span> How we work</div>
<h2 class="disp rv" style="margin:0;font-weight:600;font-size:clamp(2rem,4.6vw,4.25rem);line-height:1.02">Two ways to work with us.</h2>
</div>
<div class="tog" id="tog" role="group" aria-label="Service"><i aria-hidden="true"></i>
<button type="button" id="bDesign" aria-pressed="true">Design only</button>
<button type="button" id="bMake" aria-pressed="false">Design + Manufacture</button>
</div>
</div>
<div class="svc-body">
<div class="stage" id="stage"><canvas id="gl" role="img" aria-label="3D illustration of the current step"></canvas>
<div class="stage-cap"><span id="cap"></span><span id="cnt"></span></div>
</div>
<ol class="steps" id="steps"></ol>
</div>
</section>

<!-- 5. SELECTED WORK -->
<section id="work" class="work s-base">
<div class="px" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 48px">
<div style="display:flex;flex-direction:column;gap:12px">
<div class="lab"><span style="color:var(--emt)">[05]</span> Recent projects</div>
<h2 class="disp rv" style="margin:0;font-weight:600;font-size:clamp(2rem,3.4vw,3.25rem);line-height:1.02">Selected work</h2>
<p style="margin:0;color:var(--mut);font-size:18px">Not just boxes. Problems that got solved.</p>
</div>
<a href="/work" style="display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:500;text-underline-offset:6px">See all work
<svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true"><path d="M1 6h17M13.5 1.5L18 6l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
</div>
<div class="rail-wrap"><div class="rail" id="rail">
${homeCards(c)}
</div></div>
</section>

<!-- 6. CAPABILITIES MARQUEE -->
<section class="s-band" aria-label="Capabilities: structural design, dielines, brand graphics, material selection, prototyping, offset and digital print, die-cutting, finishing, delivery" style="background:var(--bg);color:var(--fg);padding:88px 0;overflow:hidden;display:flex;flex-direction:column;gap:12px">
<div class="mq disp" data-dir="-1" aria-hidden="true" style="font-weight:600;font-size:clamp(3rem,8vw,7rem);line-height:1.1"><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Structural design</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Dielines</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Brand graphics</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Material selection</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Prototyping</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Offset and digital print</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Die-cutting</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Finishing</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Delivery</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Structural design</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Dielines</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Brand graphics</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Material selection</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Prototyping</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Offset and digital print</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Die-cutting</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Finishing</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Delivery</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span></div>
<div class="mq disp" data-dir="1" aria-hidden="true" style="font-weight:600;font-size:clamp(3rem,8vw,7rem);line-height:1.1"><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Prototyping</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Offset and digital print</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Die-cutting</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Finishing</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Delivery</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Structural design</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Dielines</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Brand graphics</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Material selection</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Prototyping</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Offset and digital print</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Die-cutting</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Finishing</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Delivery</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Structural design</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Dielines</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Brand graphics</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span><span style="display:inline-flex;align-items:center;gap:40px;padding-right:40px"><span class="ol">Material selection</span><span style="width:18px;height:18px;border-radius:999px;background:#D9663F"></span></span></div>
</section>

<!-- 7. PINNED QUESTION -->
<section id="contact" class="ask s-forest">
<div class="ask-bg"></div>
<div class="ask-lines disp">
<div class="ask-line"><span>Does your packaging protect the product?</span></div>
<div class="ask-line"><span>Does it sell the product?</span></div>
<div class="ask-line"><span>Does it cost what it should?</span></div>
<div class="ask-line"><span>If you paused on any of those,</span></div>
<div class="ask-line"><span>let's solve it by design.</span></div>
</div>
<div class="ask-cta">
<a class="disp" id="talk" href="/contact" style="display:inline-flex;align-items:center;gap:14px;min-height:72px;padding:0 44px;border-radius:999px;background:#E8DCC8;color:#2B3B32;font-weight:600;font-size:24px;text-decoration:none">Let's talk</a>
<a href="mailto:${e(c.site.email)}" style="display:inline-flex;align-items:center;min-height:44px;font-size:18px;text-underline-offset:6px">${e(c.site.email)}</a>
</div>
<svg class="ask-box" viewBox="0 0 400 520" aria-hidden="true">
<circle id="qDot" cx="200" cy="40" r="30" fill="#D9663F"></circle>
<g id="qFig" fill="#E8DCC8">
<circle cx="200" cy="150" r="34"></circle>
<path d="M170 380V250a30 30 0 0 1 60 0V380z"></path>
<g id="qLid"><path d="M200 246L122 304M200 246L278 304" fill="none" stroke="#E8DCC8" stroke-width="28" stroke-linecap="round"></path><rect x="76" y="336" width="248" height="46" rx="9" fill="#8B5A44"></rect></g>
</g>
<rect x="100" y="380" width="200" height="140" fill="#C89B6C"></rect>
<path id="qFlaps" d="M108 392L58 322M292 392L342 322" fill="none" stroke="#C89B6C" stroke-width="24" stroke-linecap="round"></path>
</svg>
</section>

` + `</main>`;
}
export function workHtml(c: Content) {
  return `<main class="page" data-page="work">` + `
<header class="whero s-base px">
<div class="lab wh-f" style="display:flex;justify-content:space-between;gap:24px;color:var(--mut)"><span><span style="color:var(--emt)">[ 01 ]</span> Our projects</span><span>${yearSpan(c)}</span></div>
<h1 class="disp wh-l" data-t="Work." style="font-size:clamp(5rem,22vw,22rem)">Work.</h1>
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:28px 48px">
<p class="disp wh-f" style="margin:0;max-width:20ch;font-weight:600;font-size:clamp(1.5rem,2.8vw,2.5rem);line-height:1.1">Not just boxes. Problems that got solved.</p>
<div class="filters wh-f" role="group" aria-label="Filter projects">
<button type="button" class="ftab" data-f="all" aria-pressed="true">All work <sup>${pad(c.projects.length)}</sup></button>
<button type="button" class="ftab" data-f="design" aria-pressed="false">Design only <sup>${pad(c.projects.filter(p=>p.service==='design').length)}</sup></button>
<button type="button" class="ftab" data-f="make" aria-pressed="false">Design + Manufacture <sup>${pad(c.projects.filter(p=>p.service==='make').length)}</sup></button>
</div>
</div>
</header>
<div id="grid" class="grid s-base px">
${workCards(c)}
</div>
<section class="next s-forest px">
<div class="lab"><span style="color:var(--emt)">[ Next ]</span> Your pack</div>
<h2 class="disp rise" style="margin:0;max-width:14ch;font-weight:600;font-size:clamp(2.5rem,7vw,6.5rem);line-height:1">Got a pack with a problem?</h2>
<a class="btn-xl pill" href="/contact">Let's talk</a>
</section>
` + `</main>`;
}
export function servicesHtml(c: Content) {
  return `<main class="page" data-page="services">` + `
<header class="whero s-base px">
<div class="lab wh-f" style="display:flex;justify-content:space-between;gap:24px;color:var(--mut)"><span><span style="color:var(--emt)">[ 02 ]</span> How we work</span><span>02 ways in</span></div>
<h1 class="disp wh-l" data-t="Services." style="font-size:clamp(3.75rem,17vw,17rem)">Services.</h1>
<p class="disp wh-f" style="margin:0;max-width:22ch;font-weight:600;font-size:clamp(1.5rem,2.8vw,2.5rem);line-height:1.1">Two ways to work with us. Both start with the problem.</p>
</header>
<section class="sec s-base px" style="padding-top:40px">
<div class="two" style="gap:28px">
<article class="svp svp-a rise">
<div class="lab"><span style="color:var(--emt)">[01]</span> Design only</div>
<h2 class="disp" style="margin:0;font-weight:600;font-size:clamp(2rem,3.6vw,3.25rem);line-height:1.04">You print it. We solve it.</h2>
<p style="margin:0;font-size:18px;color:var(--mut)">We meet you, audit the existing (or new) pack, find the problem, and deliver the packaging design with print-ready dieline files.</p>
<svg viewBox="0 0 320 150" aria-hidden="true" style="width:min(320px,100%);height:auto;color:var(--fg)"><path d="M110 5h50v45h50v50h-50v45h-50v-45H60V50h50z" fill="#C89B6C" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M110 50h50M110 100h50M110 50v50M160 50v50" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"></path><rect x="236" y="62" width="64" height="83" rx="6" fill="#C89B6C"></rect><path d="M240 68L222 42M296 68L314 42" stroke="#C89B6C" stroke-width="10" stroke-linecap="round"></path></svg>
<ol>
<li><span class="lab" style="color:var(--emt)">01</span><span><b>Meet</b>We sit down and understand the product and the customer.</span></li>
<li><span class="lab" style="color:var(--emt)">02</span><span><b>Diagnose</b>We audit the current pack and name the real problem.</span></li>
<li><span class="lab" style="color:var(--emt)">03</span><span><b>Design</b>Structure, graphics and material, solved together.</span></li>
<li><span class="lab" style="color:var(--emt)">04</span><span><b>Hand over</b>Print-ready dielines and specs for your own vendor.</span></li>
</ol>
<div><div class="lab" style="color:var(--mut);margin-bottom:12px">You get</div><div class="get"><span>Packaging design</span><span>Print-ready dielines</span><span>Specs for your vendor</span></div></div>
</article>
<article class="svp svp-b rise">
<div class="lab">[02] Design + Manufacture</div>
<h2 class="disp" style="margin:0;font-weight:600;font-size:clamp(2rem,3.6vw,3.25rem);line-height:1.04">End to end. Idea to your door.</h2>
<p style="margin:0;font-size:18px">Everything in Design only, plus prototyping, printing, production and delivery of the finished packaging.</p>
<svg viewBox="0 0 320 150" aria-hidden="true" style="width:min(320px,100%);height:auto"><rect x="40" y="82" width="100" height="63" rx="6" fill="#E8DCC8"></rect><rect x="80" y="82" width="20" height="63" fill="#8B5A44"></rect><rect x="146" y="82" width="100" height="63" rx="6" fill="#E8DCC8"></rect><rect x="186" y="82" width="20" height="63" fill="#8B5A44"></rect><rect x="93" y="15" width="100" height="63" rx="6" fill="#E8DCC8"></rect><rect x="133" y="15" width="20" height="63" fill="#8B5A44"></rect><circle cx="286" cy="40" r="14" fill="#D9663F"></circle></svg>
<ol>
<li><span class="lab">01</span><span><b>Meet</b>We sit down and understand the product and the customer.</span></li>
<li><span class="lab">02</span><span><b>Diagnose</b>We audit the current pack and name the real problem.</span></li>
<li><span class="lab">03</span><span><b>Design</b>Structure, graphics and material, solved together.</span></li>
<li><span class="lab">04</span><span><b>Hand over</b>Print-ready dielines and specs, kept in-house for production.</span></li>
<li><span class="lab">05</span><span><b>Prototype</b>Physical samples you can hold and test.</span></li>
<li><span class="lab">06</span><span><b>Produce</b>Printing, die-cutting and finishing, quality checked.</span></li>
<li><span class="lab">07</span><span><b>Deliver</b>Finished packs at your door, ready to fill.</span></li>
</ol>
<div><div class="lab" style="margin-bottom:12px">You get</div><div class="get"><span>Everything in Design only</span><span>Physical prototypes</span><span>Printed, finished packs</span><span>Delivery to your door</span></div></div>
</article>
</div>
</section>
<section class="next s-forest px">
<div class="lab"><span style="color:var(--emt)">[ ? ]</span> Not sure which</div>
<h2 class="disp rise" style="margin:0;max-width:16ch;font-weight:600;font-size:clamp(2.5rem,7vw,6.5rem);line-height:1">Tell us the problem. We'll tell you the way.</h2>
<a class="btn-xl pill" href="/contact">Let's talk</a>
</section>
` + `</main>`;
}
export function aboutHtml(c: Content) {
  return `<main class="page" data-page="about">` + `
<header class="whero s-base px">
<div class="lab wh-f" style="display:flex;justify-content:space-between;gap:24px;color:var(--mut)"><span><span style="color:var(--emt)">[ 03 ]</span> The studio</span><span>A unit of ${e(c.site.parent)}</span></div>
<h1 class="disp wh-l" data-t="About." style="font-size:clamp(5rem,21vw,21rem)">About.</h1>
<p class="disp wh-f" style="margin:0;max-width:20ch;font-weight:600;font-size:clamp(1.5rem,2.8vw,2.5rem);line-height:1.1">A new studio, with ${e(c.site.years)}+ years standing behind it.</p>
</header>
<section class="sec s-base px" style="padding-top:60px">
<div class="two">
<div class="rise" style="display:flex;flex-direction:column;gap:28px">
<div class="lab"><span style="color:var(--emt)">[01]</span> Who we are</div>
<p class="disp" style="margin:0;font-weight:600;font-size:clamp(1.75rem,3.2vw,2.75rem);line-height:1.12">${e(c.about.intro)}</p>
<svg viewBox="430 130 900 440" role="img" aria-label="The two figures from the pigmint logo: one packs, one closes" style="width:min(420px,100%);height:auto;color:var(--fg)"><g><circle cx="614" cy="186" r="37" fill="currentColor"></circle><path d="M581.5 418V311.5a32.5 32.5 0 0 1 65 0V418z" fill="currentColor"></path><path d="M597 326L550 440" stroke="currentColor" stroke-width="30" stroke-linecap="round"></path><g><path d="M622 318L712 228" stroke="currentColor" stroke-width="38" stroke-linecap="round"></path><circle cx="725" cy="205" r="33" fill="#D9663F"></circle></g><g><rect x="502" y="418" width="223" height="139" rx="12" fill="#C89B6C"></rect><path d="M510 430L455 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path><path d="M718 430L772 352" stroke="#C89B6C" stroke-width="28" stroke-linecap="round"></path></g></g><g transform="translate(-560 0)"><g><circle cx="1692.5" cy="186" r="37" fill="currentColor"></circle><g><rect x="1581" y="428" width="223" height="129" rx="12" fill="#C89B6C"></rect></g><g><path d="M1660 377V311.5a32.5 32.5 0 0 1 65 0V377z" fill="currentColor"></path><path d="M1692 306L1600 366M1692 306L1785 366" stroke="currentColor" stroke-width="32" stroke-linecap="round"></path><rect x="1553" y="377" width="279" height="51" rx="10" fill="#8B5A44"></rect></g></g></g></svg>
<p style="margin:0;color:var(--mut);max-width:44ch">Two people live in our logo. One puts the product in. One closes the lid. Everything we do sits between those two moments.</p>
</div>
<div class="rise" style="display:flex;flex-direction:column;gap:20px">
<div class="lab"><span style="color:var(--emt)">[02]</span> Where we come from</div>
<div class="disp big30" data-to="${e(c.site.years)}">${e(c.site.years)}+</div>
<p class="disp" style="margin:0;font-weight:600;font-size:clamp(1.5rem,2.4vw,2rem);line-height:1.15">years of experience, through our parent company.</p>
<p style="margin:0;color:var(--mut);max-width:44ch">pigmint is a unit of ${e(c.site.parent)}. The studio is new. The hands behind it are not.</p>
</div>
</div>
</section>
<section class="sec s-alt px">
<div style="display:flex;flex-direction:column;gap:56px">
<div style="display:flex;flex-direction:column;gap:20px"><div class="lab"><span style="color:var(--emt)">[03]</span> What we check on every pack</div>
<h2 class="disp rise" style="margin:0;max-width:16ch;font-weight:600;font-size:clamp(2rem,4.6vw,4.25rem);line-height:1.02">We start with the problem, not the artwork.</h2></div>
<div class="chk">
<div class="rise"><span class="lab" style="color:var(--emt)">01</span><h3 class="disp" style="margin:0;font-weight:600;font-size:28px;line-height:1.15">Does it protect the product?</h3><p style="margin:0;color:var(--mut)">It shouldn't crush in transit.</p></div>
<div class="rise"><span class="lab" style="color:var(--emt)">02</span><h3 class="disp" style="margin:0;font-weight:600;font-size:28px;line-height:1.15">Does it sell the product?</h3><p style="margin:0;color:var(--mut)">It shouldn't hide on the shelf.</p></div>
<div class="rise"><span class="lab" style="color:var(--emt)">03</span><h3 class="disp" style="margin:0;font-weight:600;font-size:28px;line-height:1.15">Does it cost what it should?</h3><p style="margin:0;color:var(--mut)">It shouldn't cost more than it has to.</p></div>
</div>
</div>
</section>
<section class="sec s-base px">
<div class="two" style="align-items:end">
${photo(c)}
<div class="rise" style="display:flex;flex-direction:column;gap:16px">
<div class="lab"><span style="color:var(--emt)">[04]</span> Who you'll talk to</div>
<h2 class="disp" style="margin:0;font-weight:600;font-size:clamp(2.25rem,5vw,4.5rem);line-height:1">${e(c.about.founderName)}</h2>
<p style="margin:0;font-size:18px;color:var(--mut)">${e(c.about.founderRole)}</p>
${founderLine(c)}
<a href="/contact" style="display:inline-flex;align-items:center;min-height:44px;font-weight:500;text-underline-offset:6px">Send a message</a>
</div>
</div>
</section>
` + `</main>`;
}
export function contactHtml(c: Content) {
  return `<main class="page" data-page="contact">` + `
<section class="dsp s-base">
<div class="px two" style="gap:40px 64px">
<div style="display:flex;flex-direction:column;gap:24px">
<div class="lab wh-f"><span style="color:var(--emt)">[ 04 ]</span> New business</div>
<h1 class="disp wh-l" data-t="Contact." style="font-size:clamp(3.5rem,9.5vw,9rem)">Contact.</h1>
<p class="disp wh-f" id="dMsg" aria-live="polite" style="margin:0;max-width:18ch;font-weight:600;font-size:clamp(1.5rem,2.6vw,2.25rem);line-height:1.12">Pack your message. It lands on our WhatsApp.</p>
<div class="wh-f" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px">
<a href="mailto:${e(c.site.email)}" style="display:inline-flex;align-items:center;min-height:44px;text-underline-offset:6px">${e(c.site.email)}</a>
<a id="dWa" href="https://wa.me/${e(c.site.whatsapp)}" hidden style="display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;background:var(--fg);color:var(--bg);font-weight:500;text-decoration:none">Open WhatsApp</a>
<button type="button" id="dAgain" hidden style="min-height:44px;padding:0 20px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--fg);font:500 15px Inter,system-ui,sans-serif;cursor:pointer">Pack another</button>
</div>
</div>
<form class="dform wh-f" id="dForm" data-wa="${e(c.site.whatsapp)}" novalidate>
<label>Your name<input type="text" id="dName" name="name" autocomplete="name" placeholder="Who's sending this?"></label>
<label>Your message<textarea id="dText" name="message" rows="4" required placeholder="Tell us about your pack and what's going wrong."></textarea></label>
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
<span id="dHint" style="font-size:13px;color:var(--mut)">Enter to send. Shift + Enter for a new line.</span>
<button type="submit" class="pill" style="display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border:0;border-radius:999px;background:var(--fg);color:var(--bg);font:500 16px Inter,system-ui,sans-serif;cursor:pointer"><span style="width:10px;height:10px;border-radius:999px;background:#D9663F"></span>Pack and send</button>
</div>
</form>
</div>
<svg class="dscene" viewBox="0 0 1200 300" aria-hidden="true">
<path d="M0 281H1200" stroke="currentColor" stroke-opacity=".2" stroke-width="2"></path>
<g id="dBox">
<circle id="dDot" cx="170" cy="30" r="17" fill="#D9663F" opacity="0"></circle>
<rect x="120" y="200" width="100" height="80" rx="7" fill="#C89B6C"></rect>
<path id="dFl" d="M126 208L98 170M214 208L242 170" fill="none" stroke="#C89B6C" stroke-width="12" stroke-linecap="round"></path>
<rect id="dLid" x="110" y="182" width="120" height="22" rx="5" fill="#8B5A44" opacity="0"></rect>
</g>
<g id="dTruck">
<rect x="760" y="120" width="290" height="140" rx="10" fill="#C89B6C"></rect>
<rect x="760" y="120" width="290" height="26" rx="10" fill="#B88A5B"></rect>
<circle cx="800" cy="196" r="10" fill="#D9663F"></circle>
<path d="M1050 168h62a14 14 0 0 1 13 9l21 52v31h-96z" fill="#8B5A44"></path>
<path d="M1066 182h42l14 36h-56z" fill="#E8DCC8"></path>
<g id="dW1"><circle cx="830" cy="262" r="27" fill="currentColor"></circle><circle cx="830" cy="262" r="9" fill="#C89B6C"></circle><path d="M830 240v10" stroke="#C89B6C" stroke-width="4" stroke-linecap="round"></path></g>
<g id="dW2"><circle cx="1085" cy="262" r="27" fill="currentColor"></circle><circle cx="1085" cy="262" r="9" fill="#C89B6C"></circle><path d="M1085 240v10" stroke="#C89B6C" stroke-width="4" stroke-linecap="round"></path></g>
</g>
</svg>
</section>
` + `</main>`;
}
function makeCategory(k: MakeCategory, i: number, itemsLabel: string) {
  const lazy = i ? ' loading="lazy"' : "";
  const img = k.image ? `<img src="${e(k.image)}" alt="${e(k.imageAlt || k.title)}"${lazy} decoding="async" onerror="this.remove()">` : "";
  const video = k.video ? `<video src="${e(k.video)}" muted loop autoplay playsinline preload="metadata" aria-label="${e(k.imageAlt || k.title)}" onerror="this.remove()"></video>` : "";
  const sound = k.sound ? `<button type="button" class="snd" aria-pressed="false">Sound off</button><audio src="${e(k.sound)}" loop preload="none"></audio>` : "";
  const items = k.items.map((p) => `<li><figure class="ph">${p.image ? `<img src="${e(p.image)}" alt="${e(p.name)}" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</figure><h3>${e(p.name)}</h3><p>${e(p.text)}</p></li>`).join("\n");
  return `<section id="${e(k.id)}" class="cat ${i % 2 ? "s-base" : "s-surf"} px">
<div class="wrap">
<div class="lab rv"><span style="color:var(--emt)">[${pad(i + 1)}]</span> ${e(k.label)}</div>
<div class="cat-top">
<h2 class="disp rv">${e(k.title)}</h2>
<div class="cat-copy rv">
<p class="disp sub">${e(k.sub)}</p>
<p class="txt">${e(k.text)}</p>
</div>
</div>
<figure class="ph ph-hero rv">${img}${video}${sound}</figure>
${items ? `<span class="lab items-lab">${e(itemsLabel)}</span>\n<ol class="items">\n${items}\n</ol>` : ""}
</div>
</section>`;
}

export function makeHtml(c: Content) {
  const m = c.make;
  const index = m.categories.map((k, i) => `<a href="#${e(k.id)}"><span class="lab n">${pad(i + 1)}</span><span class="disp t">${e(k.title)}</span><span class="s">${e(k.sub.replace(/\.$/, ""))}</span></a>`).join("\n");
  const materials = m.materials.map((t) => `<span>${e(t)}</span>`).join('<i aria-hidden="true"></i>');
  return `<main class="page" data-page="what-we-make">
<header class="mk-hero s-base px">
<div class="lab mk-top hf"><span>${e(m.heroLabel)}</span><span>${e(m.heroNote)}</span></div>
<div>
<h1 class="disp hf">${e(m.heroTitle)}</h1>
<p class="mk-lede hf">${e(m.heroIntro)}</p>
</div>
<nav class="idx hf" aria-label="Categories">
${index}
</nav>
</header>
${m.categories.map((k, i) => makeCategory(k, i, m.itemsLabel)).join("\n")}
${materials ? `<section class="mat s-band px" aria-label="${e(m.materialsLabel)}">
<div class="wrap">
<div class="lab">${e(m.materialsLabel)}</div>
<div class="mat-row disp">${materials}</div>
</div>
</section>` : ""}
<section class="cta s-forest px">
<h2 class="disp rv">${e(m.ctaTitle)}</h2>
<p class="rv">${e(m.ctaText)}</p>
<div class="rv" style="display:flex;flex-direction:column;align-items:center">
<a class="pill btn-xl" href="/contact">Let's talk</a>
<a class="cta-mail" href="mailto:${e(c.site.email)}">${e(c.site.email)}</a>
</div>
</section>
</main>`;
}

function footer(c: Content) {
  return `<footer class="s-base px" style="background:var(--bg);color:var(--fg);padding-top:120px;padding-bottom:32px;display:flex;flex-direction:column;gap:96px">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:48px">
<div style="display:flex;flex-direction:column;gap:16px">
<span class="lab" style="color:var(--mut)">New business</span>
<a class="disp" href="mailto:${e(c.site.email)}" style="font-weight:600;font-size:clamp(1.5rem,2.6vw,2.25rem);line-height:1.15;text-underline-offset:8px;overflow-wrap:anywhere">${e(c.site.email)}</a>
</div>
<nav aria-label="Footer" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;font-size:17px">
<a href="/work" style="padding:9px 0;text-decoration:none"><span class="roll"><span>Work</span><span aria-hidden="true">Work</span></span></a>
<a href="/contact" style="padding:9px 0;text-decoration:none"><span class="roll"><span>Contact</span><span aria-hidden="true">Contact</span></span></a>
<a href="/services" style="padding:9px 0;text-decoration:none"><span class="roll"><span>Services</span><span aria-hidden="true">Services</span></span></a>
<a href="${e(c.site.instagram||'#top')}" rel="noopener" style="padding:9px 0;text-decoration:none"><span class="roll"><span>Instagram</span><span aria-hidden="true">Instagram</span></span></a>
<a href="/about" style="padding:9px 0;text-decoration:none"><span class="roll"><span>About</span><span aria-hidden="true">About</span></span></a>
<a href="${e(c.site.linkedin||'#top')}" rel="noopener" style="padding:9px 0;text-decoration:none"><span class="roll"><span>LinkedIn</span><span aria-hidden="true">LinkedIn</span></span></a>
<a href="/" style="padding:9px 0;text-decoration:none"><span class="roll"><span>Home</span><span aria-hidden="true">Home</span></span></a>
<a href="/what-we-make" style="padding:9px 0;text-decoration:none"><span class="roll"><span>What we make</span><span aria-hidden="true">What we make</span></span></a>
</nav>
<div style="display:flex;flex-direction:column;gap:16px">
<span class="lab" style="color:var(--mut)">Studio</span>
<span style="font-size:17px">${e(c.site.location)}</span>
<span style="font-size:17px;color:var(--mut)">A unit of ${e(c.site.parent)}. ${e(c.site.years)}+ years of experience.</span>
<span class="disp" style="font-weight:600;font-size:22px;line-height:1.2">${e(c.home.tagline)}</span>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:28px">
<div class="foot-wm"><svg viewBox="0 0 2336 660" role="img" aria-label="pigmint" id="footWm"><use href="#wm"></use></svg></div>
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 24px;padding-top:20px;border-top:1px solid var(--line);font-size:14px;color:var(--mut)">
<span>© ${String(new Date().getFullYear())} pigmint. All rights reserved.</span>
<a href="https://pigmint.in" style="display:inline-flex;align-items:center;min-height:44px">pigmint.in</a>
</div>
</div>
</footer>`;
}
