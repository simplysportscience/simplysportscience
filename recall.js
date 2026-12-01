/* Simply Sport Science: Active Recall layer
   - "Cover & recall" on every section of the notes: hide the notes, write what you remember, get checked.
   - "Pause & retrieve" prompts between sections (including questions about earlier sections).
   - Spaced repetition: sections come back after 1, 3, 7, 21 and 45 days depending on how well you recalled them.
   Everything is stored in this browser only (localStorage key sss_sr_v1). Writing is sent to the Worker only to be checked. */
(function(){
"use strict";
var WORKER_URL="https://sss-chat.simply-sport-sci.workers.dev";
var KEY="sss_sr_v1",DAY=864e5,STEPS=[1,3,7,21,45];
var slug=(location.pathname.split("/").pop()||"index").replace(/\.html$/,"");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function loadSR(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){return{};}}
function saveSR(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
function days(ms){return Math.max(0,Math.ceil(ms/DAY));}
function dueList(d){
  var out=[],now=Date.now();
  Object.keys(d).forEach(function(s){var p=d[s],c=p&&p.c;if(!c)return;var n=0;Object.keys(c).forEach(function(k){if(c[k].d<=now)n++;});if(n)out.push({slug:s,title:p.n||s,n:n});});
  return out;
}

var css=
".rc-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:-4px 0 14px}"+
".rc-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;border-radius:99px;border:1px solid #B38BFF;background:rgba(107,47,196,.22);color:#E9DEFF;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}.rc-btn:hover{background:rgba(107,47,196,.45)}"+
".rc-chip{font-size:12px;font-weight:800;padding:4px 11px;border-radius:99px;background:#241A55;color:#A39FC0}.rc-chip.due{background:rgba(250,204,21,.18);color:#FDE047}.rc-chip.ok{background:rgba(52,211,153,.18);color:#34D399}.rc-chip.star{background:linear-gradient(135deg,#F5C866,#E8A020);color:#2a1a00}"+
".rc-cta{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:14px 0 22px;padding:18px 20px;border-radius:16px;background:linear-gradient(135deg,#312e81,#6B21D4);border:2px solid #B38BFF}.rc-cta .t{flex:1;min-width:220px}.rc-cta strong{display:block;font-size:18px;font-weight:900;color:#fff}.rc-cta span{font-size:13.5px;color:#E4DCFF;line-height:1.5}"+
".rc-go{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 24px;border-radius:99px;border:0;cursor:pointer;background:#FDE047;color:#2a1a00;font-weight:900;font-size:15px;font-family:inherit}.rc-go:hover{background:#FACC15}.rc-go.sec{background:#2A1F57;color:#fff;border:1px solid #4B3C8A}.rc-go.sec:hover{background:#33275F}.rc-go[disabled]{opacity:.5;cursor:not-allowed}"+
".rc-pause{margin:22px 0;padding:16px 18px;border-radius:14px;border:1.5px dashed #F5C866;background:rgba(245,200,102,.07)}.rc-pause .k{font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:#F5C866}.rc-pause .q{font-size:16.5px;font-weight:700;color:#fff;margin:4px 0 10px;line-height:1.45}.rc-pause .a{margin-top:12px;padding:12px 14px;border-radius:10px;background:#120C30;border:1px solid #33275F;font-size:14.5px;line-height:1.6;color:#D4D0EA}.rc-pause .a ul{margin:6px 0 0;padding-left:20px}"+
".rc-pause .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.rc-pause button{padding:8px 15px;border-radius:99px;border:1px solid #4B3C8A;background:#150F38;color:#fff;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}.rc-pause button.p{background:#FDE047;border-color:#FDE047;color:#2a1a00}.rc-pause button:hover{border-color:#B38BFF}"+
".rc-due{margin:0 0 22px;padding:16px 18px;border-radius:14px;background:rgba(250,204,21,.1);border:1.5px solid #FDE047}.rc-due b.h{display:block;font-size:15px;color:#FDE047;margin-bottom:8px}.rc-due a{display:inline-flex;gap:8px;align-items:center;margin:0 8px 8px 0;padding:7px 13px;border-radius:99px;background:#1C1442;border:1px solid #4B3C8A;color:#fff!important;font-size:13px;font-weight:700;text-decoration:none!important}.rc-due a:hover{border-color:#FDE047}.rc-due a i{font-style:normal;background:#FDE047;color:#2a1a00;border-radius:99px;padding:1px 8px;font-weight:900}"+
".rc-ov{position:fixed;inset:0;z-index:100000;background:#0B0720;overflow-y:auto;font-family:'Segoe UI',system-ui,sans-serif;color:#fff;-webkit-overflow-scrolling:touch}"+
".rc-wrap{max-width:800px;margin:0 auto;padding:22px 20px 70px}"+
".rc-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:14px;padding:12px 0;background:#0B0720;border-bottom:1px solid #33275F;margin-bottom:22px}.rc-top .nm{flex:1;font-size:13px;font-weight:700;color:#A39FC0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".rc-x{background:none;border:1px solid #33275F;color:#A39FC0;border-radius:99px;padding:7px 14px;cursor:pointer;font-family:inherit;font-weight:700}.rc-x:hover{color:#fff;border-color:#B38BFF}"+
".rc-dots{display:flex;gap:6px;margin-bottom:18px;flex-wrap:wrap}.rc-dots span{width:30px;height:6px;border-radius:3px;background:#2A1F57}.rc-dots span.d{background:#22D3EE}.rc-dots span.c{background:#FDE047}"+
".rc-k{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#F5C866}.rc-h{font-size:27px;font-weight:900;margin:4px 0 8px;line-height:1.25}.rc-p{color:#A39FC0;font-size:15px;line-height:1.6;margin:0 0 16px}"+
".rc-cov{padding:18px;border-radius:14px;border:2px dashed #4B3C8A;background:repeating-linear-gradient(45deg,#150F38,#150F38 10px,#1a1344 10px,#1a1344 20px);text-align:center;color:#8C87AD;font-weight:700;margin-bottom:16px}"+
".rc-ta{width:100%;min-height:210px;box-sizing:border-box;padding:16px;border-radius:14px;background:#140E34;border:2px solid #33275F;color:#fff;font-size:16px;line-height:1.6;font-family:inherit;resize:vertical}.rc-ta:focus{outline:0;border-color:#22D3EE}"+
".rc-conf{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 14px;font-size:13.5px;color:#A39FC0}.rc-conf button{padding:7px 14px;border-radius:99px;border:1px solid #4B3C8A;background:#150F38;color:#D4D0EA;font-weight:700;cursor:pointer;font-family:inherit}.rc-conf button.on{background:#22D3EE;color:#0F172A;border-color:#22D3EE}"+
".rc-hint{margin:10px 0 0;padding:10px 14px;border-radius:10px;background:rgba(34,211,238,.08);border:1px solid rgba(34,211,238,.3);color:#A5F3FC;font-size:14px;letter-spacing:.5px}"+
".rc-nav{display:flex;gap:10px;justify-content:space-between;margin-top:18px;flex-wrap:wrap}"+
".rc-load{display:flex;align-items:center;gap:12px;padding:34px 0;color:#A39FC0}.rc-spin{width:26px;height:26px;border-radius:50%;border:3px solid #33275F;border-top-color:#22D3EE;animation:rcs .8s linear infinite}@keyframes rcs{to{transform:rotate(360deg)}}"+
".rc-score{display:flex;gap:22px;align-items:center;flex-wrap:wrap;padding:22px;border-radius:18px;background:linear-gradient(160deg,#1C1442,#140E34);border:1px solid #33275F;margin-bottom:18px}.rc-ring{position:relative;width:110px;height:110px;flex:none}.rc-ring svg{transform:rotate(-90deg)}.rc-ring .fg{transition:stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)}.rc-ring div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:27px}"+
".rc-fb{flex:1;min-width:200px;font-size:15px;line-height:1.6;color:#D4D0EA}.rc-calib{margin-top:8px;padding:9px 12px;border-radius:10px;background:rgba(250,204,21,.09);border:1px solid rgba(250,204,21,.3);color:#FDE68A;font-size:13.5px}"+
".rc-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}@media(max-width:620px){.rc-cols{grid-template-columns:1fr}}"+
".rc-box{padding:14px 16px;border-radius:14px;background:#1C1442;border:1px solid #33275F}.rc-box h6{margin:0 0 8px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#F5C866}.rc-box ul{margin:0;padding-left:20px;font-size:14.5px;line-height:1.6;color:#D4D0EA}.rc-box li.h::marker{content:'✓  ';color:#34D399}.rc-box li.x::marker{content:'✗  ';color:#F87171}.rc-box li.w::marker{content:'⚠  ';color:#FB923C}"+
".rc-terms{display:flex;gap:6px;flex-wrap:wrap}.rc-terms span{padding:3px 10px;border-radius:99px;font-size:12.5px;font-weight:700;background:#241A55;color:#A39FC0}.rc-terms span.y{background:rgba(52,211,153,.2);color:#6EE7B7}.rc-terms span.n{background:rgba(248,113,113,.16);color:#FCA5A5}"+
".rc-tip{padding:12px 14px;border-radius:12px;background:rgba(34,211,238,.08);border:1px solid rgba(34,211,238,.3);color:#A5F3FC;font-size:14.5px;line-height:1.55;margin-bottom:14px}"+
".rc-src{margin-bottom:16px;border-radius:14px;background:#140E34;border:1px solid #33275F}.rc-src>summary{cursor:pointer;padding:13px 16px;font-weight:800;font-size:14px;color:#D4D0EA}.rc-src .in{padding:2px 18px 16px;font-size:14.5px;line-height:1.65;color:#D4D0EA}.rc-src .in ul{padding-left:20px}.rc-src .in strong.hit{color:#6EE7B7;background:rgba(52,211,153,.14);padding:0 3px;border-radius:4px}.rc-src .in strong.miss{color:#FCA5A5;background:rgba(248,113,113,.16);padding:0 3px;border-radius:4px}"+
".rc-chk{display:grid;gap:8px;margin:0 0 14px}.rc-chk label{display:flex;gap:10px;align-items:flex-start;padding:11px 13px;border-radius:10px;background:#1C1442;border:1px solid #33275F;cursor:pointer;font-size:14.5px;line-height:1.5;color:#D4D0EA}.rc-chk input{margin-top:3px;accent-color:#22D3EE;width:18px;height:18px;flex:none}"+
".rc-rate{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 4px}@media(max-width:560px){.rc-rate{grid-template-columns:repeat(2,1fr)}}.rc-rate button{padding:12px 8px;border-radius:12px;border:2px solid #33275F;background:#1C1442;color:#fff;font-weight:900;font-size:14px;cursor:pointer;font-family:inherit}.rc-rate button small{display:block;font-weight:600;font-size:12px;color:#A39FC0;margin-top:2px}.rc-rate button.on{border-color:#22D3EE;background:#16204a}.rc-rate button:hover{border-color:#B38BFF}"+
".rc-sum{display:grid;gap:8px;margin:12px 0 18px}.rc-sum div{display:flex;justify-content:space-between;gap:12px;padding:11px 14px;border-radius:10px;background:#1C1442;border:1px solid #33275F;font-size:14.5px}.rc-sum b{color:#FDE047;white-space:nowrap}"+
"@media(max-width:560px){.rc-h{font-size:22px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- text helpers ---------- */
function plain(nodes){
  var w=document.createElement("div");nodes.forEach(function(n){w.appendChild(n.cloneNode(true));});
  [].forEach.call(w.querySelectorAll("svg,script,style,.placeholder,.rc-bar,.rc-pause,.rc-cta,.diagram"),function(n){n.remove();});
  var out=[],BLOCK=/^(P|LI|H[1-6]|TR|DIV|UL|OL|TABLE|SECTION)$/;
  (function walk(n){
    if(n.nodeType===3){var t=n.nodeValue.replace(/\s+/g," ");if(t.trim())out.push(t);}
    else if(n.nodeType===1){var li=n.tagName==="LI";if(BLOCK.test(n.tagName))out.push("\n"+(li?"- ":""));[].forEach.call(n.childNodes,walk);if(n.tagName==="TD"||n.tagName==="TH")out.push(" | ");}
  })(w);
  return out.join("").replace(/\n\s+/g,"\n").replace(/\n{2,}/g,"\n").trim();
}
function termsOf(nodes){
  var seen={},out=[];
  nodes.forEach(function(n){[].forEach.call(n.querySelectorAll("strong,.key-term b"),function(s){
    if(s.closest(".rc-bar,.rc-pause,.rc-cta"))return;
    var t=s.textContent.replace(/[:.,;]+$/,"").trim();if(t.length<3||t.length>48)return;
    var k=t.toLowerCase();if(!seen[k]){seen[k]=1;out.push(t);}
  });});
  return out.slice(0,16);
}
function used(text,term){
  var t=text.toLowerCase(),k=term.toLowerCase();
  if(t.indexOf(k)>-1)return true;
  var ws=k.split(/[^a-z0-9]+/).filter(function(w){return w.length>=4;});
  if(!ws.length)return false;
  var hit=ws.filter(function(w){return t.indexOf(w.replace(/(s|es|ing|ed)$/,""))>-1;}).length;
  return hit/ws.length>=.6;
}
function sentences(t){return t.replace(/\n/g," ").split(/(?<=[.!?])\s+/).map(function(s){return s.trim();}).filter(function(s){return s.length>20;});}

/* ---------- chunks ---------- */
var chunks=[];
function build(){
  var secs=[].slice.call(document.querySelectorAll(".page-inner > section#deep-dive, .page-inner > section.learn-sec"));
  secs.forEach(function(sec){
    var h2=sec.querySelector(".section-head h2"),h2t=h2?h2.textContent.trim():"Notes";
    var kids=[].slice.call(sec.children).filter(function(k){return !k.classList.contains("rc-bar")&&!k.classList.contains("rc-pause")&&!k.classList.contains("rc-cta");});
    var h3s=kids.filter(function(k){return k.tagName==="H3";});
    if(!h3s.length){
      var nodes=kids.filter(function(k){return !k.classList.contains("section-head");});
      chunks.push({sec:sec,title:h2t,head:sec.querySelector(".section-head"),nodes:nodes});
    }else{
      h3s.forEach(function(h){
        var nodes=[],n=h.nextElementSibling;
        while(n&&n.tagName!=="H3"){if(!n.classList.contains("rc-bar")&&!n.classList.contains("rc-pause"))nodes.push(n);n=n.nextElementSibling;}
        chunks.push({sec:sec,title:h.textContent.trim(),head:h,nodes:nodes});
      });
    }
  });
  var used_={};
  chunks=chunks.filter(function(c){c.text=plain(c.nodes);return c.text.split(/\s+/).length>=25;});
  chunks.forEach(function(c,i){
    var k=c.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||("c"+i);
    if(used_[k])k+="-"+i;used_[k]=1;c.key=k;c.terms=termsOf(c.nodes);c.i=i;
  });
}

/* ---------- spaced repetition ---------- */
function entry(c){var d=loadSR();return d[slug]&&d[slug].c&&d[slug].c[c.key]||null;}
function nextStep(e,r){
  var s=e?e.s:-1;
  if(r===0)return 0;
  if(r===1)return Math.max(0,s<0?0:s);
  if(r===2)return Math.min(4,(s<0?0:s)+1);
  return Math.min(4,(s<0?0:s)+2);
}
function rate(c,r,score){
  var d=loadSR(),p=d[slug]||(d[slug]={c:{}});p.c=p.c||{};
  var e=p.c[c.key],s=nextStep(e,r);
  p.n=(document.querySelector("h1")||{}).textContent?document.querySelector("h1").textContent.trim():slug;
  p.c[c.key]={t:c.title,s:s,d:Date.now()+STEPS[s]*DAY,l:Date.now(),m:[.1,.45,.8,1][r],sc:score};
  saveSR(d);fire();return STEPS[s];
}
function fire(){try{window.dispatchEvent(new CustomEvent("sss-recall"));}catch(e){}chips();}
function status(c){
  var e=entry(c);
  if(!e)return["New","" ];
  if(e.d<=Date.now())return["🔔 Due now","due"];
  var dd=days(e.d-Date.now());
  return[e.s>=3?"★ Secure · back in "+dd+"d":"✓ Back in "+dd+" day"+(dd>1?"s":""),e.s>=3?"star":"ok"];
}
function chips(){
  chunks.forEach(function(c){if(!c.chip)return;var s=status(c);c.chip.textContent=s[0];c.chip.className="rc-chip "+s[1];});
  if(cta)ctaUpdate();
}

/* ---------- retrieval prompts between sections ---------- */
function promptFor(c,i){
  var lis=[];c.nodes.forEach(function(n){[].forEach.call(n.querySelectorAll("li"),function(li){var s=li.querySelector("strong");if(s&&li.firstElementChild===s||(s&&li.textContent.indexOf(s.textContent)<4))lis.push(s.textContent.replace(/[:.,;]+$/,"").trim());});});
  var def=null;
  c.terms.some(function(t){
    var re=new RegExp("\\b"+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b[^.]{0,60}\\b(is|are|means|refers to|describes|stands for)\\b","i");
    var s=sentences(c.text).filter(function(x){return re.test(x);})[0];if(s){def={t:t,a:s};return true;}return false;});
  var sn=sentences(c.text);
  var types=[];
  if(lis.length>=3)types.push("list");if(def)types.push("def");types.push("explain");
  var type=types[i%types.length];
  if(type==="list")return{q:"Without scrolling up, list the "+lis.length+" key points under “"+c.title+"”.",a:"<ul>"+lis.slice(0,8).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>"};
  if(type==="def")return{q:"In your own words, what is "+def.t+"?",a:esc(def.a)};
  return{q:"Explain “"+c.title+"” in two sentences, from memory.",a:esc(sn.slice(0,2).join(" "))||esc(c.text.slice(0,260))};
}
function addPauses(){
  chunks.forEach(function(c,i){
    var last=c.nodes[c.nodes.length-1];if(!last||last.parentNode!==c.sec)return;
    var target=i>=2&&i%2===1?chunks[i-2]:c;           // every other pause quizzes an earlier section
    var p=promptFor(target,i),back=target!==c;
    var el=document.createElement("div");el.className="rc-pause";
    el.innerHTML='<div class="k">⏸ Pause &amp; retrieve'+(back?' · from earlier':'')+'</div><div class="q">'+esc(p.q)+'</div><button type="button" class="p">Show answer</button><div class="a" hidden>'+p.a+'<div class="row"><button type="button" data-g="1">✅ Got it</button><button type="button" data-g="0">🔁 Not yet</button></div></div>';
    last.insertAdjacentElement("afterend",el);
    var show=el.querySelector("button.p"),a=el.querySelector(".a");
    show.onclick=function(){a.hidden=false;show.hidden=true;};
    a.addEventListener("click",function(e){var b=e.target.closest("button[data-g]");if(!b)return;
      if(b.dataset.g==="0"){var d=loadSR(),p2=d[slug]||(d[slug]={c:{}});p2.c=p2.c||{};p2.n=(document.querySelector("h1")||{}).textContent.trim();
        var e0=p2.c[target.key];if(!e0||e0.m>.3)p2.c[target.key]={t:target.title,s:0,d:Date.now()+DAY,l:Date.now(),m:.25,sc:e0?e0.sc:null};saveSR(d);fire();}
      a.querySelector(".row").innerHTML='<span style="color:#A39FC0;font-size:13px">'+(b.dataset.g==="1"?"Nice. Retrieving it now makes it stick.":"Noted. We will bring “"+esc(target.title)+"” back tomorrow.")+'</span>';});
  });
}

/* ---------- worker ---------- */
function ask(c,text){
  return fetch(WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"recall",title:c.title,notes:c.text.slice(0,2600),answer:text})})
    .then(function(r){return r.json().then(function(j){if(!r.ok||j.error)throw new Error((j.error||"err")+(j.detail?": "+j.detail:""));return j;});});
}

/* ---------- overlay session ---------- */
function session(list){
  var queue=list.slice(),pos=0,results=[],ov=document.createElement("div"),dirty=false,requeued={};
  ov.className="rc-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Cover and recall");
  document.body.appendChild(ov);var prev=document.body.style.overflow;document.body.style.overflow="hidden";
  var title=(document.querySelector("h1")||{}).textContent||"";title=title.trim();
  function close(){ov.remove();document.body.style.overflow=prev;}
  function shell(inner,fin){
    ov.innerHTML='<div class="rc-wrap"><div class="rc-top"><div class="nm">'+esc(title)+' · Cover &amp; recall</div><button class="rc-x" id="rcX" type="button">'+(fin?"Close":"Exit")+'</button></div>'+inner+'</div>';
    ov.scrollTop=0;ov.querySelector("#rcX").onclick=function(){if(fin||!dirty||confirm("Leave this session? What you have typed will be lost."))close();};
  }
  ov.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();ov.querySelector("#rcX").click();}});
  function dots(){return '<div class="rc-dots">'+queue.map(function(_,k){return '<span class="'+(k===pos?"c":k<pos?"d":"")+'"></span>';}).join("")+'</div>';}

  function cue(){
    var c=queue[pos],conf=0,hint=false;dirty=false;
    shell(dots()+'<div class="rc-k">Section '+(pos+1)+' of '+queue.length+'</div><h2 class="rc-h">'+esc(c.title)+'</h2><div class="rc-cov">📕 The notes are covered. Write everything you can remember about this, in your own words.</div>'+
      '<div class="rc-conf"><span>How confident are you?</span><button type="button" data-c="1">😬 Not very</button><button type="button" data-c="2">🙂 Fairly</button><button type="button" data-c="3">😎 Very</button></div>'+
      '<textarea class="rc-ta" id="rcA" aria-label="Your recall" placeholder="Brain dump: key terms, how things link, examples. Do not worry about order."></textarea>'+
      '<div id="rcH"></div><div class="rc-nav"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="rc-go sec" type="button" id="rcHint"'+(c.terms.length?"":" disabled")+'>💡 Hint</button><button class="rc-go sec" type="button" id="rcSkip">Skip</button></div><button class="rc-go" type="button" id="rcCheck">Check my recall →</button></div>');
    var ta=ov.querySelector("#rcA");ta.focus();ta.oninput=function(){dirty=true;};
    ov.querySelector(".rc-conf").onclick=function(e){var b=e.target.closest("button");if(!b)return;conf=+b.dataset.c;[].forEach.call(ov.querySelectorAll(".rc-conf button"),function(x){x.className=x===b?"on":"";});};
    ov.querySelector("#rcHint").onclick=function(){hint=true;ov.querySelector("#rcH").innerHTML='<div class="rc-hint">💡 '+c.terms.length+' key terms to find: '+c.terms.slice(0,12).map(function(t){return esc(t.charAt(0)+t.slice(1).replace(/[A-Za-z0-9]/g,"_"));}).join(" · ")+'</div>';};
    ov.querySelector("#rcSkip").onclick=function(){advance();};
    ov.querySelector("#rcCheck").onclick=function(){
      var txt=ta.value.trim();
      if(txt.split(/\s+/).filter(Boolean).length<3){ov.querySelector("#rcH").innerHTML='<div class="rc-hint">Write at least a few words, even a guess. Trying to remember is what builds memory.</div>';return;}
      check(c,txt,conf,hint);
    };
  }
  function local(c,txt){var y=c.terms.filter(function(t){return used(txt,t);});return{yes:y,no:c.terms.filter(function(t){return y.indexOf(t)<0;})};}
  function check(c,txt,conf,hint){
    shell('<div class="rc-load"><div class="rc-spin"></div><div>Checking your recall against the notes…</div></div>');
    var lc=local(c,txt);
    ask(c,txt).then(function(j){
      result(c,txt,conf,hint,lc,{src:"ai",score:Math.max(0,Math.min(100,Math.round(+j.score||0))),covered:j.covered||[],missed:j.missed||[],wrong:j.wrong||[],feedback:j.feedback||"",tip:j.tip||""});
    }).catch(function(err){
      ideas(c,txt,conf,hint,lc,String(err&&err.message||err));
    });
  }
  function ideas(c,txt,conf,hint,lc,err){
    var items=[];
    c.nodes.forEach(function(n){[].forEach.call(n.querySelectorAll("li"),function(li){if(li.closest(".diagram"))return;var s=li.querySelector("strong"),t=s?s.textContent.replace(/[:.,;]+$/,"").trim():li.textContent.trim().slice(0,80);if(t&&items.indexOf(t)<0)items.push(t);});});
    if(items.length<3)items=sentences(c.text).slice(0,6).map(function(s){return s.length>110?s.slice(0,107)+"…":s;});
    items=items.slice(0,8);
    shell('<div class="rc-k">Check it yourself</div><h2 class="rc-h">'+esc(c.title)+'</h2><div class="rc-tip" style="background:rgba(250,204,21,.09);border-color:rgba(250,204,21,.35);color:#FDE68A">The AI checker could not be reached, so check yourself. Tick every idea you included.<br><small style="opacity:.7">Error: '+esc(err)+'</small></div>'+
      '<div class="rc-box" style="margin-bottom:14px"><h6>Your recall</h6><div style="white-space:pre-wrap;font-size:14.5px;line-height:1.6">'+esc(txt)+'</div></div>'+
      '<div class="rc-chk">'+items.map(function(t,k){return '<label><input type="checkbox" data-k="'+k+'"><span>'+esc(t)+'</span></label>';}).join("")+'</div><div class="rc-nav"><span></span><button class="rc-go" type="button" id="rcDone">See my result →</button></div>');
    ov.querySelector("#rcDone").onclick=function(){
      var boxes=[].slice.call(ov.querySelectorAll(".rc-chk input")),got=[],miss=[];
      boxes.forEach(function(b,k){(b.checked?got:miss).push(items[k]);});
      result(c,txt,conf,hint,lc,{src:"self",score:Math.round(100*got.length/Math.max(1,items.length)),covered:got,missed:miss,wrong:[],feedback:"",tip:""});
    };
  }
  function srcHTML(c,txt){
    var w=document.createElement("div");c.nodes.forEach(function(n){w.appendChild(n.cloneNode(true));});
    [].forEach.call(w.querySelectorAll("svg,.diagram,.rc-bar,.rc-pause,script,style,.placeholder"),function(n){n.remove();});
    [].forEach.call(w.querySelectorAll("strong"),function(s){var t=s.textContent.replace(/[:.,;]+$/,"").trim();if(t.length>=3&&t.length<=48)s.className=used(txt,t)?"hit":"miss";});
    return w.innerHTML;
  }
  function result(c,txt,conf,hint,lc,r){
    var sc=r.score,R=2*Math.PI*46,col=sc>=80?"#34D399":sc>=55?"#22D3EE":sc>=35?"#F5C866":"#F87171";
    var calib="";
    if(conf===3&&sc<50)calib="You felt very confident but recalled under half. That gap is the “illusion of knowing”: rereading feels easy, retrieving is the real test. Trust this result.";
    else if(conf===1&&sc>=70)calib="You doubted yourself but recalled most of it. You know more than you think.";
    else if(conf&&((conf===3&&sc>=70)||(conf===1&&sc<50)))calib="Your confidence matched your recall. Good self-awareness.";
    var sug=sc<35?0:sc<60?1:sc<85?2:3;
    var chosen=sug;
    var h=dots()+'<div class="rc-k">'+esc(c.title)+'</div><div class="rc-score"><div class="rc-ring"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" fill="none" stroke="#2A1F57" stroke-width="10"/><circle class="fg" cx="55" cy="55" r="46" fill="none" stroke="'+col+'" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+R.toFixed(1)+'" stroke-dashoffset="'+R.toFixed(1)+'"/></svg><div>'+sc+'%</div></div>'+
      '<div class="rc-fb">'+(r.feedback?esc(r.feedback):(sc>=70?"Strong recall. Rate it honestly below.":"Look at what you missed, then rate how it felt."))+(hint?' <span style="color:#8C87AD;font-size:13px">(You used a hint.)</span>':"")+(calib?'<div class="rc-calib">🧭 '+esc(calib)+'</div>':"")+'</div></div>';
    h+='<div class="rc-cols"><div class="rc-box"><h6>You remembered</h6><ul>'+(r.covered.length?r.covered.slice(0,8).map(function(x){return '<li class="h">'+esc(x)+'</li>';}).join(""):'<li style="list-style:none;color:#8C87AD">Nothing matched yet. That is okay: now you know what to focus on.</li>')+'</ul></div><div class="rc-box"><h6>You missed</h6><ul>'+(r.missed.length?r.missed.slice(0,8).map(function(x){return '<li class="x">'+esc(x)+'</li>';}).join(""):'<li style="list-style:none;color:#34D399">Nothing important. Brilliant.</li>')+'</ul></div></div>';
    if(r.wrong.length)h+='<div class="rc-box" style="margin-bottom:14px"><h6>Check these, they look off</h6><ul>'+r.wrong.slice(0,5).map(function(x){return '<li class="w">'+esc(x)+'</li>';}).join("")+'</ul></div>';
    if(c.terms.length)h+='<div class="rc-box" style="margin-bottom:14px"><h6>Key terms you used: '+lc.yes.length+' of '+c.terms.length+'</h6><div class="rc-terms">'+c.terms.map(function(t){return '<span class="'+(lc.yes.indexOf(t)>-1?"y":"n")+'">'+esc(t)+'</span>';}).join("")+'</div></div>';
    if(r.tip)h+='<div class="rc-tip">🧠 Memory tip: '+esc(r.tip)+'</div>';
    h+='<details class="rc-src"'+(sc<70?" open":"")+'><summary>📖 Reopen the notes (green = you used it, red = you did not)</summary><div class="in">'+srcHTML(c,txt)+'</div></details>';
    var e=entry(c);
    h+='<div class="rc-k" style="margin-top:6px">How did that feel?</div><div class="rc-rate" id="rcRate">'+["Forgot","Hard","Good","Easy"].map(function(n,k){return '<button type="button" data-r="'+k+'" class="'+(k===sug?"on":"")+'">'+n+'<small>back in '+STEPS[nextStep(e,k)]+' day'+(STEPS[nextStep(e,k)]>1?"s":"")+'</small></button>';}).join("")+'</div>';
    h+='<div class="rc-nav"><span></span><button class="rc-go" type="button" id="rcNext">'+(pos<queue.length-1||(chosen===0&&!requeued[c.key])?"Save and continue →":"Save and finish ✓")+'</button></div>';
    shell(h);
    var fg=ov.querySelector(".rc-ring .fg");if(fg)setTimeout(function(){fg.style.strokeDashoffset=(R*(1-sc/100)).toFixed(1);},60);
    ov.querySelector("#rcRate").onclick=function(ev){var b=ev.target.closest("button");if(!b)return;chosen=+b.dataset.r;[].forEach.call(ov.querySelectorAll("#rcRate button"),function(x){x.className=x===b?"on":"";});};
    ov.querySelector("#rcNext").onclick=function(){
      var days_=rate(c,chosen,sc);results.push({c:c,score:sc,r:chosen,days:days_});
      if(chosen===0&&!requeued[c.key]){requeued[c.key]=1;queue.push(c);}
      advance();
    };
  }
  function advance(){pos++;if(pos>=queue.length)summary();else cue();}
  function summary(){
    var uniq={};results.forEach(function(x){uniq[x.c.key]=x;});var arr=Object.keys(uniq).map(function(k){return uniq[k];});
    var avg=arr.length?Math.round(arr.reduce(function(a,x){return a+x.score;},0)/arr.length):0;
    shell('<div class="rc-k">Session complete</div><h2 class="rc-h">'+(arr.length?"Nice work. "+arr.length+" section"+(arr.length>1?"s":"")+" recalled.":"Nothing recalled this time.")+'</h2><p class="rc-p">'+(arr.length?"Average recall: <b>"+avg+"%</b>. Each section is now scheduled, so it comes back just before you would forget it.":"Come back when you are ready.")+'</p>'+
      '<div class="rc-sum">'+arr.map(function(x){return '<div><span>'+esc(x.c.title)+' <span style="color:#8C87AD">· '+x.score+'%</span></span><b>back in '+x.days+' day'+(x.days>1?"s":"")+'</b></div>';}).join("")+'</div><div class="rc-nav"><span></span><button class="rc-go" type="button" id="rcFin">Done</button></div>',true);
    ov.querySelector("#rcFin").onclick=close;
  }
  cue();
}

/* ---------- page UI ---------- */
var cta=null;
function ordered(){
  var now=Date.now();
  return chunks.slice().sort(function(a,b){
    var ea=entry(a),eb=entry(b),ra=!ea?1:ea.d<=now?0:2,rb=!eb?1:eb.d<=now?0:2;
    return ra-rb||a.i-b.i;});
}
function ctaUpdate(){
  var dueN=chunks.filter(function(c){var e=entry(c);return e&&e.d<=Date.now();}).length,newN=chunks.filter(function(c){return !entry(c);}).length;
  cta.querySelector("span").innerHTML=chunks.length+' sections. '+(dueN?'<b style="color:#FDE047">'+dueN+' due for review now.</b> ':'')+(newN?newN+' not tried yet. ':'')+'Cover the notes, write what you remember, and get instant feedback. Sections come back at 1, 3, 7, 21 and 45 days so they stay in long-term memory.';
}
function inject(){
  var first=chunks[0];if(!first)return;
  chunks.forEach(function(c){
    var bar=document.createElement("div");bar.className="rc-bar";
    bar.innerHTML='<button type="button" class="rc-btn">🧠 Cover &amp; recall</button><span class="rc-chip"></span>';
    c.head.insertAdjacentElement("afterend",bar);c.chip=bar.querySelector(".rc-chip");
    bar.querySelector("button").onclick=function(){session([c]);};
  });
  var sec=first.sec;
  if(sec.id==="deep-dive"||chunks.length){
    cta=document.createElement("div");cta.className="rc-cta";
    cta.innerHTML='<div class="t"><strong>🧠 Recall session: the fastest way to remember this topic</strong><span></span></div><button type="button" class="rc-go">Start recall session →</button>';
    var host=sec.id==="deep-dive"?sec.querySelector(".section-head"):document.querySelector(".page-inner > section.learn-sec");
    if(sec.id==="deep-dive")host.insertAdjacentElement("afterend",cta);else sec.insertAdjacentElement("beforebegin",cta);
    cta.querySelector("button").onclick=function(){var o=ordered();session(o.slice(0,Math.min(o.length,6)));};
  }
  var d0=loadSR(),p0=d0[slug]||(d0[slug]={c:{}});p0.c=p0.c||{};if(p0._n!==chunks.length||!p0.n){p0._n=chunks.length;p0.n=(document.querySelector("h1")||{}).textContent.trim();saveSR(d0);}
  addPauses();chips();fire();
  window.__sssRecall=function(){var o=ordered();session(o.slice(0,Math.min(o.length,6)));};
}
function banner(){
  var due=dueList(loadSR());if(!due.length)return;
  var host=document.querySelector(".page-inner");
  var el=document.createElement("div");el.className="rc-due";
  el.innerHTML='<b class="h">🔔 Recall reviews due today: a few minutes now saves hours before the exam</b>'+due.map(function(x){return '<a href="'+esc(x.slug)+'.html#deep-dive">'+esc(x.title)+' <i>'+x.n+'</i></a>';}).join("");
  if(host)host.insertBefore(el,host.firstChild);
  else{var t=document.querySelector(".hero,header,main");if(t&&t.parentNode)t.insertAdjacentElement("afterend",el);}
}
function boot(){
  build();
  if(chunks.length){inject();}else banner();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
