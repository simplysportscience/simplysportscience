/* Simply Sport Science: GCSE PE learning tools.
   Revise (spaced practice across every unit), timed mock papers, Label it, command-word trainer,
   spec checklist, and the progress strip on the course map.
   Everything is stored in this browser only. No accounts, nothing is sent anywhere.
   Keys: sss_gcse_journey_v1 (lessons), sss_gcse_revise_v1, sss_gcse_mock_v1, sss_gcse_checklist_v1, sss_gcse_cmd_v1. */
(function(){
"use strict";
var JK="sss_gcse_journey_v1",RK="sss_gcse_revise_v1",MK="sss_gcse_mock_v1",CK="sss_gcse_checklist_v1",XK="sss_gcse_cmd_v1",DAY=86400000;
var GAPS=[0,1,3,7,14,30];
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function board(){return document.documentElement.getAttribute("data-gcse-board")||"all";}
function boardOk(bd){var b=board();if(!bd||b==="all")return true;return (" "+bd+" ").indexOf(" "+b+" ")>-1;}
function track(n,d){try{if(window.umami&&window.umami.track)window.umami.track(n,d||{});}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var live=document.createElement("div");live.className="sr-only";live.setAttribute("aria-live","polite");document.body.appendChild(live);
function say(t){live.textContent="";setTimeout(function(){live.textContent=t;},30);}
function pct(a,b){return b?Math.round(a/b*100):0;}

/* ───────── shared stores ───────── */
function journey(){var s=jget(JK,null);return s&&s.lessons?s:{v:1,lessons:{}};}
function revStore(){var r=jget(RK,null);if(!r||!r.c)r={v:1,c:{}};return r;}
function syncFromJourney(R){
  var S=journey(),now=Date.now(),added=0;
  Object.keys(S.lessons).forEach(function(u){
    var L=S.lessons[u],qs=L.qs||{};
    Object.keys(qs).forEach(function(id){
      if(R.c[id])return;
      var ok=!!qs[id].ok;R.c[id]={u:u,b:ok?2:1,d:ok?now+3*DAY:now,n:1,r:ok?1:0};added++;
    });
    Object.keys(L.fix||{}).forEach(function(id){var c=R.c[id];if(!c){R.c[id]={u:u,b:1,d:now,n:1,r:0};added++;}else if(c.d>now&&c.b>1){c.b=1;c.d=now;}});
  });
  return added;
}
function loadRev(){var R=revStore();if(syncFromJourney(R))jset(RK,R);return R;}
function answerCard(R,q,ok){
  var now=Date.now(),c=R.c[q.id]||(R.c[q.id]={u:q.u,b:1,d:now,n:0,r:0});
  c.n++;if(ok){c.r++;c.b=Math.min(5,c.b+1);c.d=now+GAPS[c.b]*DAY;}else{c.b=1;c.d=now;}
  jset(RK,R);
  /* keep the lesson's Fix it list in step */
  var S=journey(),L=S.lessons[q.u];
  if(!L){L=S.lessons[q.u]={done:{},cur:null,qs:{},fix:{},score:{},sort:{},mastery:null,total:0};}
  if(!L.fix)L.fix={};
  if(ok){if(L.fix[q.id])delete L.fix[q.id];}else{L.fix[q.id]=1;}
  jset(JK,S);
}
function dueCount(R){var now=Date.now(),n=0;Object.keys(R.c).forEach(function(k){if(R.c[k].d<=now)n++;});return n;}

/* ───────── question bank ───────── */
var BANK=null;
function getBank(cb){
  if(BANK)return cb(BANK);
  fetch("gcse-questions.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
    j.byId={};j.q.forEach(function(q){j.byId[q.id]=q;});
    j.uname={};j.units.forEach(function(u){j.uname[u.id]=u;});BANK=j;cb(j);
  }).catch(function(){var m=$("[data-tool] .jt-load");if(m)m.textContent="The question bank could not load. If you are offline, open this page once while online so it can be saved for later.";});
}
function mcqHtml(q,B,opts){
  opts=opts||{};
  var u=B.uname[q.u]||{},li=q.o.map(function(o,i){var L="ABCD"[i];
    return '<li><button type="button" data-o="'+L+'"><span class="jn-l">'+L+'</span><span>'+o+'</span></button></li>';}).join("");
  return '<div class="jn-q" data-id="'+q.id+'" data-answer="'+q.a+'">'+
    (opts.meta===false?"":'<p class="jt-qmeta">Unit '+(u.n||"")+' · '+esc(u.name||"")+(q.t?' · '+esc(q.t):"")+'</p>')+
    '<p class="jn-qt">'+q.q+'</p><ol class="jn-opts" aria-label="Answer choices">'+li+'</ol>'+
    '<p class="jn-fb"><strong class="jn-v"></strong> '+q.e+(opts.link===false?"":' <a class="jt-back" href="'+(u.file||"#")+'#'+(q.s||"s0")+'">Go to this in Unit '+(u.n||"")+' →</a>')+'</p></div>';
}
function lockOpts(box,ans,pick){
  $$(".jn-opts button",box).forEach(function(b){b.setAttribute("aria-disabled","true");if(b.getAttribute("data-o")===ans)b.classList.add("jn-ok");});
  if(pick&&pick!==ans){var p=$('.jn-opts button[data-o="'+pick+'"]',box);if(p)p.classList.add("jn-no");}
}

/* ═════════ REVISE ═════════ */
function initRevise(root){
  getBank(function(B){
    var R=loadRev(),S=journey(),sess=null;
    var ui=$(".jt-ui",root);
    function elig(q){return !q.w&&boardOk(q.b);}
    function startedUnits(){return B.units.filter(function(u){var L=S.lessons[u.id];return L&&(Object.keys(L.qs||{}).length||Object.keys(L.done||{}).length);}).map(function(u){return u.id;});}
    function pool(mode,arg){
      var now=Date.now(),out=[];
      if(mode==="due"){
        out=Object.keys(R.c).filter(function(id){return R.c[id].d<=now&&B.byId[id]&&elig(B.byId[id]);}).sort(function(a,b){return R.c[a].b-R.c[b].b||R.c[a].d-R.c[b].d;}).map(function(id){return B.byId[id];});
      }else if(mode==="quick"){
        var su=startedUnits();var all=B.q.filter(function(q){return elig(q)&&(!su.length||su.indexOf(q.u)>-1);});
        out=shuffle(all);
      }else if(mode==="unit"){
        out=shuffle(B.q.filter(function(q){return elig(q)&&q.u===arg;}));
      }else if(mode==="weak"){
        out=Object.keys(R.c).filter(function(id){var c=R.c[id];return c.n&&B.byId[id]&&elig(B.byId[id])&&c.r<c.n;}).sort(function(a,b){var x=R.c[a],y=R.c[b];return (x.r/x.n)-(y.r/y.n)||y.n-x.n;}).map(function(id){return B.byId[id];});
      }
      return out;
    }
    function stats(){
      var tot=0,rt=0,per={};
      Object.keys(R.c).forEach(function(id){var c=R.c[id];if(!B.byId[id])return;tot++;rt+=c.r;var p=per[c.u]||(per[c.u]={n:0,r:0,c:0});p.n+=c.n;p.r+=c.r;p.c++;});
      return {tot:tot,per:per};
    }
    function home(){
      R=loadRev();S=journey();
      var st=stats(),due=0,now=Date.now();
      Object.keys(R.c).forEach(function(id){if(R.c[id].d<=now&&B.byId[id]&&elig(B.byId[id]))due++;});
      var weak=pool("weak").length,started=startedUnits();
      var h='<div class="jt-stats"><div><b>'+due+'</b><span>questions due today</span></div><div><b>'+st.tot+'</b><span>questions you are tracking</span></div><div><b>'+started.length+' / '+B.units.length+'</b><span>units started</span></div></div>';
      h+='<div class="jt-panel"><h2>Choose a session</h2><p>Each session is a short run of questions. Get one right and it comes back later, after a longer gap. Get one wrong and it comes back soon, until it sticks.</p><div class="jt-row" role="group" aria-label="Session length"><span class="jt-note">How many?</span>'+
        [10,20].map(function(n){return '<button type="button" class="jt-chip" data-len="'+n+'" aria-pressed="'+(n===10?"true":"false")+'">'+n+'</button>';}).join("")+'</div><div class="jt-row">'+
        '<button type="button" class="jn-btn jn-primary" data-go="due"'+(due?"":" disabled")+'>Daily mix ('+due+' due)</button>'+
        '<button type="button" class="jn-btn" data-go="weak"'+(weak?"":" disabled")+'>My weak spots ('+weak+')</button>'+
        '<button type="button" class="jn-btn" data-go="quick">Quick mix from units I have started</button></div>'+
        (due?"":'<p class="jt-note">Nothing is due right now. Try a quick mix, or pick a unit below.</p>')+'</div>';
      h+='<div class="jt-panel"><h2>Revise one unit</h2><div class="jt-row">'+B.units.map(function(u){var p=st.per[u.id],a=p?pct(p.r,p.n):null;
        return '<button type="button" class="jt-chip" data-unit="'+u.id+'" title="'+esc(u.name)+'">'+u.n+'. '+esc(u.short||u.name)+(a==null?"":' · '+a+'%')+'</button>';}).join("")+'</div></div>';
      var per=B.units.filter(function(u){return st.per[u.id];});
      if(per.length){h+='<div class="jt-panel"><h2>How you are doing by unit</h2><p>Your right-answer rate across every time you have answered a question.</p><div class="jt-bars">'+per.map(function(u){var p=st.per[u.id],a=pct(p.r,p.n);
        return '<div class="jt-brow'+(a<60?" jt-low":"")+'"><span>'+u.n+'. '+esc(u.short||u.name)+'</span><span class="jt-b"><i style="width:'+a+'%"></i></span><b>'+a+'%</b></div>';}).join("")+'</div></div>';}
      ui.innerHTML=h;
    }
    var len=10;
    ui.addEventListener("click",function(e){
      var t=e.target.closest&&e.target.closest("button");if(!t||sess)return;
      if(t.hasAttribute("data-len")){len=+t.getAttribute("data-len");$$("[data-len]",ui).forEach(function(b){b.setAttribute("aria-pressed",b===t?"true":"false");});return;}
      if(t.hasAttribute("data-go"))run(t.getAttribute("data-go"));
      else if(t.hasAttribute("data-unit"))run("unit",t.getAttribute("data-unit"));
    });
    function run(mode,arg){
      var P=pool(mode,arg).slice(0,len);
      if(!P.length){ui.insertAdjacentHTML("afterbegin",'<p class="jt-note" role="status">No questions found for that choice yet.</p>');return;}
      sess={P:P,i:0,right:0,wrong:[],mode:mode};track("revise_start",{mode:mode,n:P.length});
      show();
    }
    function show(){
      var q=sess.P[sess.i];
      ui.innerHTML='<div class="jt-run"><p class="jt-note">Question '+(sess.i+1)+' of '+sess.P.length+'</p><div class="jt-bar"><i style="width:'+Math.round(sess.i/sess.P.length*100)+'%"></i></div>'+mcqHtml(q,B)+'<div class="jt-actions"><button type="button" class="jn-btn jn-primary jt-next" hidden>'+(sess.i===sess.P.length-1?"See my results →":"Next question →")+'</button><button type="button" class="jn-btn jt-quit">Stop here</button></div></div>';
      var box=$(".jn-q",ui),done=false;box.setAttribute("tabindex","-1");box.focus();
      $$(".jn-opts button",box).forEach(function(b){b.addEventListener("click",function(){
        if(done)return;done=true;var o=b.getAttribute("data-o"),ok=o===q.a;
        box.setAttribute("data-done",ok?"right":"wrong");box.classList.add(ok?"jn-right":"jn-wrong");lockOpts(box,q.a,o);
        var v=$(".jn-v",box);v.className="jn-v "+(ok?"ok":"no");v.textContent=ok?"Correct. ":"Not quite. The answer is "+q.a+". ";
        if(ok)sess.right++;else sess.wrong.push(q);
        answerCard(R,q,ok);say(ok?"Correct.":"Not quite. The correct answer is "+q.a+".");
        var nx=$(".jt-next",ui);nx.hidden=false;nx.focus();
      });});
      $(".jt-next",ui).addEventListener("click",function(){sess.i++;if(sess.i<sess.P.length)show();else finish();});
      $(".jt-quit",ui).addEventListener("click",function(){if(sess.i>0||done)finish(true);else{sess=null;home();}});
    }
    function finish(early){
      var n=early?(sess.i+($(".jn-q[data-done]",ui)?1:0)):sess.P.length,r=sess.right;
      track("revise_done",{mode:sess.mode,n:n,right:r});
      var h='<div class="jt-panel"><h2>Session finished</h2><div class="jt-stats"><div><b>'+r+' / '+n+'</b><span>right this time</span></div><div><b>'+sess.wrong.length+'</b><span>coming back soon</span></div></div>'+
        (r===n&&n?'<p class="jt-empty">Every one right. Those will come back after a longer gap.</p>':"")+'</div>';
      if(sess.wrong.length){h+='<div class="jt-panel"><h2>Have another look at these</h2>'+sess.wrong.map(function(q){var u=B.uname[q.u]||{};
        return '<div class="jn-q jn-wrong"><p class="jt-qmeta">Unit '+(u.n||"")+' · '+esc(u.name||"")+'</p><p class="jn-qt">'+q.q+'</p><p class="jn-fb" style="display:block"><strong class="no">The answer is '+q.a+': '+q.o["ABCD".indexOf(q.a)]+'.</strong> '+q.e+' <a class="jt-back" href="'+(u.file||"#")+'#'+(q.s||"s0")+'">Go to this in Unit '+(u.n||"")+' →</a></p></div>';}).join("")+'</div>';}
      h+='<div class="jt-actions"><button type="button" class="jn-btn jn-primary jt-again">Another session</button></div>';
      ui.innerHTML=h;sess=null;
      $(".jt-again",ui).addEventListener("click",home);
    }
    document.addEventListener("gcseboard",function(){if(!sess)home();});
    var m=$(".jt-load",root);if(m)m.remove();
    var p=new URLSearchParams(location.search).get("unit");
    home();
    if(p&&B.uname[p])run("unit",p);
  });
}

/* ═════════ MOCK PAPERS ═════════ */
var PAPERS={p1:{name:"Paper 1 mock: the body, movement and training",units:[1,2,3,4,5,6,7],mins:40},
            p2:{name:"Paper 2 mock: mind, society and well-being",units:[8,9,10,11,12,13,14],mins:40},
            all:{name:"Full mix: every unit",units:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],mins:45}};
function initMock(root){
  getBank(function(B){
    var ui=$(".jt-ui",root),ex=null,timer=null;
    function hist(){return jget(MK,[]);}
    function home(){
      clearInterval(timer);ex=null;
      var h='<div class="jt-panel"><h2>Choose a paper</h2><p>One sitting, one timer, no hints. Part A is multiple choice. Part B is short written answers and a 6-mark question that you mark yourself with the mark scheme. Questions are picked at random for your exam board, so every mock is different.</p><div class="jt-row">';
      Object.keys(PAPERS).forEach(function(k){h+='<button type="button" class="jn-btn'+(k==="p1"?" jn-primary":"")+'" data-paper="'+k+'">'+esc(PAPERS[k].name)+' ('+PAPERS[k].mins+' min)</button>';});
      h+='</div><p class="jt-note">Using questions for: <b data-boardname></b>. Change your board in the bar at the top.</p></div>';
      var H=hist();
      if(H.length){h+='<div class="jt-panel"><h2>Your last mocks</h2><ul class="jt-hist">'+H.slice(-5).reverse().map(function(x){return '<li><b>'+x.sc+' / '+x.tot+'</b> ('+pct(x.sc,x.tot)+'%) · '+esc(x.name)+' · '+esc(x.bd)+' · '+esc(x.date)+'</li>';}).join("")+'</ul></div>';}
      ui.innerHTML=h;names();
    }
    function names(){var n={all:"all three boards",aqa:"AQA",edexcel:"Edexcel",ocr:"OCR"};$$("[data-boardname]",ui).forEach(function(e){e.textContent=n[board()]||"all";});}
    document.addEventListener("gcseboard",function(){if(!ex)names();});
    ui.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-paper]");if(t&&!ex)start(t.getAttribute("data-paper"));});
    function pickMcq(units,n){
      var by={};B.q.forEach(function(q){if(q.w||!boardOk(q.b))return;var un=B.uname[q.u].n;if(units.indexOf(un)<0)return;(by[q.u]=by[q.u]||[]).push(q);});
      var ks=shuffle(Object.keys(by)),out=[],i=0;ks.forEach(function(k){by[k]=shuffle(by[k]);});
      while(out.length<n&&ks.length){var k=ks[i%ks.length];if(by[k].length)out.push(by[k].pop());else{ks.splice(i%ks.length,1);continue;}i++;}
      return out;
    }
    function pickWrit(units){
      var all=(B.w||[]).filter(function(w){return boardOk(w.b)&&units.indexOf(B.uname[w.u].n)>-1;});
      var six=shuffle(all.filter(function(w){return w.m>=6;})),short=shuffle(all.filter(function(w){return w.m<=4&&w.m>=2;}));
      var s=[],used={};
      short.forEach(function(w){if(s.length<3&&!used[w.u]){s.push(w);used[w.u]=1;}});
      short.forEach(function(w){if(s.length<3&&s.indexOf(w)<0)s.push(w);});
      return {short:s,six:six[0]||null};
    }
    function start(key){
      var P=PAPERS[key],M=pickMcq(P.units,20),W=pickWrit(P.units),total=M.length+W.short.reduce(function(a,w){return a+w.m;},0)+(W.six?W.six.m:0);
      ex={key:key,P:P,M:M,W:W,total:total,ans:{},end:Date.now()+P.mins*60000,sub:false};track("mock_start",{paper:key,board:board()});
      var h='<div class="jt-run"><div class="jt-row jt-noprint"><span class="jt-timer" role="timer" aria-label="Time left"><span aria-hidden="true">⏱</span><span id="jt-clock">'+P.mins+':00</span></span><span class="jt-note">'+total+' marks · '+esc(P.name)+'</span></div>';
      h+='<h2 class="jt-sec">PART A · MULTIPLE CHOICE · '+M.length+' MARKS</h2>';
      M.forEach(function(q,i){h+=mcqHtml(q,B,{meta:false,link:false}).replace('<p class="jn-qt">','<p class="jn-qt"><span class="jt-qn">'+(i+1)+'. </span>');});
      if(W.short.length){h+='<h2 class="jt-sec">PART B · SHORT ANSWERS</h2>';W.short.forEach(function(w,i){h+=writHtml(w,"B"+(i+1));});}
      if(W.six){h+='<h2 class="jt-sec">PART C · EXTENDED ANSWER</h2>'+writHtml(W.six,"C1");}
      h+='<div class="jt-actions"><button type="button" class="jn-btn jn-primary jt-submit">Hand in my paper</button><button type="button" class="jn-btn jt-leave">Leave without marking</button></div><div class="jt-result" tabindex="-1"></div></div>';
      ui.innerHTML=h;window.scrollTo(0,0);
      var raf=0;function later(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(window.pageYOffset>150)stickTop();});}window.addEventListener("scroll",later,{passive:true});window.addEventListener("resize",later);
      wire();tick();timer=setInterval(tick,1000);
    }
    /* keep the timer just below the site's own sticky header, whatever its height */
    function stickTop(){
      var row=$(".jt-run>.jt-row",ui);if(!row)return;
      var y=1,guard=0,x=Math.floor(window.innerWidth/2);
      while(guard++<6){
        var el=document.elementFromPoint(x,y),hit=null;
        while(el&&el!==document.body&&el!==document.documentElement){var pos=getComputedStyle(el).position;if(pos==="fixed"||pos==="sticky"){hit=el;break;}el=el.parentElement;}
        if(!hit||hit===row||row.contains(hit))break;
        var bt=Math.ceil(hit.getBoundingClientRect().bottom);if(bt<=y)break;y=bt+1;
      }
      row.style.top=Math.max(0,y-1)+"px";
    }
    function writHtml(w,tag){
      var pts=w.p.map(function(p){return '<li><label><input type="checkbox"><span>'+p+'</span></label></li>';}).join("");
      return '<div class="jn-write" data-id="'+w.id+'" data-marks="'+w.m+'"'+(w.ci>-1?' data-cap-idx="'+w.ci+'" data-cap="'+w.cap+'"':"")+'><p class="jn-qt"><span class="jt-qn">'+tag+'. </span>'+w.q+'<span class="jn-qtag">'+w.m+' mark'+(w.m===1?"":"s")+'</span></p>'+
        '<label class="sr-only" for="ta-'+w.id+'">Your answer</label><textarea class="jn-ta" id="ta-'+w.id+'" rows="5" placeholder="Write your answer here."></textarea>'+
        '<div class="jn-ms"><h4>Mark scheme: tick every point you made</h4><ul class="jn-pts">'+pts+'</ul>'+(w.ci>-1?'<p class="jn-capnote">Top-level rule: no link to a real match means a maximum of '+w.cap+' marks.</p>':"")+
        '<p class="jn-tot">You gave yourself <b>0</b> out of '+w.m+'. Be strict: would an examiner really give you the mark?</p><div class="jn-model"><h4>A good answer looks like this</h4>'+w.mo+'</div></div></div>';
    }
    function tick(){
      var s=Math.max(0,Math.round((ex.end-Date.now())/1000)),m=Math.floor(s/60),c=$("#jt-clock",ui);
      if(c)c.textContent=m+":"+(s%60<10?"0":"")+(s%60);
      var tm=$(".jt-timer",ui);if(tm)tm.classList.toggle("jt-warn",s<=300);
      if(s===300)say("Five minutes left.");
      if(s<=0&&!ex.sub)submit(true);
    }
    function wire(){
      $$(".jn-q",ui).forEach(function(box){
        $$(".jn-opts button",box).forEach(function(b){b.addEventListener("click",function(){
          if(ex.sub)return;var id=box.getAttribute("data-id");ex.ans[id]=b.getAttribute("data-o");
          $$(".jn-opts button",box).forEach(function(x){x.classList.toggle("jn-sel",x===b);x.setAttribute("aria-pressed",x===b?"true":"false");});
        });});
      });
      $(".jt-submit",ui).addEventListener("click",function(){
        var un=ex.M.filter(function(q){return !ex.ans[q.id];}).length;
        if(un&&!window.confirm(un+" multiple choice question"+(un===1?" is":"s are")+" not answered. Hand in anyway?"))return;submit(false);});
      $(".jt-leave",ui).addEventListener("click",function(){if(!window.confirm("Leave this paper without marking it? Your answers will be lost."))return;clearInterval(timer);ex=null;home();});
    }
    function wScore(box){
      var marks=+box.getAttribute("data-marks"),boxes=$$(".jn-pts input",box),n=boxes.filter(function(b){return b.checked;}).length;if(n>marks)n=marks;
      if(box.hasAttribute("data-cap-idx")){var ci=+box.getAttribute("data-cap-idx"),cap=+box.getAttribute("data-cap");if(!boxes[ci].checked&&n>cap)n=cap;}
      $(".jn-tot b",box).textContent=n;return n;
    }
    function submit(timeUp){
      ex.sub=true;clearInterval(timer);
      var R=loadRev(),right=0,per={},wrongQs=[];
      ex.M.forEach(function(q){
        var box=$('.jn-q[data-id="'+q.id+'"]',ui),pick=ex.ans[q.id],ok=pick===q.a,p=per[q.u]||(per[q.u]={n:0,r:0});p.n++;
        $$(".jn-opts button",box).forEach(function(b){b.classList.remove("jn-sel");});
        box.setAttribute("data-done",ok?"right":"wrong");box.classList.add(ok?"jn-right":"jn-wrong");lockOpts(box,q.a,pick);
        var v=$(".jn-v",box);v.className="jn-v "+(ok?"ok":"no");v.textContent=ok?"Correct. ":(pick?"Not quite. ":"Not answered. ")+"The answer is "+q.a+". ";
        if(ok){right++;p.r++;}else wrongQs.push(q);
        answerCard(R,q,ok);
      });
      var ws=$$(".jn-write",ui);
      ws.forEach(function(w){$(".jn-ms",w).classList.add("jn-open");$$(".jn-pts input",w).forEach(function(b){b.addEventListener("change",function(){wScore(w);paintTotal();});});$(".jn-ta",w).setAttribute("readonly","readonly");});
      $$(".jt-actions",ui).forEach(function(a){a.style.display="none";});
      function wTotal(){var t=0;ws.forEach(function(w){t+=wScore(w);});return t;}
      var entry={name:ex.P.name,bd:({all:"All boards",aqa:"AQA",edexcel:"Edexcel",ocr:"OCR"})[board()],date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short"}),sc:0,tot:ex.total};
      function paintTotal(){
        var wm=wTotal(),tot=right+wm;entry.sc=tot;
        var H=hist();if(ex.hi==null){H.push(entry);ex.hi=H.length-1;}else H[ex.hi]=entry;jset(MK,H.slice(-30));ex.hi=Math.min(ex.hi,H.length-1);
        var out=$(".jt-result",ui);
        var bars=Object.keys(per).map(function(u){var a=pct(per[u].r,per[u].n);return '<div class="jt-brow'+(a<60?" jt-low":"")+'"><span>Unit '+B.uname[u].n+'. '+esc(B.uname[u].short||B.uname[u].name)+'</span><span class="jt-b"><i style="width:'+a+'%"></i></span><b>'+per[u].r+'/'+per[u].n+'</b></div>';}).join("");
        out.innerHTML='<div class="jt-panel"><h2>'+(timeUp?"Time is up. ":"")+'Your result</h2><div class="jt-stats"><div><b>'+tot+' / '+ex.total+'</b><span>total ('+pct(tot,ex.total)+'%)</span></div><div><b>'+right+' / '+ex.M.length+'</b><span>Part A, multiple choice</span></div><div><b>'+wm+' / '+(ex.total-ex.M.length)+'</b><span>Parts B and C, your own marking</span></div></div>'+
          '<p>Scroll up to see every answer explained. Tick the mark scheme points in Parts B and C and this total will update.</p>'+(bars?'<h3>Part A by unit</h3><div class="jt-bars">'+bars+'</div>':"")+
          (wrongQs.length?'<p class="jt-note">'+wrongQs.length+' question'+(wrongQs.length===1?"":"s")+' you missed have been added to your Revise list and each unit\'s Fix it list.</p>':"")+
          '<div class="jt-actions"><button type="button" class="jn-btn jn-primary jt-newmock">Try another mock</button><a class="jn-btn" href="gcse-revise.html">Go to Revise</a></div></div>';
        var nm=$(".jt-newmock",out);if(nm)nm.onclick=home;
      }
      paintTotal();track("mock_done",{paper:ex.key,board:board(),score:right,of:ex.M.length});
      var r=$(".jt-result",ui);if(r){r.scrollIntoView({behavior:"smooth",block:"start"});r.focus({preventScroll:true});}
    }
    var m=$(".jt-load",root);if(m)m.remove();
    home();
  });
}

/* ═════════ LABEL IT ═════════ */
function initLabel(root){
  var secs=$$(".jt-labsec",root),chips=$$("[data-lab]",root);
  function showSec(id){secs.forEach(function(s){s.hidden=s.getAttribute("data-id")!==id;if(!s.hidden&&s._upd)s._upd();});chips.forEach(function(c){c.setAttribute("aria-pressed",c.getAttribute("data-lab")===id?"true":"false");});}
  chips.forEach(function(c){c.addEventListener("click",function(){showSec(c.getAttribute("data-lab"));track("label_open",{d:c.getAttribute("data-lab")});});});
  secs.forEach(function(sec){
    var parts=$$(".jt-part",sec),bank=$$(".jt-bank span",sec),score=$(".jt-score",sec),tries={},rightN=0;
    function visible(p){return p.offsetParent!==null;}
    function upd(){
      var vis=parts.filter(visible),d=vis.filter(function(p){return p.classList.contains("jt-right");}).length,first=vis.filter(function(p){return p.classList.contains("jt-right")&&!tries[p.getAttribute("data-n")];}).length;
      score.textContent=d===vis.length&&vis.length?("All "+vis.length+" labelled. "+first+" right first time."):(d+" of "+vis.length+" labelled.");
      bank.forEach(function(b){var used=vis.some(function(p){return p.classList.contains("jt-right")&&p.getAttribute("data-name")===b.textContent;});b.classList.toggle("jt-used",used);});
      if(d===vis.length&&vis.length&&!sec._done){sec._done=1;track("label_done",{d:sec.getAttribute("data-id"),first:first,of:vis.length});}
    }
    sec._upd=upd;
    function good(p){var n=p.getAttribute("data-n");p.classList.remove("jt-wrongnow");p.classList.add("jt-right");var s=$("select",p);s.disabled=true;
      var c=$('[data-badge="'+n+'"] circle',sec);if(c){c.setAttribute("fill","#047857");c.setAttribute("stroke","#34D399");}}
    parts.forEach(function(p,pi){
      var sel=$("select",p),n=p.getAttribute("data-n"),want=p.getAttribute("data-name"),pending=false;
      function commit(){
        pending=false;
        if(!sel.value||sel.disabled)return;
        if(sel.value===want){good(p);say("Right. "+want+".");upd();
          var nx=parts.slice(pi+1).concat(parts.slice(0,pi)).filter(function(q){return visible(q)&&!q.classList.contains("jt-right");})[0];
          if(nx){var ns=$("select",nx);if(ns)ns.focus();}}
        else{tries[n]=(tries[n]||0)+1;p.classList.add("jt-wrongnow");say("Not that one. Try again.");
          setTimeout(function(){if(!p.classList.contains("jt-right")){sel.value="";p.classList.remove("jt-wrongnow");}},900);}
      }
      /* arrow keys change the value of a closed select one option at a time: wait for Enter or leaving the box */
      sel.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="ArrowUp")pending=true;else if(e.key==="Enter"&&sel.value){e.preventDefault();commit();}});
      sel.addEventListener("blur",function(){if(pending)commit();});
      sel.addEventListener("change",function(){if(!pending)commit();});
    });
    $$(".jt-pin",sec).forEach(function(pin){pin.addEventListener("click",function(){
      var p=$('.jt-part[data-n="'+pin.getAttribute("data-n")+'"] select',sec);if(p){p.focus();}
      $$(".jt-pin",sec).forEach(function(x){x.classList.toggle("jt-cur",x===pin);});});});
    var rv=$(".jt-reveal",sec),rs=$(".jt-reset",sec);
    rv.addEventListener("click",function(){parts.forEach(function(p){if(!visible(p)||p.classList.contains("jt-right"))return;var s=$("select",p);s.value=p.getAttribute("data-name");good(p);tries[p.getAttribute("data-n")]=(tries[p.getAttribute("data-n")]||0)+1;});upd();});
    rs.addEventListener("click",function(){parts.forEach(function(p){var s=$("select",p);s.disabled=false;s.value="";p.classList.remove("jt-right","jt-wrongnow");
      var c=$('[data-badge="'+p.getAttribute("data-n")+'"] circle',sec);if(c){c.setAttribute("fill","#0E0A24");c.setAttribute("stroke","#FDE047");}});tries={};sec._done=0;upd();say("Reset.");});
    document.addEventListener("gcseboard",function(){if(!sec.hidden)upd();});
  });
  var first=new URLSearchParams(location.search).get("d");
  showSec(first&&chips.some(function(c){return c.getAttribute("data-lab")===first;})?first:chips[0].getAttribute("data-lab"));
}

/* ═════════ COMMAND WORDS ═════════ */
function initCommands(root){
  var D=JSON.parse($("#jt-cmd-data",root).textContent),X=jget(XK,{}),ui=$(".jt-drill",root);
  function drill(kind){
    var items=shuffle(D[kind]).slice(0,10),i=0,right=0,wrong=[];
    function show(){
      var it=items[i];
      ui.innerHTML='<div class="jt-run"><p class="jt-note">Question '+(i+1)+' of '+items.length+'</p><div class="jt-bar"><i style="width:'+Math.round(i/items.length*100)+'%"></i></div>'+
        '<div class="jn-q" data-answer="'+it.a+'"><p class="jn-qt">'+it.q+'</p><ol class="jn-opts" aria-label="Choices">'+it.o.map(function(o,k){var L="ABCD"[k];return '<li><button type="button" data-o="'+L+'"><span class="jn-l">'+L+'</span><span>'+o+'</span></button></li>';}).join("")+'</ol><p class="jn-fb"><strong class="jn-v"></strong> '+it.e+'</p></div>'+
        '<div class="jt-actions"><button type="button" class="jn-btn jn-primary jt-next" hidden>'+(i===items.length-1?"See my score →":"Next →")+'</button></div></div>';
      var box=$(".jn-q",ui),done=false;box.setAttribute("tabindex","-1");box.focus();
      $$(".jn-opts button",box).forEach(function(b){b.addEventListener("click",function(){if(done)return;done=true;var o=b.getAttribute("data-o"),ok=o===it.a;
        box.setAttribute("data-done",ok?"right":"wrong");box.classList.add(ok?"jn-right":"jn-wrong");lockOpts(box,it.a,o);
        var v=$(".jn-v",box);v.className="jn-v "+(ok?"ok":"no");v.textContent=ok?"Correct. ":"Not quite. ";if(ok)right++;else wrong.push(it);
        say(ok?"Correct.":"Not quite.");var nx=$(".jt-next",ui);nx.hidden=false;nx.focus();});});
      $(".jt-next",ui).addEventListener("click",function(){i++;if(i<items.length)show();else end();});
    }
    function end(){
      var best=Math.max(X[kind]||0,right);X[kind]=best;jset(XK,X);track("cmd_done",{kind:kind,right:right,of:items.length});
      ui.innerHTML='<div class="jt-panel"><h2>Score: '+right+' / '+items.length+'</h2><p>'+(right>=items.length-1?"Excellent. You can tell these apart.":right>=items.length*0.7?"Good. Read the explanations for the ones you missed, then try again.":"Keep going. Re-read the command word cards above, then have another go.")+'</p><p class="jt-note">Your best on this drill: '+best+' / '+items.length+'</p></div>'+
        '<div class="jt-actions"><button type="button" class="jn-btn jn-primary" data-d="'+kind+'">Again with new questions</button><button type="button" class="jn-btn" data-d="'+(kind==="which"?"level":"which")+'">Try the other drill</button></div>';
    }
    show();
  }
  root.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-d]");if(!t)return;drill(t.getAttribute("data-d"));var r=$(".jt-drill",root);if(r)r.scrollIntoView({behavior:"smooth",block:"start"});});
  var b1=$('[data-d="which"] .jt-best',root),b2=$('[data-d="level"] .jt-best',root);
  if(b1&&X.which)b1.textContent=" · best "+X.which+"/10";if(b2&&X.level)b2.textContent=" · best "+X.level+"/10";
}

/* ═════════ SPEC CHECKLIST ═════════ */
function initChecklist(root){
  var C=jget(CK,{}),names=["Not yet","Shaky","Secure"];
  function paint(btn){var s=C[btn.getAttribute("data-id")]||0;btn.setAttribute("data-s",s);btn.textContent=names[s];btn.setAttribute("aria-label",names[s]+". Change confidence for: "+btn.getAttribute("data-t"));}
  $$(".jt-rag",root).forEach(function(b){paint(b);b.addEventListener("click",function(){var id=b.getAttribute("data-id"),s=((C[id]||0)+1)%3;if(s)C[id]=s;else delete C[id];jset(CK,C);paint(b);sum();say(b.getAttribute("data-t")+": "+names[s]);});});
  function vis(e){return e.offsetParent!==null;}
  function sum(){
    var all=$$(".jt-rag",root).filter(vis),sec=all.filter(function(b){return +b.getAttribute("data-s")===2;}).length,sh=all.filter(function(b){return +b.getAttribute("data-s")===1;}).length;
    var o=$(".jt-cksum",root);if(o)o.innerHTML='<div><b>'+sec+' / '+all.length+'</b><span>secure ('+pct(sec,all.length)+'%)</span></div><div><b>'+sh+'</b><span>shaky: revise these next</span></div><div><b>'+(all.length-sec-sh)+'</b><span>not yet rated</span></div>';
    $$(".jt-ckunit",root).forEach(function(u){var bs=$$(".jt-rag",u).filter(vis),s2=bs.filter(function(b){return +b.getAttribute("data-s")===2;}).length,c=$(".jt-ckn",u);if(c)c.textContent=bs.length?(s2+" / "+bs.length+" secure"):"";u.style.display=bs.length?"":"none";});
  }
  document.addEventListener("gcseboard",sum);sum();
  var rs=$(".jt-ckreset",root);if(rs)rs.addEventListener("click",function(){if(window.confirm("Clear every rating on this checklist?")){C={};jset(CK,C);$$(".jt-rag",root).forEach(paint);sum();}});
}

/* ═════════ TOOLS HOME, MAP STRIP, SHEET ═════════ */
function fillStats(){
  var R=loadRev(),S=journey(),due=dueCount(R),tracked=Object.keys(R.c).length;
  $$("[data-stat='due']").forEach(function(e){e.textContent=due?(due+" question"+(due===1?"":"s")+" due today"):(tracked?"Nothing due today":"Start after your first unit");});
  var M=jget(MK,[]);$$("[data-stat='mock']").forEach(function(e){e.textContent=M.length?("Last mock: "+M[M.length-1].sc+" / "+M[M.length-1].tot):"Not tried yet";});
  var C=jget(CK,{}),nC=Object.keys(C).filter(function(k){return C[k]===2;}).length;
  $$("[data-stat='check']").forEach(function(e){e.textContent=nC?(nC+" topics secure"):"Nothing rated yet";});
  var units=Object.keys(S.lessons),fin=0,ms=[],fixN=0,ans=0;
  units.forEach(function(u){var L=S.lessons[u];if(L.mastery!=null)ms.push(L.mastery);fixN+=Object.keys(L.fix||{}).length;ans+=Object.keys(L.qs||{}).length;});
  var map=$("[data-jn-map]");
  if(map){$$("[data-unit]",map).forEach(function(u){if(u.classList.contains("jn-mastered"))fin++;});}
  var ring=$(".jt-ring");
  if(ring){
    var avg=ms.length?Math.round(ms.reduce(function(a,b){return a+b;},0)/ms.length):null;
    ring.innerHTML='<div><b>'+fin+' / 15</b><span>units finished</span></div><div><b>'+(avg==null?"–":avg+"%")+'</b><span>average unit check</span></div><div><b>'+ans+'</b><span>questions answered</span></div><div><b>'+fixN+'</b><span>still to fix</span></div>';
    var low=null;units.forEach(function(u){var L=S.lessons[u];if(L.mastery!=null&&L.mastery<70&&(!low||L.mastery<low.m))low={u:u,m:L.mastery};});
    var lw=$(".jt-low");if(lw){if(low){var n=low.u.replace("u","");lw.hidden=false;lw.innerHTML='Your lowest unit check is <b>Unit '+n+' ('+low.m+'%)</b>. <a href="gcse-revise.html?unit='+low.u+'">Revise it now →</a>';}else lw.hidden=true;}
  }
}
function initSheet(root){
  var b=$(".jt-print",root);if(b)b.addEventListener("click",function(){track("sheet_print",{u:root.getAttribute("data-unit")});window.print();});
}

var tool=$("[data-tool]");
if(tool){
  var t=tool.getAttribute("data-tool");track("tool_open",{tool:t});
  if(t==="revise")initRevise(tool);
  else if(t==="mock")initMock(tool);
  else if(t==="label")initLabel(tool);
  else if(t==="commands")initCommands(tool);
  else if(t==="checklist")initChecklist(tool);
  else if(t==="sheet")initSheet(tool);
}
fillStats();
})();
