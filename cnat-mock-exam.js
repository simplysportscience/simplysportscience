/* Simply Sport Science: CNAT R180 mock exam.
   Multiple-choice answers are marked in the browser. Written answers are sent one at a time to the
   Simply Sport Science Cloudflare Worker for marking only; nothing is stored on a server.
   Answers in progress and past scores are kept in this browser (localStorage key sss_cnat_mock_v1). */
(function(){
"use strict";
var WORKER_URL="https://sss-chat.simply-sport-sci.workers.dev";
var KEY="sss_cnat_mock_v1", PAPER=window.MX_PAPER||"p1", OTHER=window.MX_OTHER||null, DURATION=75*60, GAP=window.MX_GAP||5600;
var root=document.getElementById("mx-root");
if(!root||!window.MX_Q)return;
var Q=window.MX_Q, CTX=window.MX_CTX, TA=window.MX_TA;
var TOTAL=Q.reduce(function(s,q){return s+q.m;},0);
var state=null, tick=null;

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){return{};}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
function store(){var d=load();d[PAPER]=d[PAPER]||{};d[PAPER].cur=state;save(d);}
function history(){var d=load();return (d[PAPER]&&d[PAPER].hist)||[];}
function fmt(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),r=s%60;return m+":"+(r<10?"0":"")+r;}
function wc(s){return String(s||"").trim().split(/\s+/).filter(Boolean).length;}
function answered(){return Q.filter(function(q){var a=state.a[q.id];return q.t==="mcq"?a!=null:wc(a)>0;}).length;}
function band(p){
  if(p>=85)return["Outstanding","#34D399","#062b1d","You know this unit extremely well. Keep practising the extended answer to stay sharp."];
  if(p>=70)return["Strong","#22D3EE","#04252b","A strong performance. Use the topic breakdown to pick off your weaker areas."];
  if(p>=50)return["Developing","#F5C866","#2a1a00","You have a good base. Focus on the topic areas below 60% and on explaining your points fully."];
  return["Needs work","#F87171","#3b0d12","Revise the topic areas below, then try the paper again. Every attempt helps."];
}
function remaining(){if(!state.timed)return null;return DURATION-Math.round((Date.now()-state.start)/1000);}

/* ---------- start screen ---------- */
function intro(){
  clearInterval(tick);
  var d=load(),cur=d[PAPER]&&d[PAPER].cur,hist=history();
  var h='<div class="mx-panel"><h2>Before you start</h2>'+
    '<div class="mx-facts"><div class="mx-fact"><b>70</b><span>marks in total</span></div><div class="mx-fact"><b>75 min</b><span>1 hour 15 minutes</span></div><div class="mx-fact"><b>A: 25</b><span>Section A: short answers</span></div><div class="mx-fact"><b>B: 45</b><span>Section B: scenarios and an extended answer</span></div></div>'+
    '<ul class="mx-list"><li>Answer <strong>all</strong> the questions. Use the number of marks to judge how much to write.</li>'+
    '<li>Read each scenario carefully: Section B questions expect you to apply your knowledge to it.</li>'+
    '<li>Your answers save automatically in this browser, so you can come back if you close the page.</li>'+
    '<li>When you finish, multiple-choice questions are marked instantly and written answers are marked one by one by the Simply Sport Science AI marker against the mark scheme. Marking takes about two minutes.</li>'+
    '<li>Your score is a guide, not an official grade: OCR sets new grade boundaries for each exam series.</li></ul>'+
    '<div class="mx-opts"><label class="mx-chk"><input type="checkbox" id="mxTimed" checked> Timed (75 minutes, like the real exam)</label></div>'+
    '<div class="mx-opts" style="margin-top:16px">'+
    (cur&&!cur.done?'<button class="mx-btn" id="mxResume" type="button">Resume your paper ('+Object.keys(cur.a||{}).length+' answered) →</button><button class="mx-btn sec" id="mxNew" type="button">Start again</button>':'<button class="mx-btn" id="mxNew" type="button">Start the exam →</button>')+
    '</div>'+
    (hist.length?'<div class="mx-hist">Your previous scores: '+hist.slice(-5).map(function(x){return '<b style="color:#fff">'+x.s+'/'+TOTAL+'</b> ('+new Date(x.d).toLocaleDateString("en-GB")+')';}).join(" · ")+'</div>':'')+
    '</div>'+
    '<div class="mx-panel"><h2>What this paper covers</h2><ul class="mx-list">'+
    Object.keys(TA).map(function(k){return '<li><a href="'+TA[k].u+'" style="color:#FDBA74">'+k+': '+esc(TA[k].n)+'</a></li>';}).join("")+
    '</ul>'+(OTHER?'<p style="font-size:13.5px;color:var(--grey)">Want another paper? Try <a href="'+OTHER.u+'" style="color:#FDBA74">'+esc(OTHER.n)+'</a>, with all new questions.</p>':'')+'<p style="font-size:13.5px;color:var(--grey)">Not ready yet? Revise with the <a href="cnat-command-words.html" style="color:#FDBA74">command words guide</a> and the <a href="cnat-revision.html" style="color:#FDBA74">R180 practice questions</a> first.</p></div>';
  root.innerHTML=h;
  var b=document.getElementById("mxNew");
  b.onclick=function(){
    if(cur&&!cur.done&&!confirmReset())return;
    state={a:{},start:Date.now(),timed:document.getElementById("mxTimed").checked,done:false};store();paper();
  };
  var r=document.getElementById("mxResume");
  if(r)r.onclick=function(){state=cur;if(state.timed&&state.left!=null){state.start=Date.now()-(DURATION-state.left)*1000;}paper();};
}
function confirmReset(){
  var n=document.getElementById("mxNew");
  if(n.dataset.sure)return true;
  n.dataset.sure="1";n.textContent="Tap again to clear your answers and start again";return false;
}

/* ---------- the paper ---------- */
function qHtml(q){
  var a=state.a[q.id];
  var h='<div class="mx-q'+((q.t==="mcq"?a!=null:wc(a)>0)?" done":"")+'" id="q-'+q.id+'"><div class="mx-qh"><span class="mx-qn">'+q.id+'</span><div class="mx-qt">'+esc(q.q)+'</div><span class="mx-qm">['+q.m+' mark'+(q.m>1?"s":"")+']</span></div>';
  if(q.t==="mcq"){
    h+='<div class="mx-mcq">'+q.o.map(function(o,i){return '<label class="'+(a===i?"sel":"")+'"><input type="radio" name="r'+q.id+'" value="'+i+'"'+(a===i?" checked":"")+'><span class="L">'+"ABCD"[i]+'</span><span>'+esc(o)+'</span></label>';}).join("")+'</div>';
  }else{
    h+='<textarea class="mx-ta" data-q="'+q.id+'" rows="'+Math.min(14,Math.max(3,q.m*2))+'" placeholder="Write your answer here…">'+esc(a||"")+'</textarea>'+
      '<div class="mx-hint"><span>'+(q.m>=6?"Extended answer: develop your points and finish with a judgement.":"Aim for about one clear point per mark.")+'</span><span class="wc">'+wc(a)+' words</span></div>';
  }
  return h+'</div>';
}
function paper(){
  var h='<div class="mx-bar"><span class="mx-timer" id="mxT">'+(state.timed?fmt(remaining()):"Untimed")+'</span><div class="mx-prog"><span id="mxP"></span><div class="tr"><i id="mxPB"></i></div></div><button class="mx-btn" id="mxFin1" type="button" style="min-height:40px;padding:0 18px;font-size:14px">Finish and mark ✓</button></div>';
  var lastCtx=null;
  h+='<div class="mx-sec-h">Section A</div><p class="mx-sec-p">Answer all the questions. 25 marks.</p>';
  Q.forEach(function(q,i){
    if(q.sec==="B"&&(i===0||Q[i-1].sec==="A"))h+='<div class="mx-sec-h">Section B</div><p class="mx-sec-p">Answer all the questions. Read each scenario before answering the questions that follow it. 45 marks.</p>';
    if(q.ctx&&q.ctx!==lastCtx){h+='<div class="mx-ctx"><b>Scenario</b>'+esc(CTX[q.ctx])+'</div>';}
    if(!q.ctx&&q.sec==="B")h+='<div class="mx-ctx" style="background:rgba(107,47,196,.12);border-color:#4B3C8A"><b>Extended response</b>Your answer should be well structured, use accurate technical terms and reach a clear judgement.</div>';
    lastCtx=q.ctx||null;
    h+=qHtml(q);
  });
  h+='<div class="mx-foot"><button class="mx-btn sec" id="mxSave" type="button">Save and leave</button><button class="mx-btn" id="mxFin2" type="button">Finish and mark ✓</button></div>';
  root.innerHTML=h;
  root.querySelectorAll(".mx-mcq input").forEach(function(inp){inp.onchange=function(){
    var id=inp.name.slice(1);state.a[id]=+inp.value;store();
    inp.closest(".mx-mcq").querySelectorAll("label").forEach(function(l){l.classList.toggle("sel",l.contains(inp));});
    document.getElementById("q-"+id).classList.add("done");prog();
  };});
  root.querySelectorAll(".mx-ta").forEach(function(ta){ta.oninput=function(){
    state.a[ta.dataset.q]=ta.value;
    ta.parentNode.querySelector(".wc").textContent=wc(ta.value)+" words";
    document.getElementById("q-"+ta.dataset.q).classList.toggle("done",wc(ta.value)>0);
    clearTimeout(ta._t);ta._t=setTimeout(store,400);prog();
  };});
  document.getElementById("mxSave").onclick=function(){if(state.timed)state.left=remaining();store();intro();window.scrollTo(0,0);};
  [document.getElementById("mxFin1"),document.getElementById("mxFin2")].forEach(function(b){b.onclick=function(){finishAsk(b);};});
  prog();window.scrollTo(0,root.offsetTop-80);
  clearInterval(tick);
  if(state.timed)tick=setInterval(function(){
    var r=remaining(),t=document.getElementById("mxT");if(!t){clearInterval(tick);return;}
    t.textContent=fmt(r);t.classList.toggle("low",r<=300);
    if(r%15===0){state.left=r;store();}
    if(r<=0){clearInterval(tick);finish(true);}
  },1000);
}
function prog(){
  var n=answered(),p=document.getElementById("mxP"),b=document.getElementById("mxPB");
  if(p)p.textContent=n+" of "+Q.length+" questions answered";if(b)b.style.width=(100*n/Q.length)+"%";
}
function finishAsk(btn){
  var n=answered();
  if(n<Q.length&&!btn.dataset.sure){btn.dataset.sure="1";btn.textContent="You have "+(Q.length-n)+" unanswered. Tap again to mark";return;}
  finish(false);
}

/* ---------- marking ---------- */
function scheme(q){return q.s.map(function(x){return "- "+x;}).join("\n")+(q.n&&q.n.length?"\nMarking guidance: "+q.n.join(" "):"");}
function callMarker(q,ans,retry){
  var question=(q.ctx?"Scenario: "+CTX[q.ctx]+"\nQuestion: ":"")+q.q;
  return fetch(WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"mark",question:question.slice(0,495),max:q.m,scheme:scheme(q).slice(0,1790),answer:String(ans).slice(0,1790)})})
    .then(function(r){return r.json().then(function(j){
      if((r.status===429||j.error==="slow")&&!retry)return new Promise(function(res){setTimeout(res,20000);}).then(function(){return callMarker(q,ans,true);});
      if(!r.ok||j.error)throw new Error(j.error||"err");return j;});});
}
function finish(timeUp){
  clearInterval(tick);
  state.done=true;state.used=state.timed?Math.min(DURATION,DURATION-remaining()):Math.round((Date.now()-state.start)/1000);store();
  var res={},failed=0,written=Q.filter(function(q){return q.t==="text";}),k=0;
  Q.forEach(function(q){if(q.t==="mcq")res[q.id]={marks:state.a[q.id]===q.a?1:0,max:1};});
  root.innerHTML='<div class="mx-panel"><h2>'+(timeUp?"Time is up!":"Paper submitted")+'</h2><p style="color:var(--grey-light)">Multiple-choice questions are marked. Now marking your written answers against the mark scheme…</p>'+
    '<div class="mx-load"><div class="mx-spin"></div><div><div id="mxM">Marking question 1 of '+written.length+'…</div><div class="mx-prog" style="min-width:240px"><div class="tr"><i id="mxMB"></i></div></div></div></div>'+
    '<p style="font-size:12.5px;color:var(--grey)">Keep this page open. Marking takes about two minutes because each answer is marked separately.</p></div>';
  window.scrollTo(0,root.offsetTop-80);
  function next(){
    if(k>=written.length){state.res=res;state.failed=failed;store();results();return;}
    var q=written[k],ans=state.a[q.id]||"";
    var m=document.getElementById("mxM"),mb=document.getElementById("mxMB");
    if(m)m.textContent="Marking question "+(k+1)+" of "+written.length+" (Q"+q.id+")…";if(mb)mb.style.width=(100*k/written.length)+"%";
    if(wc(ans)<2){res[q.id]={marks:0,max:q.m,hit:[],missed:q.s.slice(0,4),feedback:"No answer was given for this question.",tip:"Always attempt every question: a partial answer can still earn marks.",none:true};k++;next();return;}
    var t0=Date.now();
    callMarker(q,ans).then(function(r){res[q.id]=r;},function(){failed++;res[q.id]={marks:null,max:q.m,err:true};})
      .then(function(){k++;var wait=Math.max(0,GAP-(Date.now()-t0));if(k>=written.length)wait=0;setTimeout(next,wait);});
  }
  next();
}

/* ---------- results ---------- */
function results(){
  var res=state.res||{},self=state.self||(state.self={});
  function mk(q){var r=res[q.id]||{};return r.marks==null?(self[q.id]==null?null:self[q.id]):r.marks;}
  var tot=0,pend=false,sec={A:[0,0],B:[0,0]},ta={};
  Q.forEach(function(q){var m=mk(q);sec[q.sec][1]+=q.m;ta[q.ta]=ta[q.ta]||[0,0];ta[q.ta][1]+=q.m;if(m==null)pend=true;else{tot+=m;sec[q.sec][0]+=m;ta[q.ta][0]+=m;}});
  var pct=Math.round(100*tot/TOTAL),b=band(pct),R=2*Math.PI*64;
  var h='';
  if(state.failed&&pend)h+='<div class="mx-note">The AI marker could not mark '+state.failed+' answer'+(state.failed>1?"s":"")+'. Compare those answers with the full-mark answer below and choose your own mark, and your total will update.</div>';
  h+='<div class="mx-panel"><div class="mx-score"><div class="mx-ring"><svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="#2A1F57" stroke-width="13"/><circle class="fg" cx="75" cy="75" r="64" fill="none" stroke="'+b[1]+'" stroke-width="13" stroke-linecap="round" stroke-dasharray="'+R.toFixed(1)+'" stroke-dashoffset="'+R.toFixed(1)+'"/></svg><div><b>'+tot+'</b><span>out of '+TOTAL+'</span></div></div>'+
    '<div style="flex:1;min-width:230px"><span class="mx-band" style="background:'+b[1]+';color:'+b[2]+'">'+b[0]+' · '+pct+'%'+(pend?" (so far)":"")+'</span><div style="font-size:15px;color:var(--grey-light);line-height:1.6">'+b[3]+'</div>'+
    '<div style="font-size:12.5px;color:var(--grey);margin-top:8px">Time used: '+fmt(state.used||0)+(state.timed?" of 75:00":" (untimed)")+'. This is a guide only, not an official OCR grade.</div></div></div>'+
    '<div class="mx-split"><div class="mx-fact"><b>'+sec.A[0]+'/'+sec.A[1]+'</b><span>Section A: short answers</span></div><div class="mx-fact"><b>'+sec.B[0]+'/'+sec.B[1]+'</b><span>Section B: scenarios and extended answer</span></div></div></div>';
  h+='<div class="mx-panel"><h2>Your topic areas</h2><p style="font-size:13.5px;color:var(--grey);margin-bottom:12px">Weakest first. Tap a topic area to revise it.</p>'+
    Object.keys(ta).sort(function(x,y){return ta[x][0]/ta[x][1]-ta[y][0]/ta[y][1];}).map(function(k){
      var p=Math.round(100*ta[k][0]/ta[k][1]),c=p>=70?"#34D399":p>=50?"#F5C866":"#F87171";
      return '<a class="mx-ta-row" href="'+TA[k].u+'"><div class="nm">'+k+': '+esc(TA[k].n)+'<small>'+ta[k][0]+' of '+ta[k][1]+' marks</small><div class="tr"><i style="width:'+p+'%;background:'+c+'"></i></div></div><div class="pc" style="color:'+c+'">'+p+'%</div></a>';
    }).join("")+'</div>';
  h+='<div class="mx-panel"><h2>Question by question</h2>';
  Q.forEach(function(q){
    var r=res[q.id]||{},m=mk(q),cls=m==null?"n":m>=q.m?"g":m>0?"a":"r";
    h+='<details class="mx-rv"'+(m!=null&&m>=q.m?"":" open")+'><summary><span class="mk '+cls+'">'+(m==null?"?":m)+'/'+q.m+'</span><span class="qq">Q'+q.id+'. '+esc(q.q)+'</span></summary><div class="mx-rb">';
    if(q.t==="mcq"){
      var a=state.a[q.id];
      h+='<h6>Your answer</h6><div>'+(a==null?"(no answer)":"ABCD"[a]+": "+esc(q.o[a]))+'</div><h6>Correct answer</h6><div class="mx-ms">'+"ABCD"[q.a]+": "+esc(q.o[q.a])+'</div>';
    }else{
      if(q.ctx)h+='<h6>Scenario</h6><div style="font-size:13px">'+esc(CTX[q.ctx])+'</div>';
      h+='<h6>Your answer</h6><div class="mx-you">'+esc(state.a[q.id]||"(no answer)")+'</div>';
      if(r.err){h+='<h6>Mark it yourself</h6><div class="mx-self" data-q="'+q.id+'">'+Array.apply(null,Array(q.m+1)).map(function(_,n){return '<button type="button" data-v="'+n+'" class="'+(self[q.id]===n?"on":"")+'">'+n+'</button>';}).join("")+'</div>';}
      else{
        if(r.feedback)h+='<h6>Examiner feedback</h6><div>'+esc(r.feedback)+'</div>';
        if(r.hit&&r.hit.length)h+='<h6>Points you made</h6><ul>'+r.hit.map(function(x){return '<li class="h">'+esc(x)+'</li>';}).join("")+'</ul>';
        if(r.missed&&r.missed.length&&m<q.m)h+='<h6>Points you missed</h6><ul>'+r.missed.map(function(x){return '<li class="x">'+esc(x)+'</li>';}).join("")+'</ul>';
        if(r.tip)h+='<h6>Exam tip</h6><div>'+esc(r.tip)+'</div>';
      }
      h+='<h6>Mark scheme</h6><div class="mx-ms"><ul>'+q.s.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>'+(q.n&&q.n.length?'<div class="nt">'+esc(q.n.join(" "))+'</div>':'')+'</div>';
    }
    h+='</div></details>';
  });
  h+='</div><div class="mx-foot mx-noprint"><button class="mx-btn sec" id="mxPrint" type="button">Print results</button><button class="mx-btn sec" id="mxAgain" type="button">Sit the paper again</button>'+(OTHER?'<a class="mx-btn" href="'+OTHER.u+'" style="text-decoration:none">Try '+esc(OTHER.n)+' →</a>':'<a class="mx-btn" href="cnat-hub.html#r180" style="text-decoration:none">Back to R180 →</a>')+'</div>';
  root.innerHTML=h;
  var fg=root.querySelector(".mx-ring .fg");if(fg)setTimeout(function(){fg.style.strokeDashoffset=(R*(1-pct/100)).toFixed(1);},80);
  root.querySelectorAll(".mx-self").forEach(function(box){box.onclick=function(e){var bt=e.target.closest("button");if(!bt)return;self[box.dataset.q]=+bt.dataset.v;store();results();};});
  document.getElementById("mxPrint").onclick=function(){root.querySelectorAll("details").forEach(function(d){d.open=true;});window.print();};
  document.getElementById("mxAgain").onclick=function(){var d=load();if(d[PAPER])delete d[PAPER].cur;save(d);state=null;intro();window.scrollTo(0,root.offsetTop-80);};
  if(!pend&&!state.logged){state.logged=true;var d=load();d[PAPER]=d[PAPER]||{};(d[PAPER].hist=d[PAPER].hist||[]).push({s:tot,d:Date.now()});d[PAPER].hist=d[PAPER].hist.slice(-20);d[PAPER].cur=state;save(d);}
}

/* ---------- boot ---------- */
var saved=load()[PAPER];
if(saved&&saved.cur&&saved.cur.done&&saved.cur.res){state=saved.cur;results();}
else if(saved&&saved.cur&&saved.cur.done){state=saved.cur;finish(false);}
else intro();
})();
