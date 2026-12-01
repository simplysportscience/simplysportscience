/* Simply Sport Science: Exam Mode
   Timed practice with AI marking against the model answers on the page.
   Answers are sent to the Simply Sport Science Cloudflare Worker for marking only; nothing is stored on a server.
   Score history is kept in this browser (localStorage key sss_exam_v1). */
(function(){
"use strict";
var WORKER_URL="https://sss-chat.simply-sport-sci.workers.dev";
var KEY="sss_exam_v1";
var slug=(location.pathname.split("/").pop()||"index").replace(/\.html$/,"");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){return{};}}
function saveRun(r){var d=load();(d[slug]=d[slug]||[]).push(r);d[slug]=d[slug].slice(-20);try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}

var css=
".xm-launch{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:18px 0 22px;padding:18px 20px;border-radius:16px;background:linear-gradient(135deg,#0E7490,#6B21D4);border:2px solid #22D3EE;box-shadow:0 12px 32px rgba(34,211,238,.2)}"+
".xm-launch .t{flex:1;min-width:220px}.xm-launch strong{display:block;font-size:18px;font-weight:900;color:#fff}.xm-launch span{font-size:13.5px;color:#E0F2FE;line-height:1.5}"+
".xm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border-radius:99px;border:0;cursor:pointer;background:#FDE047;color:#2a1a00;font-weight:900;font-size:15px;font-family:inherit}.xm-btn:hover{background:#FACC15}"+
".xm-btn.sec{background:#2A1F57;color:#fff;border:1px solid #4B3C8A}.xm-btn.sec:hover{background:#33275F}.xm-btn[disabled]{opacity:.5;cursor:not-allowed}"+
".xm-ov{position:fixed;inset:0;z-index:100000;background:#0B0720;overflow-y:auto;font-family:'Segoe UI',system-ui,sans-serif;color:#fff;-webkit-overflow-scrolling:touch}"+
".xm-wrap{max-width:820px;margin:0 auto;padding:22px 20px 60px}"+
".xm-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:14px;padding:12px 0;background:#0B0720;border-bottom:1px solid #33275F;margin-bottom:22px}"+
".xm-bar .nm{flex:1;font-size:13px;font-weight:700;color:#A39FC0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".xm-timer{font-variant-numeric:tabular-nums;font-weight:900;font-size:20px;padding:6px 14px;border-radius:99px;background:#1C1442;border:1px solid #33275F;color:#22D3EE}.xm-timer.low{background:#3b0d12;border-color:#F87171;color:#FCA5A5;animation:exp 1s infinite}@keyframes exp{50%{opacity:.6}}"+
".xm-x{background:none;border:1px solid #33275F;color:#A39FC0;border-radius:99px;padding:7px 14px;cursor:pointer;font-family:inherit;font-weight:700}.xm-x:hover{color:#fff;border-color:#B38BFF}"+
".xm-h{font-size:28px;font-weight:900;margin:0 0 6px}.xm-p{color:#A39FC0;font-size:15px;line-height:1.6;margin:0 0 18px}"+
".xm-opt{display:grid;gap:10px;margin:0 0 20px}.xm-opt label{display:flex;gap:12px;align-items:flex-start;padding:13px 15px;border-radius:12px;background:#1C1442;border:2px solid #33275F;cursor:pointer}.xm-opt label:has(input:checked){border-color:#22D3EE;background:#16204a}.xm-opt input{margin-top:4px;accent-color:#22D3EE}.xm-opt b{display:block;font-size:15px}.xm-opt small{color:#A39FC0;font-size:13px}"+
".xm-sec{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#F5C866;margin:18px 0 8px}"+
".xm-qn{display:flex;gap:10px;align-items:center;margin-bottom:10px;font-size:13px;font-weight:800;color:#F5C866;text-transform:uppercase;letter-spacing:1.5px}.xm-qn i{font-style:normal;padding:3px 10px;border-radius:99px;background:rgba(250,204,21,.14);color:#FDE047}"+
".xm-q{font-size:22px;font-weight:800;line-height:1.4;margin:0 0 16px}"+
".xm-ta{width:100%;min-height:200px;box-sizing:border-box;padding:16px;border-radius:14px;background:#140E34;border:2px solid #33275F;color:#fff;font:16px/1.6 inherit;font-family:inherit;resize:vertical}.xm-ta:focus{outline:0;border-color:#22D3EE}"+
".xm-hint{font-size:12.5px;color:#8C87AD;margin:8px 0 0}"+
".xm-nav{display:flex;gap:10px;justify-content:space-between;margin-top:18px;flex-wrap:wrap}"+
".xm-dots{display:flex;gap:6px;margin-bottom:18px;flex-wrap:wrap}.xm-dots span{width:30px;height:6px;border-radius:3px;background:#2A1F57}.xm-dots span.d{background:#22D3EE}.xm-dots span.c{background:#FDE047}"+
".xm-score{display:flex;gap:24px;align-items:center;flex-wrap:wrap;padding:24px;border-radius:18px;background:linear-gradient(160deg,#1C1442,#140E34);border:1px solid #33275F;margin-bottom:22px}"+
".xm-ring{position:relative;width:120px;height:120px;flex:none}.xm-ring svg{transform:rotate(-90deg)}.xm-ring .fg{transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)}.xm-ring div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:26px;line-height:1.1}.xm-ring small{font-size:12px;color:#A39FC0;font-weight:700}"+
".xm-band{display:inline-block;padding:4px 12px;border-radius:99px;font-size:13px;font-weight:900;margin-bottom:6px}"+
".xm-card{border-radius:14px;background:#1C1442;border:1px solid #33275F;margin-bottom:12px;overflow:hidden}.xm-card>summary{list-style:none;cursor:pointer;display:flex;gap:12px;align-items:center;padding:14px 16px}.xm-card>summary::-webkit-details-marker{display:none}"+
".xm-card .m{flex:none;min-width:52px;text-align:center;padding:5px 8px;border-radius:99px;font-weight:900;font-size:13px}.xm-card .m.g{background:#34D399;color:#062b1d}.xm-card .m.a{background:#F5C866;color:#2a1a00}.xm-card .m.r{background:#F87171;color:#2d0606}"+
".xm-card .qt{flex:1;font-weight:700;font-size:14.5px;line-height:1.4}"+
".xm-body{padding:4px 18px 18px;font-size:14.5px;line-height:1.65;color:#D4D0EA}.xm-body h6{margin:14px 0 6px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#F5C866}"+
".xm-body ul{margin:0;padding-left:20px}.xm-body li.h::marker{content:'✓  ';color:#34D399}.xm-body li.x::marker{content:'✗  ';color:#F87171}"+
".xm-you{white-space:pre-wrap;padding:12px 14px;border-radius:10px;background:#120C30;border:1px solid #2A1F57;color:#D4D0EA}"+
".xm-ms{padding:12px 14px;border-radius:10px;background:rgba(52,211,153,.08);border:1px solid rgba(52,211,153,.3)}.xm-ms ul{padding-left:20px}"+
".xm-self{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.xm-self button{padding:6px 12px;border-radius:99px;border:1px solid #4B3C8A;background:#150F38;color:#fff;cursor:pointer;font-weight:800;font-family:inherit}.xm-self button.on{background:#22D3EE;color:#0F172A;border-color:#22D3EE}"+
".xm-note{padding:10px 14px;border-radius:10px;background:rgba(250,204,21,.09);border:1px solid rgba(250,204,21,.35);color:#FDE68A;font-size:13.5px;margin-bottom:14px}"+
".xm-load{display:flex;align-items:center;gap:12px;padding:30px 0;color:#A39FC0}.xm-spin{width:26px;height:26px;border-radius:50%;border:3px solid #33275F;border-top-color:#22D3EE;animation:exs .8s linear infinite}@keyframes exs{to{transform:rotate(360deg)}}"+
".xm-spark{margin-top:10px}"+
"@media(max-width:560px){.xm-q{font-size:19px}.xm-h{font-size:24px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function getQs(){
  var out=[];
  var det=document.querySelectorAll("details.question");
  if(det.length){
    [].forEach.call(det,function(d,i){
      var qt=d.querySelector(".q-text"),mk=d.querySelector(".q-marks"),an=d.querySelector(".answer");
      if(!qt||!an)return;
      var c=an.cloneNode(true);[].forEach.call(c.querySelectorAll(".rp-rate"),function(n){n.remove();});
      var heading=(c.querySelector("h5")||{}).textContent||"";
      var items=[].map.call(c.querySelectorAll("li,p"),function(n){return n.textContent.trim();}).filter(Boolean);
      var m=mk?(mk.textContent.match(/(\d+)/)||[])[1]:"1";
      out.push(mk2(i,qt.textContent.trim(),m,heading,items));
    });
  }else{
    [].forEach.call(document.querySelectorAll("#practice .ex-card"),function(d,i){
      var qt=d.querySelector(".ex-prompt"),mk=d.querySelector(".ex-head .pill-btec")||d.querySelector(".ex-head .pill"),md=d.querySelector(".ex-model");
      if(!qt||!md)return;
      var c=md.cloneNode(true);[].forEach.call(c.querySelectorAll(".rp-rate"),function(n){n.remove();});
      var heading=(c.querySelector("strong")||{}).textContent||"Your answer should include";
      var items=[].map.call(c.querySelectorAll("li"),function(n){return n.textContent.trim();}).filter(Boolean);
      var m=mk?(mk.textContent.match(/(\d+)/)||[])[1]:"1";
      out.push(mk2(i,qt.textContent.trim(),m,heading.replace(/:$/,""),items));
    });
  }
  return out;
}
function mk2(i,q,m,heading,items){
  var max=Math.max(1,parseInt(m,10)||1);heading=(heading||"").trim();
  return{i:i,q:q,max:max,heading:heading,items:items,scheme:(heading?heading+"\n":"")+items.map(function(x){return "- "+x;}).join("\n")};
}
function fmt(s){s=Math.max(0,s);return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2);}
function band(p){return p>=85?["Excellent","#34D399","#062b1d"]:p>=70?["Strong","#22D3EE","#04252b"]:p>=50?["Secure pass","#F5C866","#2a1a00"]:p>=35?["Getting there","#FB923C","#2d1200"]:["Keep practising","#F87171","#2d0606"];}

function launch(){
  var practice=document.getElementById("practice");if(!practice)return;
  var qs=getQs();if(qs.length<2)return;
  var total=qs.reduce(function(a,q){return a+q.max;},0);
  var hist=(load()[slug]||[]);var last=hist[hist.length-1];
  var box=document.createElement("div");box.className="xm-launch";
  box.innerHTML='<div class="t"><strong>⏱️ Exam mode: timed paper, marked for you</strong><span>'+qs.length+' questions, '+total+' marks. Write your answers under timed conditions and get instant feedback against the mark scheme.'+(last?' Last score: <b>'+last.score+'/'+last.max+'</b>.':'')+'</span></div><button type="button" class="xm-btn">Start exam mode →</button>';
  var anchor=practice.querySelector("p")||practice.querySelector(".section-head");
  anchor.parentNode.insertBefore(box,anchor.nextSibling);
  box.querySelector("button").onclick=function(){open_(qs);};
  window.__sssExam=function(){open_(qs);};
}

function open_(allQs){
  var ov=document.createElement("div");ov.className="xm-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Exam mode");
  document.body.appendChild(ov);var prevOver=document.body.style.overflow;document.body.style.overflow="hidden";
  var title=(document.querySelector("h1")||{}).textContent||"";title=title.trim();
  var timer=null,left=0,timed=false,answers={},idx=0,qs=allQs,startedAt=0,finished=false;
  var rp=null;try{rp=JSON.parse(localStorage.getItem("sss_rp_v1")||"{}")[slug];}catch(e){}
  function close(){clearInterval(timer);ov.remove();document.body.style.overflow=prevOver;}
  function shell(inner,showTimer){
    ov.innerHTML='<div class="xm-wrap"><div class="xm-bar"><div class="nm">'+esc(title)+' · Exam mode</div>'+(showTimer?'<div class="xm-timer" id="exT">'+(timed?fmt(left):"No timer")+'</div>':"")+'<button class="xm-x" type="button" id="exClose">'+(finished?"Close":"Exit")+'</button></div>'+inner+'</div>';
    ov.scrollTop=0;
    ov.querySelector("#exClose").onclick=function(){if(finished||confirm("Leave exam mode? Your answers will be lost."))close();};
  }
  ov.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();var b=ov.querySelector("#exClose");if(b)b.click();}});

  function setup(){
    var weak=[];try{var q=(rp||{}).q||{};qs=allQs;weak=allQs.filter(function(x){return q[x.i]&&q[x.i]<3;});}catch(e){}
    var tot=allQs.reduce(function(a,q){return a+q.max;},0);
    shell('<h2 class="xm-h">Exam mode</h2><p class="xm-p">'+allQs.length+' questions · '+tot+' marks. Answer from memory, then submit for marking against the mark scheme.</p>'+
    '<div class="xm-sec">Questions</div><div class="xm-opt"><label><input type="radio" name="exset" value="all" checked><span><b>Full paper</b><small>All '+allQs.length+' questions ('+tot+' marks)</small></span></label>'+
    (weak.length?'<label><input type="radio" name="exset" value="weak"><span><b>My weak spots</b><small>'+weak.length+' question'+(weak.length>1?"s":"")+' you marked as tricky</small></span></label>':'')+
    '<label><input type="radio" name="exset" value="rand"><span><b>Quick-fire</b><small>3 random questions</small></span></label></div>'+
    '<div class="xm-sec">Pace</div><div class="xm-opt"><label><input type="radio" name="expace" value="72" checked><span><b>Exam pace</b><small>About 1 minute 10 seconds per mark, like a real paper</small></span></label>'+
    '<label><input type="radio" name="expace" value="120"><span><b>Relaxed</b><small>2 minutes per mark</small></span></label>'+
    '<label><input type="radio" name="expace" value="50"><span><b>Pressure</b><small>50 seconds per mark. Fast.</small></span></label>'+
    '<label><input type="radio" name="expace" value="0"><span><b>No timer</b><small>Take as long as you need</small></span></label></div>'+
    '<button class="xm-btn" type="button" id="exGo">Start →</button>',false);
    ov.querySelector("#exGo").onclick=function(){
      var set=ov.querySelector("input[name=exset]:checked").value,pace=+ov.querySelector("input[name=expace]:checked").value;
      if(set==="weak")qs=allQs.filter(function(x){return weak.indexOf(x)>-1;});
      else if(set==="rand")qs=allQs.slice().sort(function(){return Math.random()-.5;}).slice(0,3);
      else qs=allQs.slice();
      var t=qs.reduce(function(a,q){return a+q.max;},0);
      timed=pace>0;left=Math.round(t*pace);answers={};idx=0;startedAt=Date.now();
      ask();
      if(timed){clearInterval(timer);timer=setInterval(function(){left--;var el=ov.querySelector("#exT");if(el){el.textContent=fmt(left);el.classList.toggle("low",left<=60);}if(left<=0){clearInterval(timer);submit(true);}},1000);}
    };
  }
  function ask(){
    var q=qs[idx];
    var dots=qs.map(function(_,k){return '<span class="'+(k===idx?"c":answers[k]?"d":"")+'"></span>';}).join("");
    shell('<div class="xm-dots">'+dots+'</div><div class="xm-qn">Question '+(idx+1)+' of '+qs.length+' <i>'+q.max+' mark'+(q.max>1?"s":"")+'</i></div><h2 class="xm-q">'+esc(q.q)+'</h2>'+
      '<textarea class="xm-ta" id="exA" placeholder="Write your answer here. Aim for '+q.max+' clear, separate point'+(q.max>1?"s":"")+'." aria-label="Your answer"></textarea>'+
      '<p class="xm-hint">Tip: '+(q.max===1?"a short, precise statement is enough.":"make "+q.max+" distinct points; each mark is usually one idea.")+'</p>'+
      '<div class="xm-nav"><button class="xm-btn sec" type="button" id="exPrev"'+(idx?"":" disabled")+'>← Back</button><button class="xm-btn" type="button" id="exNext">'+(idx===qs.length-1?"Finish and mark ✓":"Next →")+'</button></div>',true);
    var ta=ov.querySelector("#exA");ta.value=answers[idx]||"";ta.focus();
    ta.oninput=function(){answers[idx]=ta.value;};
    ov.querySelector("#exPrev").onclick=function(){answers[idx]=ta.value;idx--;ask();};
    ov.querySelector("#exNext").onclick=function(){answers[idx]=ta.value;if(idx<qs.length-1){idx++;ask();}else submit(false);};
  }
  function mark(q,ans){
    if(ans.trim().split(/\s+/).filter(Boolean).length<2)return Promise.resolve({marks:0,max:q.max,hit:[],missed:[],feedback:"No answer given for this question.",tip:"Always attempt every question: a partial answer can still earn marks.",none:true});
    return fetch(WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"mark",question:q.q,max:q.max,scheme:q.scheme,answer:ans})})
      .then(function(r){return r.json().then(function(j){if(!r.ok||j.error)throw new Error((j.error||"err")+(j.detail?": "+j.detail:""));return j;});});
  }
  function submit(timeUp){
    clearInterval(timer);finished=true;
    var used=Math.round((Date.now()-startedAt)/1000);
    shell('<h2 class="xm-h">'+(timeUp?"Time is up!":"Submitted")+'</h2><div class="xm-load"><div class="xm-spin"></div><div id="exProg">Marking question 1 of '+qs.length+'…</div></div>',false);
    var results=[],failed=false,k=0;
    function nextQ(){
      if(k>=qs.length)return done();
      var q=qs[k],ans=(answers[k]||"");
      var p=ov.querySelector("#exProg");if(p)p.textContent="Marking question "+(k+1)+" of "+qs.length+"…";
      mark(q,ans).then(function(r){results[k]=r;k++;nextQ();}).catch(function(e){
        failed=String(e&&e.message||e);results[k]={marks:null,max:q.max,hit:[],missed:[],feedback:"",tip:"",err:true};k++;nextQ();});
    }
    function done(){render(results,failed,used);}
    nextQ();
  }
  function render(results,failed,used){
    var tot=0,mx=0,pending=false;
    results.forEach(function(r,k){mx+=qs[k].max;if(r.marks==null)pending=true;else tot+=r.marks;});
    var self={};
    function paint(){
      var tt=0,pend=false;results.forEach(function(r,k){var m=r.marks==null?self[k]:r.marks;if(m==null)pend=true;else tt+=m;});
      var pct=Math.round(100*tt/mx),b=band(pct),R=2*Math.PI*52;
      var hist=load()[slug]||[];
      var h='';
      if(failed){h+='<div class="xm-note">'+(failed==="limit"||failed==="slow"?"The AI marker is busy right now, so some questions could not be marked automatically.":"The AI marker could not be reached for some questions.")+' Compare your answer with the mark scheme and give yourself a mark for each one below.<br><small style="opacity:.7">Error: '+esc(failed)+'</small></div>';}
      h+='<div class="xm-score"><div class="xm-ring"><svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#2A1F57" stroke-width="11"/><circle class="fg" cx="60" cy="60" r="52" fill="none" stroke="'+b[1]+'" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+R.toFixed(1)+'" stroke-dashoffset="'+R.toFixed(1)+'"/></svg><div>'+tt+'/'+mx+'<small>'+pct+'%</small></div></div>'+
        '<div style="flex:1;min-width:200px"><span class="xm-band" style="background:'+b[1]+';color:'+b[2]+'">'+b[0]+(pend?" (so far)":"")+'</span><div style="font-size:15px;color:#D4D0EA;line-height:1.55">'+(pend?"Mark the remaining questions below to see your final score.":(pct>=85?"Superb. You are exam-ready on this topic.":pct>=50?"Solid. Review the points you missed, then retry.":"Use the feedback below, then try the weak spots again."))+'</div>'+
        '<div style="font-size:12.5px;color:#8C87AD;margin-top:6px">Time used: '+fmt(used)+'</div></div></div>';
      if(hist.length>1)h+='<div class="xm-sec">Your scores on this topic</div>'+spark(hist);
      h+='<div class="xm-sec">Question by question</div>';
      results.forEach(function(r,k){
        var q=qs[k],m=r.marks==null?self[k]:r.marks,cls=m==null?"":(m>=q.max?"g":m>0?"a":"r");
        h+='<details class="xm-card"'+(m==null||m<q.max?" open":"")+'><summary><span class="m '+cls+'">'+(m==null?"?":m)+'/'+q.max+'</span><span class="qt">'+esc(q.q)+'</span></summary><div class="xm-body">'+
          '<h6>Your answer</h6><div class="xm-you">'+esc(answers[k]||"(no answer)")+'</div>';
        if(r.err){h+='<h6>Mark it yourself</h6><div class="xm-self" data-k="'+k+'">'+Array.apply(null,Array(q.max+1)).map(function(_,n){return '<button type="button" data-v="'+n+'" class="'+(self[k]===n?"on":"")+'">'+n+'</button>';}).join("")+'</div>';}
        else{
          if(r.feedback)h+='<h6>Examiner feedback</h6><div>'+esc(r.feedback)+'</div>';
          if(r.hit&&r.hit.length)h+='<h6>Points you made</h6><ul>'+r.hit.map(function(x){return '<li class="h">'+esc(x)+'</li>';}).join("")+'</ul>';
          if(r.missed&&r.missed.length&&m<q.max)h+='<h6>Points you missed</h6><ul>'+r.missed.map(function(x){return '<li class="x">'+esc(x)+'</li>';}).join("")+'</ul>';
          if(r.tip)h+='<h6>Exam tip</h6><div>'+esc(r.tip)+'</div>';
        }
        h+='<h6>Full-mark answer</h6><div class="xm-ms">'+(q.heading?'<div style="font-weight:800;margin-bottom:4px">'+esc(q.heading)+'</div>':'')+'<ul>'+q.items.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div></div></details>';
      });
      h+='<div class="xm-nav"><button class="xm-btn sec" type="button" id="exAgain">Try again</button><button class="xm-btn" type="button" id="exFin">'+(pend?"Close":"Save and close")+'</button></div>';
      shell(h,false);
      var fg=ov.querySelector(".xm-ring .fg");if(fg)setTimeout(function(){fg.style.strokeDashoffset=(R*(1-pct/100)).toFixed(1);},60);
      [].forEach.call(ov.querySelectorAll(".xm-self"),function(box){box.onclick=function(e){var b=e.target.closest("button");if(!b)return;self[+box.dataset.k]=+b.dataset.v;saved=false;paint();};});
      ov.querySelector("#exAgain").onclick=function(){finished=false;commit();setup();};
      ov.querySelector("#exFin").onclick=function(){commit();close();};
    }
    var saved=false;
    function commit(){
      if(saved)return;var tt=0,pend=false,det=[];
      results.forEach(function(r,k){var m=r.marks==null?self[k]:r.marks;if(m==null){pend=true;return;}tt+=m;var q=qs[k];det.push({i:q.i,r:m>=q.max?3:m/q.max>=.5?2:1});});
      if(det.length){
        if(!pend){saveRun({ts:Date.now(),score:tt,max:mx,pct:Math.round(100*tt/mx),n:qs.length});}
        try{window.dispatchEvent(new CustomEvent("sss-exam-done",{detail:{results:det}}));}catch(e){}
      }
      saved=true;
    }
    paint();
  }
  function spark(h){
    var pts=h.slice(-10),w=520,hh=70,n=pts.length;
    var xy=pts.map(function(p,i){return[n>1?10+i*(w-20)/(n-1):w/2,hh-8-(hh-16)*p.pct/100];});
    return '<div class="xm-spark"><svg viewBox="0 0 '+w+' '+hh+'" width="100%" height="'+hh+'" role="img" aria-label="Score history"><polyline fill="none" stroke="#22D3EE" stroke-width="3" stroke-linejoin="round" points="'+xy.map(function(p){return p.join(",");}).join(" ")+'"/>'+xy.map(function(p,i){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#FDE047"><title>'+pts[i].score+'/'+pts[i].max+'</title></circle>';}).join("")+'</svg><div style="font-size:12.5px;color:#8C87AD">Latest '+pts.length+' attempts: '+pts.map(function(p){return p.pct+"%";}).join(" → ")+'</div></div>';
  }
  setup();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",launch);else launch();
})();
