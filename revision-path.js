/* Simply Sport Science: Revision Path
   Adds a personal progress panel to each topic page and progress badges on hub/theme pages.
   Everything is stored in this browser only (localStorage key sss_rp_v1). No login, no tracking. */
(function(){
"use strict";
var KEY="sss_rp_v1",KEY_AZ="sss_az_progress_v1",DAY=864e5;
var slug=(location.pathname.split("/").pop()||"index").replace(/\.html$/,"");
var SR_KEY="sss_sr_v1";
function srOf(s){try{return (JSON.parse(localStorage.getItem(SR_KEY)||"{}")||{})[s]||null;}catch(e){return null;}}
var store={};
try{store=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){store={};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

var css=
".rp{margin:18px 0 24px;border-radius:8px;background:#1C1442;border:1px solid #33275F;overflow:hidden}"+
".rp-top{display:flex;align-items:center;gap:16px;padding:14px 18px}"+
".rp-ring{position:relative;width:52px;height:52px;flex:none}.rp-ring svg{transform:rotate(-90deg);width:52px;height:52px}"+
".rp-ring .bg{stroke:#2A1F57}.rp-ring .fg{stroke:url(#rpg);transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)}"+
".rp-pct{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:#fff}"+
".rp-main{flex:1;min-width:0}.rp-kicker{font-size:12px;font-weight:700;color:#F5C866}"+
".rp-title{font-size:18px;font-weight:700;color:#fff;margin:2px 0 2px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}"+
".rp-level{font-size:12px;font-weight:600;padding:2px 8px;border-radius:6px;background:#33275F;color:#D4D0EA}"+
".rp-level.l2{background:rgba(34,211,238,.18);color:#22D3EE}.rp-level.l3{background:rgba(52,211,153,.2);color:#34D399}.rp-level.l4{background:#F5C866;color:#2a1a00}"+
".rp-sub{font-size:14px;color:#A39FC0;line-height:1.5}"+
".rp-next{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 18px;background:#241A55;border-top:1px solid #33275F}"+
".rp-next b{font-size:12px;font-weight:600;color:#F5C866;display:block}"+
".rp-next span{display:block;font-size:16px;font-weight:600;color:#fff}.rp-next div{flex:1;min-width:200px}"+
".rp-go{display:inline-flex;align-items:center;min-height:40px;padding:0 18px;border-radius:6px;border:0;cursor:pointer;background:#6B21D4;color:#fff!important;font-weight:600;font-size:14px;font-family:inherit;text-decoration:none!important}"+
".rp-go:hover{background:#7C3AED}"+
".rp-toggle{display:block;width:100%;text-align:left;padding:10px 18px;background:none;border:0;border-top:1px solid #33275F;color:#B8B3D8;font:inherit;font-size:14px;cursor:pointer}.rp-toggle:hover{color:#fff}"+
".rp-more[hidden]{display:none}"+
".rp-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;padding:18px 24px 6px}"+
".rp-step{display:flex;align-items:center;gap:11px;padding:11px 13px;border-radius:8px;background:#120C30;border:1px solid #2A1F57;cursor:pointer;color:#D4D0EA;font-size:14px;font-weight:600;text-align:left;font-family:inherit}"+
".rp-step:hover{border-color:#6B2FC4}.rp-step .dot{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid #4B3C8A;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:transparent}"+
".rp-step.done{border-color:rgba(52,211,153,.45)}.rp-step.done .dot{background:#34D399;border-color:#34D399;color:#062b1d}"+
".rp-step.part .dot{border-color:#F5C866}.rp-step small{display:block;font-size:12px;color:#A39FC0;font-weight:500}"+
".rp-foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 24px 16px;font-size:12px;color:#8C87AD}"+
".rp-foot button{background:none;border:0;color:#8C87AD;text-decoration:underline;cursor:pointer;font:inherit}"+
".rp-weak{margin:6px 24px 4px;padding:10px 14px;border-radius:8px;background:rgba(250,204,21,.09);border:1px solid rgba(250,204,21,.35);font-size:14px;color:#FDE68A}"+
".rp-weak a{color:#FDE047;font-weight:700;cursor:pointer;text-decoration:underline}"+
".rp-rate{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px dashed #33275F;font-size:14px;color:#A39FC0}"+
".rp-rate button{padding:7px 13px;border-radius:6px;border:1px solid #3a2d70;background:#150F38;color:#D4D0EA;font-weight:700;font-size:14px;font-family:inherit;cursor:pointer}"+
".rp-rate button:hover{border-color:#B38BFF}.rp-rate button.on3{background:#34D399;border-color:#34D399;color:#062b1d}.rp-rate button.on2{background:#F5C866;border-color:#F5C866;color:#2a1a00}.rp-rate button.on1{background:#F87171;border-color:#F87171;color:#2d0606}"+
"#practice .ex-card[data-rp='3']{border-left:4px solid #34D399!important}#practice .ex-card[data-rp='2']{border-left:4px solid #F5C866!important}#practice .ex-card[data-rp='1']{border-left:4px solid #F87171!important}details.question[data-rp='3']{border-left:4px solid #34D399!important}details.question[data-rp='2']{border-left:4px solid #F5C866!important}details.question[data-rp='1']{border-left:4px solid #F87171!important}"+
".jump-inner a.rp-ok b{background:#34D399!important;color:#062b1d!important}"+
".rp-badge{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:6px;font-size:12px;font-weight:700;background:rgba(34,211,238,.18);color:#22D3EE;vertical-align:middle}.rp-badge.hi{background:rgba(52,211,153,.22);color:#34D399}.rp-badge.max{background:#F5C866;color:#2a1a00}"+
"section.section{scroll-margin-top:130px}"+
"@media(max-width:600px){.rp-top,.rp-next,.rp-steps,.rp-foot{padding-left:16px;padding-right:16px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function levelOf(p){return p>=90?["Mastered",4]:p>=75?["Secure",3]:p>=40?["Building",2]:p>=10?["Getting started",1]:["Not started",0];}
function badges(){
  var root=document.querySelector(".page-inner");if(!root)return;
  root.querySelectorAll("a[href]").forEach(function(a){
    if(a.querySelector(".rp-badge")||a.closest(".rp")||a.closest(".topic-nav"))return;
    var h=a.getAttribute("href")||"";if(/^https?:|^#|^mailto:/.test(h))return;
    var s=h.split("#")[0].split("?")[0].replace(/\.html$/,"").split("/").pop();
    var sr=srOf(s),dn=0;if(sr&&sr.c)Object.keys(sr.c).forEach(function(k){if(sr.c[k].d<=Date.now())dn++;});
    if(dn&&!a.querySelector(".rp-due")){var t0=a.querySelector("h3,h2,strong,.topic-title,.tc-title")||a;var db=document.createElement("span");db.className="rp-badge rp-due";db.style.cssText="background:rgba(250,204,21,.2);color:#FDE047";db.textContent=dn+" due";t0.appendChild(db);}
    var d=store[s];if(!d||!d.pct||d.pct<5)return;
    var b=document.createElement("span");b.className="rp-badge"+(d.pct>=90?" max":d.pct>=75?" hi":"");
    b.textContent=d.pct>=90?"Mastered":d.pct+"%";
    var t=a.querySelector("h3,h2,strong,.topic-title,.tc-title")||a;t.appendChild(b);
  });
}

var main=document.querySelector(".page-inner");
var secs=[].slice.call(document.querySelectorAll(".page-inner > section.section[id]"));
var isTopic=!!main&&secs.length>=3&&/^(ib-[a-d]\d|cam-\d+-|btec-learn-u|btec-u\d\d-|cnat-r\d{3}-\d)/.test(slug);
function boot(){
  if(!isTopic){badges();return;}
  var rec=store[slug]||(store[slug]={r:{},q:{},t:0,pct:0});
  rec.r=rec.r||{};rec.q=rec.q||{};
  var h1=document.querySelector("h1");rec.n=h1?h1.textContent.trim():slug;
  var qs=[].slice.call(document.querySelectorAll("details.question"));
  if(!qs.length)qs=[].slice.call(document.querySelectorAll("#practice .ex-card"));
  var cardSet=null,az={};
  try{az=JSON.parse(localStorage.getItem(KEY_AZ)||"{}")||{};}catch(e){}

  /* steps */
  var steps=[],learn=[];
  secs.forEach(function(s){
    var id=s.id;if(id==="practice")return;
    var hh=s.querySelector(".section-head h2")||s.querySelector("h2");
    var name=hh?hh.textContent.trim():id;
    var words=(s.textContent||"").split(/\s+/).length;
    s._need=Math.max(6,Math.min(45,Math.round(words/12)));s._dw=0;s._bottom=false;
    if(s.classList.contains("learn-sec")){learn.push(s);}
    else steps.push({id:id,name:name,sec:s,type:"read"});
  });
  if(learn.length){steps.splice(Math.min(2,steps.length),0,{id:"learn",name:"Learn the unit content",type:"group",secs:learn});}
  var pIdx=steps.length;

  /* panel */
  var panel=document.createElement("div");panel.className="rp";panel.id="revision-path";
  main.insertBefore(panel,main.firstChild);

  var rpOpen=false;
  function isRead(s){return !!rec.r[s.id];}
  function calc(){
    var reads=0,readTot=0;
    secs.forEach(function(s){if(s.id==="practice")return;readTot++;if(isRead(s))reads++;});
    var rf=readTot?reads/readTot:0;
    var qn=qs.length,qsum=0,qdone=0,weak=[];
    qs.forEach(function(q,i){var v=rec.q[i];if(v){qdone++;qsum+=v===3?1:v===2?.6:.25;if(v<3)weak.push(i);}});
    var qf=qn?qsum/qn:0;
    var cn=0,cm=0,cr=0;
    if(cardSet){cn=cardSet.length;cardSet.forEach(function(t){var v=az[t]||0;if(v===2)cm++;else if(v===1)cr++;});}
    var cf=cn?(cm+cr*.25)/cn:0;
    var sr=srOf(slug),rn=sr&&sr._n||0,rsum=0,rdone=0,rdue=0,now=Date.now();
    if(rn&&sr.c)Object.keys(sr.c).forEach(function(k){var e=sr.c[k];rdone++;var m=e.m||0;if(e.d<now){rdue++;m*= (now-e.d>7*864e5)?.6:.85;}rsum+=m;});
    var rcf=rn?Math.min(1,rsum/rn):0;
    var w={r:.30,q:qn?.30:0,c:cn?.20:0,rc:rn?.20:0};var tw=w.r+w.q+w.c+w.rc;
    var pct=Math.round(100*(w.r*rf+w.q*qf+w.c*cf+w.rc*rcf)/tw);
    return{reads:reads,readTot:readTot,qn:qn,qdone:qdone,weak:weak,cn:cn,cm:cm,cr:cr,rn:rn,rdone:rdone,rdue:rdue,pct:pct};
  }
  function nextAction(c){
    if(c.rdue)return{t:"Recall review due: "+c.rdue+" section"+(c.rdue>1?"s":"")+" ready to lock in",go:function(){if(window.__sssRecall)window.__sssRecall();},b:"Start recall →"};
    for(var i=0;i<steps.length;i++){var s=steps[i];
      if(s.type==="read"&&!isRead(s.sec))return{t:"Read: "+s.name,go:function(sec){return function(){scrollTo_(sec);};}(s.sec),b:"Go →"};
      if(s.type==="group"){var u=s.secs.filter(function(x){return !isRead(x);})[0];if(u)return{t:"Keep learning: "+(u.querySelector("h2")?u.querySelector("h2").textContent.trim():"next section"),go:function(sec){return function(){scrollTo_(sec);};}(u),b:"Go →"};}
    }
    if(c.rn&&c.rdone<c.rn)return{t:"Cover & recall: "+(c.rn-c.rdone)+" section"+(c.rn-c.rdone>1?"s":"")+" still to try",go:function(){if(window.__sssRecall)window.__sssRecall();},b:"Start recall →"};
    for(var j=0;j<qs.length;j++){if(!rec.q[j])return{t:"Try practice question "+(j+1)+" of "+qs.length,go:function(k){return function(){openQ(k);};}(j),b:"Open it →"};}
    if(c.weak.length)return{t:"Retry the "+c.weak.length+" question"+(c.weak.length>1?"s":"")+" you found tricky",go:function(){openQ(c.weak[0]);},b:"Retry →"};
    if(c.cn&&c.cm<c.cn)return{t:"Flashcards: "+(c.cn-c.cm)+" of "+c.cn+" key terms still to master",href:"az-library.html?test=1&set="+slug,b:"Start flashcards →"};
    var nx=document.querySelector(".topic-nav a.next");
    return{t:"Topic mastered. Time for the next one.",href:nx?nx.getAttribute("href"):"index.html",b:nx?"Next topic →":"Home →"};
  }
  function scrollTo_(el){el.scrollIntoView({behavior:"smooth",block:"start"});}
  function openQ(i){var q=qs[i];if(!q)return;q.open=false;scrollTo_(q);try{q.querySelector("summary").focus({preventScroll:true});}catch(e){}}

  function render(){
    var c=calc();rec.pct=c.pct;rec.t=rec.t||0;save();
    var L=levelOf(c.pct),R=2*Math.PI*40,off=R*(1-c.pct/100);
    var nx=nextAction(c);
    var h='<div class="rp-top"><div class="rp-ring"><svg width="96" height="96" viewBox="0 0 96 96"><defs><linearGradient id="rpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C026D3"/><stop offset="1" stop-color="#22D3EE"/></linearGradient></defs><circle class="bg" cx="48" cy="48" r="40" fill="none" stroke-width="9"/><circle class="fg" cx="48" cy="48" r="40" fill="none" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+R.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg><div class="rp-pct">'+c.pct+'%</div></div>'+
    '<div class="rp-main"><div class="rp-kicker">Your revision path</div><div class="rp-title">'+esc(rec.n)+' <span class="rp-level l'+L[1]+'">'+L[0]+'</span></div><div class="rp-sub">'+sub(c)+'</div></div></div>';
    h+='<div class="rp-next"><div><b>Next step</b><span>'+esc(nx.t)+'</span></div>'+(nx.href?'<a class="rp-go" href="'+esc(nx.href)+'">'+esc(nx.b)+'</a>':'<button class="rp-go" type="button" id="rpGo">'+esc(nx.b)+'</button>')+'</div>';
    if(c.weak.length&&c.qdone===c.qn){h+='<div class="rp-weak">Weak spots: question'+(c.weak.length>1?"s ":" ")+c.weak.map(function(i){return '<a data-q="'+i+'">'+(i+1)+'</a>';}).join(", ")+'. Retry these before moving on.</div>';}
    h+='<button type="button" class="rp-toggle" id="rpTog" aria-expanded="'+(rpOpen?'true':'false')+'">'+(rpOpen?'Hide steps':'Show all steps')+'</button><div class="rp-more"'+(rpOpen?'':' hidden')+'><div class="rp-steps">';
    steps.forEach(function(s,i){
      var d,sm="";
      if(s.type==="read"){d=isRead(s.sec);}
      else{var n=s.secs.filter(isRead).length;d=n===s.secs.length;sm=n+" of "+s.secs.length+" sections";}
      h+='<button type="button" class="rp-step'+(d?" done":"")+'" data-s="'+i+'"><span class="dot">✓</span><span>'+esc(s.name)+(sm?'<small>'+sm+'</small>':'')+'</span></button>';
    });
    if(c.rn)h+='<button type="button" class="rp-step'+(c.rdone>=c.rn&&!c.rdue?" done":c.rdone?" part":"")+'" data-p="rc"><span class="dot">✓</span><span>Active recall<small>'+c.rdone+' of '+c.rn+' sections recalled'+(c.rdue?' · '+c.rdue+' due now':'')+'</small></span></button>';
    if(c.qn)h+='<button type="button" class="rp-step'+(c.qdone===c.qn?" done":c.qdone?" part":"")+'" data-p="q"><span class="dot">✓</span><span>Practice questions<small>'+c.qdone+' of '+c.qn+' answered'+(c.qdone?' · '+(c.qn-c.weak.length-(c.qn-c.qdone))+' secure':'')+'</small></span></button>';
    if(c.cn)h+='<a class="rp-step'+(c.cm===c.cn?" done":c.cm?" part":"")+'" href="az-library.html?test=1&set='+slug+'" style="text-decoration:none"><span class="dot">✓</span><span>Key-term flashcards<small>'+c.cm+' of '+c.cn+' mastered'+(c.cr?' · '+c.cr+' to review':'')+'</small></span></a>';
    h+='</div><div class="rp-foot"><span>Saved on this device only. Sections tick off as you read them; tap a circle to tick manually.</span><button type="button" id="rpReset">Reset this topic</button></div></div>';
    panel.innerHTML=h;
    var tg=panel.querySelector("#rpTog");if(tg)tg.onclick=function(){rpOpen=!rpOpen;render();var n=panel.querySelector("#rpTog");if(n)n.focus();};
    var go=panel.querySelector("#rpGo");if(go)go.onclick=nx.go;
    panel.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(ev){
      var s=steps[+b.dataset.s];
      if(ev.target.classList.contains("dot")){
        if(s.type==="read"){rec.r[s.id]?delete rec.r[s.id]:rec.r[s.id]=1;}
        else{var all=s.secs.every(isRead);s.secs.forEach(function(x){if(all)delete rec.r[x.id];else rec.r[x.id]=1;});}
        render();ticks();return;}
      scrollTo_(s.type==="read"?s.sec:(s.secs.filter(function(x){return !isRead(x);})[0]||s.secs[0]));};});
    var prc=panel.querySelector("[data-p=rc]");if(prc)prc.onclick=function(){if(window.__sssRecall)window.__sssRecall();};
    var pq=panel.querySelector("[data-p=q]");if(pq)pq.onclick=function(){var t=document.getElementById("practice");if(t)scrollTo_(t);};
    panel.querySelectorAll("a[data-q]").forEach(function(a){a.onclick=function(){openQ(+a.dataset.q);};});
    panel.querySelector("#rpReset").onclick=function(){if(confirm("Reset your progress on this topic?")){rec.r={};rec.q={};rec.t=0;rec.pct=0;save();qs.forEach(paintQ);render();ticks();}};
  }
  function sub(c){
    var bits=[];
    if(rec.t){var d=Math.floor((Date.now()-rec.t)/DAY);
      if(d>=7&&c.pct>=40)bits.push("Last studied "+d+" days ago. A quick recap will lock it in.");
      else if(d>=1)bits.push("Last studied "+(d===1?"yesterday":d+" days ago")+".");
      else bits.push("Studied today. Keep going!");}
    else bits.push("Work through the steps below and your progress will build here.");
    return bits.join(" ");
  }
  function ticks(){
    var m={};document.querySelectorAll(".jump-inner a[href^='#']").forEach(function(a){m[a.getAttribute("href").slice(1)]=a;});
    secs.forEach(function(s){var a=m[s.id];if(a)a.classList.toggle("rp-ok",isRead(s)||(s.id==="practice"&&qs.length&&qs.every(function(_,i){return rec.q[i];})));});
  }
  function touch(){rec.t=Date.now();}

  /* question rating */
  function paintQ(q,i){
    var v=rec.q[i];if(v)q.setAttribute("data-rp",v);else q.removeAttribute("data-rp");
    var r=q.querySelector(".rp-rate");if(!r)return;
    [].forEach.call(r.querySelectorAll("button"),function(b){b.className=(+b.dataset.v===v)?"on"+b.dataset.v:"";});
  }
  qs.forEach(function(q,i){
    var ans=q.querySelector(".answer")||q.querySelector(".ex-model");if(!ans)return;
    var r=document.createElement("div");r.className="rp-rate";
    r.innerHTML='<span>How did your answer compare?</span><button type="button" data-v="3">Got it</button><button type="button" data-v="2">Partly</button><button type="button" data-v="1">Missed it</button>';
    ans.appendChild(r);
    r.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var v=+b.dataset.v;
      if(rec.q[i]===v)delete rec.q[i];else rec.q[i]=v;touch();paintQ(q,i);render();ticks();});
    paintQ(q,i);
  });

  window.addEventListener("sss-recall",function(){touch();render();});
  /* results coming back from Exam Mode */
  window.addEventListener("sss-exam-done",function(e){
    var res=(e.detail&&e.detail.results)||[];
    res.forEach(function(x){if(qs[x.i])rec.q[x.i]=x.r;});
    touch();qs.forEach(paintQ);render();ticks();
  });

  /* reading detection: dwell time + scrolled to bottom */
  var vis=new Set();
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target);});},{threshold:[0,.1]});
    secs.forEach(function(s){if(s.id!=="practice")io.observe(s);});
  }
  function onScroll(){vis.forEach(function(s){var r=s.getBoundingClientRect();if(r.bottom<=window.innerHeight+120)s._bottom=true;});}
  window.addEventListener("scroll",onScroll,{passive:true});
  setInterval(function(){
    if(document.hidden)return;var changed=false;
    vis.forEach(function(s){
      if(isRead(s))return;s._dw+=1;onScroll();
      if(s._dw>=s._need&&s._bottom){rec.r[s.id]=1;changed=true;}
    });
    if(changed){touch();render();ticks();}
  },1000);

  /* flashcard set */
  function loadAz(){try{az=JSON.parse(localStorage.getItem(KEY_AZ)||"{}")||{};}catch(e){az={};}}
  fetch("topic-sets.json").then(function(r){return r.ok?r.json():null;}).then(function(d){
    if(d&&d[slug]&&d[slug].t&&d[slug].t.length>=6){cardSet=d[slug].t;}render();
  }).catch(function(){});
  window.addEventListener("pageshow",function(){loadAz();render();});
  document.addEventListener("visibilitychange",function(){if(!document.hidden){loadAz();render();}});
  render();ticks();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
