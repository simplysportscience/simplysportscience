/* Simply Sport Science: site-wide search.
   Press / or Ctrl/Cmd+K anywhere, or tap the magnifier in the menu bar.
   Searches topics, hubs, pages and all A-Z key terms in the browser (search-index.json, loaded on first use). */
(function(){
"use strict";
if(window.__sssSearch)return;window.__sssSearch=1;
var cs=document.currentScript;
var base=(cs&&cs.src?cs.src:location.href).replace(/[^\/]*$/,"");
var KEY="sss_search_recent_v1";
var index=null,loading=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

/* ---------- text normalising ---------- */
function norm(s){
  return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[’']/g,"").replace(/ize(s|d|r|rs)?\b/g,"ise$1").replace(/yze(s|d)?\b/g,"yse$1").replace(/center/g,"centre").replace(/behavior/g,"behaviour").replace(/program\b/g,"programme");
}
function words(s){return norm(s).split(/[^a-z0-9]+/).filter(Boolean);}
function uniq(a){var o={},r=[];a.forEach(function(x){if(!o[x]){o[x]=1;r.push(x);}});return r;}

function prep(raw){
  var vocab={};
  var list=raw.map(function(r){
    var e={u:r[0],t:r[1],k:r[2],c:r[3]||"",d:r[4]||"",h:r[5]?r[5].split(" | "):[],x:r[6]?r[6].split(" | "):[]};
    e.nt=norm(e.t);e.tw=words(e.t);e.hw=uniq(words(e.h.join(" ")));e.xw=uniq(words(e.x.join(" ")));e.dw=uniq(words(e.d));
    e.hn=e.h.map(norm);e.xn=e.x.map(norm);
    [e.tw,e.hw,e.xw].forEach(function(a){a.forEach(function(w){if(w.length>=4)vocab[w]=(vocab[w]||0)+1;});});
    return e;
  });
  return{list:list,vocab:Object.keys(vocab)};
}
function load(){
  if(index)return Promise.resolve(index);
  if(!loading)loading=fetch(base+"search-index.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){index=prep(d);return index;}).catch(function(){loading=null;throw 0;});
  return loading;
}

/* ---------- scoring ---------- */
function fieldScore(ws,t,exact,pre,rev){
  var best=0;
  for(var i=0;i<ws.length;i++){
    var w=ws[i];
    if(w===t){best=exact;break;}
    if(t.length>=2&&w.indexOf(t)===0){best=Math.max(best,pre);}
    else if(w.length>=4&&t.length>w.length&&t.indexOf(w)===0&&t.length-w.length<=2){best=Math.max(best,rev);}
  }
  return best;
}
function lev(a,b){
  if(Math.abs(a.length-b.length)>2)return 9;
  var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;
  for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));}p=c;}
  return p[b.length];
}
function correct(tok){
  if(tok.length<4)return null;var max=tok.length>=8?2:1,best=null,bd=9;
  index.vocab.forEach(function(w){var d=lev(tok,w);if(d<=max&&d<bd){bd=d;best=w;}});
  return best;
}
function scoreEntry(e,toks,q){
  var total=0;
  for(var i=0;i<toks.length;i++){
    var t=toks[i];
    var s=fieldScore(e.tw,t,10,7,6)+fieldScore(e.hw,t,4,3,2.5)+fieldScore(e.xw,t,3.5,2.5,2)+fieldScore(e.dw,t,1.5,1,.8);
    if(!s)return 0;
    total+=s;
  }
  if(e.nt===q)total+=40;else if(e.nt.indexOf(q)===0)total+=14;else if(e.nt.indexOf(q)>-1)total+=9;
  else if(e.hn.some(function(h){return h.indexOf(q)>-1;}))total+=5;
  total+= e.k==="topic"?4:e.k==="hub"?3:e.k==="page"?1:0;
  return total;
}
function run(query,filter){
  var q=norm(query).replace(/\s+/g," ").trim(),toks=words(query);
  if(!q||!toks.length)return{res:[],fixed:null};
  var fixed=null;
  function pass(tk,qq){
    var r=[];index.list.forEach(function(e){
      if(filter==="IB"&&e.c.indexOf("IB")<0)return;if(filter==="Cambridge"&&e.c.indexOf("Cambridge")<0)return;if(filter==="BTEC"&&e.c.indexOf("BTEC")<0)return;if(filter==="CNAT"&&e.c.indexOf("CNAT")<0)return;if(filter==="terms"&&e.k!=="term")return;
      var s=scoreEntry(e,tk,qq);if(s)r.push({e:e,s:s});});
    return r;
  }
  var res=pass(toks,q);
  if(!res.length){
    var fx=toks.map(function(t){var any=index.list.some(function(e){return fieldScore(e.tw,t,1,1,1)||fieldScore(e.hw,t,1,1,1)||fieldScore(e.xw,t,1,1,1);});return any?t:(correct(t)||t);});
    if(fx.join(" ")!==toks.join(" ")){res=pass(fx,fx.join(" "));if(res.length)fixed=fx.join(" ");}
  }
  res.sort(function(a,b){return b.s-a.s||a.e.t.length-b.e.t.length;});
  return{res:res,fixed:fixed,toks:fixed?fixed.split(" "):toks};
}
function hi(text,toks){
  var out=esc(text);
  toks.slice().sort(function(a,b){return b.length-a.length;}).forEach(function(t){
    if(t.length<2)return;
    try{out=out.replace(new RegExp("("+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![^<]*>)","ig"),"<mark>$1</mark>");}catch(e){}
  });
  return out;
}
function whereMatched(e,toks){
  var t=toks[0];if(!t)return"";
  for(var i=0;i<e.hn.length;i++){if(e.hn[i].indexOf(t)>-1&&e.hn[i]!==e.nt)return e.h[i];}
  for(var j=0;j<e.xn.length;j++){if(e.xn[j].indexOf(t)>-1)return e.x[j];}
  return"";
}

/* ---------- UI ---------- */
var css=
".ss-nav{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;margin-left:10px;border-radius:10px;border:1px solid rgba(148,163,184,.35);background:transparent;color:#fff;cursor:pointer;padding:0;flex-shrink:0}.ss-nav:hover{background:rgba(107,33,212,.25);border-color:#9B59E8}.ss-nav:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}"+
"@media(max-width:1100px){.ss-nav{margin-left:auto;width:44px;height:44px}.ss-nav+.nav-toggle{margin-left:8px}}"+
".ss-ov{position:fixed;inset:0;z-index:100001;background:rgba(7,4,20,.82);backdrop-filter:blur(6px);display:none;align-items:flex-start;justify-content:center;padding:6vh 14px 14px;font-family:'Segoe UI',system-ui,sans-serif}.ss-ov.open{display:flex}"+
".ss-box{width:100%;max-width:720px;max-height:86vh;display:flex;flex-direction:column;border-radius:18px;background:#140E34;border:1.5px solid #6B2FC4;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 4px rgba(155,89,232,.15);overflow:hidden;color:#fff}"+
".ss-head{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #33275F}.ss-head svg{flex:none;color:#B38BFF}"+
".ss-in{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff;font-size:18px;font-family:inherit}.ss-in::placeholder{color:#8C87AD}.ss-in::-webkit-search-cancel-button{display:none}"+
".ss-esc{flex:none;font-size:12px;font-weight:700;color:#A39FC0;border:1px solid #33275F;border-radius:8px;padding:5px 9px;background:#1C1442;cursor:pointer}"+
".ss-chips{display:flex;gap:8px;padding:10px 16px;border-bottom:1px solid #251a52;overflow-x:auto;scrollbar-width:none}.ss-chips::-webkit-scrollbar{display:none}"+
".ss-chips button{flex:none;padding:6px 13px;border-radius:99px;border:1px solid #33275F;background:#1C1442;color:#D4D0EA;font:700 13px inherit;font-family:inherit;cursor:pointer}.ss-chips button.on{background:#6B21D4;border-color:#9B59E8;color:#fff}"+
".ss-body{overflow-y:auto;padding:6px 8px 12px;-webkit-overflow-scrolling:touch}"+
".ss-grp{font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:#F5C866;padding:12px 10px 6px}"+
".ss-r{display:block;padding:11px 12px;border-radius:12px;text-decoration:none!important;color:#fff!important;border:1px solid transparent}.ss-r:hover,.ss-r.act{background:#1F1650;border-color:#4B3C8A}"+
".ss-r .tt{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:800;font-size:15.5px;line-height:1.35}"+
".ss-r .ds{margin-top:3px;font-size:13.5px;line-height:1.5;color:#A39FC0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}"+
".ss-r .wh{margin-top:3px;font-size:12.5px;color:#22D3EE}.ss-r mark{background:rgba(250,204,21,.25);color:#FDE68A;border-radius:3px;padding:0 1px}"+
".ss-k{font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;padding:2px 8px;border-radius:99px;background:#2A1F57;color:#C4B5FD}.ss-k.IB{background:rgba(155,89,232,.25);color:#D8B4FE}.ss-k.Cambridge{background:rgba(52,211,153,.18);color:#6EE7B7}.ss-k.BTEC{background:rgba(251,146,60,.2);color:#FDBA74}.ss-k.CNAT{background:rgba(250,204,21,.18);color:#FDE68A}"+
".ss-more{display:block;margin:4px 10px 8px;padding:9px 14px;border-radius:10px;border:1px dashed #4B3C8A;background:none;color:#B38BFF;font:700 13px inherit;font-family:inherit;cursor:pointer}"+
".ss-empty{padding:22px 14px;color:#A39FC0;font-size:15px;line-height:1.6}.ss-empty b{color:#fff}"+
".ss-sug{display:flex;gap:8px;flex-wrap:wrap;padding:4px 10px 10px}.ss-sug button,.ss-sug a{padding:7px 13px;border-radius:99px;border:1px solid #4B3C8A;background:#1C1442;color:#E9DEFF!important;font:600 13.5px inherit;font-family:inherit;cursor:pointer;text-decoration:none!important}.ss-sug button:hover,.ss-sug a:hover{border-color:#B38BFF}"+
".ss-fix{padding:8px 12px 0;font-size:13.5px;color:#FDE68A}"+
".ss-ask{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 16px;border-top:1px solid #33275F;background:#100A2B;font-size:13.5px;color:#A39FC0}.ss-ask button{padding:8px 16px;border-radius:99px;border:0;background:linear-gradient(135deg,#6B21D4,#C026D3);color:#fff;font:800 13px inherit;font-family:inherit;cursor:pointer}"+
".ss-foot{display:flex;gap:14px;padding:8px 16px;border-top:1px solid #251a52;font-size:11.5px;color:#8C87AD}.ss-foot kbd{font:700 11px inherit;font-family:inherit;border:1px solid #33275F;border-radius:5px;padding:1px 6px;background:#1C1442;color:#C4B5FD}"+
"@media(max-width:600px){.ss-ov{padding:0}.ss-box{max-width:none;max-height:100vh;height:100vh;border-radius:0;border:0}.ss-foot{display:none}.ss-in{font-size:16px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var MAG='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
var ov=document.createElement("div");ov.className="ss-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Search Simply Sport Science");
ov.innerHTML='<div class="ss-box"><div class="ss-head">'+MAG+'<input class="ss-in" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Search topics, terms and pages…" aria-label="Search"><button type="button" class="ss-esc" aria-label="Close search">Esc</button></div>'+
'<div class="ss-chips" role="tablist"><button type="button" data-f="all" class="on">All</button><button type="button" data-f="IB">IB</button><button type="button" data-f="Cambridge">AS Level</button><button type="button" data-f="BTEC">BTEC</button><button type="button" data-f="CNAT">CNAT</button><button type="button" data-f="GCSE">GCSE</button><button type="button" data-f="terms">Key terms</button></div>'+
'<div class="ss-body" aria-live="polite"></div><div class="ss-ask" hidden><span>Can’t find it?</span><button type="button">Ask the study assistant ✨</button></div>'+
'<div class="ss-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div></div>';
document.body.appendChild(ov);
var input=ov.querySelector(".ss-in"),body=ov.querySelector(".ss-body"),ask=ov.querySelector(".ss-ask"),chips=ov.querySelector(".ss-chips");
var filter="all",act=-1,lastFocus=null,showAll={},trackT=null,curQ="";
function recent(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")||[];}catch(e){return[];}}
function addRecent(q){q=q.trim();if(q.length<2)return;var r=recent().filter(function(x){return x.toLowerCase()!==q.toLowerCase();});r.unshift(q);try{localStorage.setItem(KEY,JSON.stringify(r.slice(0,6)));}catch(e){}}
function url(u){return base+u;}
var KIND={topic:"Topic",hub:"Course page",page:"Page",term:"Key term"};

function home(){
  var r=recent(),h="";
  if(r.length)h+='<div class="ss-grp">Recent searches</div><div class="ss-sug">'+r.map(function(x){return '<button type="button" data-q="'+esc(x)+'">🕘 '+esc(x)+'</button>';}).join("")+'</div>';
  h+='<div class="ss-grp">Popular searches</div><div class="ss-sug">'+["Energy systems","Homeostasis","Sliding filament theory","VO2 max","Periodisation","Command terms","Lactate threshold","Motor learning"].map(function(x){return '<button type="button" data-q="'+x+'">'+x+'</button>';}).join("")+'</div>';
  h+='<div class="ss-grp">Browse</div><div class="ss-sug"><a href="'+url("ib-hub.html")+'">IB Sport Science</a><a href="'+url("cambridge-hub.html")+'">AS Level PE</a><a href="'+url("btec-hub.html")+'">BTEC Sport</a><a href="'+url("cnat-hub.html")+'">CNAT Sport Science</a><a href="'+url("az-library.html")+'">A–Z library</a><a href="'+url("revision.html")+'">Revision</a></div>';
  body.innerHTML=h;ask.hidden=true;act=-1;
}
function card(x,toks){
  var e=x.e,wh=e.k==="topic"||e.k==="hub"||e.k==="page"?whereMatched(e,toks):"";
  var courses=e.c?e.c.split(",").filter(function(c){return c&&c!=="General";}):[];
  return '<a class="ss-r" href="'+esc(url(e.u))+'" data-t="'+esc(e.t)+'"><div class="tt"><span>'+hi(e.t,toks)+'</span><span class="ss-k">'+KIND[e.k]+'</span>'+courses.map(function(c){return '<span class="ss-k '+c+'">'+c+'</span>';}).join("")+'</div>'+(e.d?'<div class="ds">'+hi(e.d,toks)+'</div>':'')+(wh?'<div class="wh">↳ In this page: '+hi(wh,toks)+'</div>':'')+'</a>';
}
function render(){
  var q=input.value.trim();curQ=q;
  if(!q){home();return;}
  if(!index){body.innerHTML='<div class="ss-empty">Loading search…</div>';return;}
  var o=run(q,filter),res=o.res,toks=o.toks||words(q);
  var pages=res.filter(function(x){return x.e.k!=="term";}),terms=res.filter(function(x){return x.e.k==="term";});
  var h="";
  if(o.fixed)h+='<div class="ss-fix">Showing results for <b>'+esc(o.fixed)+'</b></div>';
  if(!res.length){
    h='<div class="ss-empty">No results for <b>'+esc(q)+'</b>. Try a shorter or different word, or browse:</div><div class="ss-sug">'+["Energy systems","Homeostasis","Muscle contraction","Training principles","Sports psychology"].map(function(x){return '<button type="button" data-q="'+x+'">'+x+'</button>';}).join("")+'</div>';
    body.innerHTML=h;ask.hidden=false;act=-1;return;
  }
  function section(name,arr,key,lim){
    if(!arr.length)return"";
    var n=showAll[key]?arr.length:lim,s='<div class="ss-grp">'+name+' ('+arr.length+')</div>'+arr.slice(0,n).map(function(x){return card(x,toks);}).join("");
    if(arr.length>n)s+='<button type="button" class="ss-more" data-more="'+key+'">Show '+(arr.length-n)+' more</button>';
    return s;
  }
  var sp=section("Topics and pages",pages,"p",6),st2=section("Key terms",terms,"t",filter==="terms"?12:6);
  var ts=terms.length?terms[0].s:0,ps=pages.length?pages[0].s:0;
  h+=(ts>ps+8)?st2+sp:sp+st2;
  body.innerHTML=h;ask.hidden=false;
  var links=body.querySelectorAll(".ss-r");act=links.length?0:-1;setAct();
  clearTimeout(trackT);if(q.length>=3)trackT=setTimeout(function(){try{if(window.umami&&umami.track)umami.track("search",{q:q.toLowerCase().slice(0,60),results:res.length});}catch(e){}},1500);
}
function setAct(){var l=body.querySelectorAll(".ss-r");[].forEach.call(l,function(a,i){a.classList.toggle("act",i===act);});if(l[act])l[act].scrollIntoView({block:"nearest"});}
function openS(q){
  lastFocus=document.activeElement;ov.classList.add("open");document.body.style.overflow="hidden";
  if(typeof q==="string")input.value=q;
  render();setTimeout(function(){input.focus();input.select();},30);
  load().then(render).catch(function(){body.innerHTML='<div class="ss-empty">Search could not load. Check your connection and try again.</div>';});
}
function closeS(){ov.classList.remove("open");document.body.style.overflow="";if(lastFocus&&lastFocus.focus)try{lastFocus.focus();}catch(e){}}
input.addEventListener("input",function(){showAll={};render();});
input.addEventListener("keydown",function(e){
  var l=body.querySelectorAll(".ss-r");
  if(e.key==="ArrowDown"){e.preventDefault();if(l.length){act=Math.min(l.length-1,act+1);setAct();}}
  else if(e.key==="ArrowUp"){e.preventDefault();if(l.length){act=Math.max(0,act-1);setAct();}}
  else if(e.key==="Enter"){if(l[act]){addRecent(input.value);location.href=l[act].href;}}
});
ov.addEventListener("click",function(e){
  if(e.target===ov||e.target.closest(".ss-esc")){closeS();return;}
  var f=e.target.closest(".ss-chips button");if(f){filter=f.dataset.f;showAll={};[].forEach.call(chips.querySelectorAll("button"),function(b){b.classList.toggle("on",b===f);});render();input.focus();return;}
  var s=e.target.closest("[data-q]");if(s){input.value=s.dataset.q;showAll={};render();input.focus();return;}
  var m=e.target.closest("[data-more]");if(m){showAll[m.dataset.more]=1;render();return;}
  var r=e.target.closest(".ss-r");if(r){addRecent(input.value);return;}
  if(e.target.closest(".ss-ask button")){var q=input.value.trim();closeS();var b=document.getElementById("sss-chat-btn");if(b){b.click();setTimeout(function(){var i=document.getElementById("sss-in");if(i){i.value=q;i.focus();}},150);}}
});
document.addEventListener("keydown",function(e){
  var tag=(e.target&&e.target.tagName)||"",typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tag)||(e.target&&e.target.isContentEditable);
  if(e.key==="Escape"&&ov.classList.contains("open")){e.preventDefault();closeS();return;}
  if((e.key==="k"||e.key==="K")&&(e.metaKey||e.ctrlKey)){e.preventDefault();ov.classList.contains("open")?closeS():openS();return;}
  if(e.key==="/"&&!typing&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!ov.classList.contains("open")){e.preventDefault();openS();}
});
/* prefetch the index when the browser is idle so the first search is instant */
(window.requestIdleCallback||function(f){setTimeout(f,2500);})(function(){load().catch(function(){});});

/* menu-bar button */
function mount(){
  var nav=document.querySelector("nav .nav-inner");if(!nav||nav.querySelector(".ss-nav"))return;
  var b=document.createElement("button");b.type="button";b.className="ss-nav";b.setAttribute("aria-label","Search the site");b.title="Search (press /)";b.innerHTML=MAG;
  b.onclick=function(){openS();};
  var t=nav.querySelector(".nav-toggle");if(t)nav.insertBefore(b,t);else nav.appendChild(b);
}
mount();
try{var qs=new URLSearchParams(location.search).get("search");if(qs)openS(qs);}catch(e){}
window.SSSSearch={open:openS};
})();
