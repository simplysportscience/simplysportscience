/* Simply Sport Science: GCSE PE learning journey engine.
   Lesson pages (data-jn-lesson) become a one-step-at-a-time stepper with instant-feedback questions,
   a Fix it list, self-marked written answers and glossary pop-ups.
   The map page (data-jn-map) shows progress for each unit and the next step to take.
   Everything is stored in this browser only (localStorage key sss_gcse_journey_v1). No accounts. */
(function(){
"use strict";
var KEY="sss_gcse_journey_v1";
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));return s&&s.lessons?s:{v:1,lessons:{}};}catch(e){return{v:1,lessons:{}};}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function track(n,d){try{if(window.umami&&window.umami.track)window.umami.track(n,d);}catch(e){}}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function lesson(S,id){var L=S.lessons[id];if(!L){L=S.lessons[id]={done:{},cur:null,qs:{},fix:{},score:{},sort:{},mastery:null,total:0};}
  ["done","qs","fix","score","sort"].forEach(function(k){if(!L[k])L[k]={};});return L;}
var live=document.createElement("div");live.className="sr-only";live.setAttribute("aria-live","polite");document.body.appendChild(live);

/* ───────── Glossary pop-up ───────── */
var pop=null,popFor=null;
var hideT=null;
function hidePop(){clearTimeout(hideT);if(pop){pop.hidden=true;if(popFor)popFor.removeAttribute("aria-describedby");popFor=null;}}
function hideSoon(){clearTimeout(hideT);hideT=setTimeout(hidePop,300);}
function showPop(a){
  clearTimeout(hideT);
  if(!pop){pop=document.createElement("div");pop.className="jn-pop";pop.id="jn-pop";pop.addEventListener("mouseenter",function(){clearTimeout(hideT);});pop.addEventListener("mouseleave",hideSoon);document.body.appendChild(pop);}
  var def=a.getAttribute("data-def")||"";
  pop.innerHTML="<b>"+esc(a.textContent)+"</b>"+esc(def)+'<br><a href="'+esc(a.getAttribute("href"))+'" target="_blank" rel="noopener">Open the full A–Z entry ↗</a>';
  pop.hidden=false;popFor=a;
  var r=a.getBoundingClientRect(),sx=window.pageXOffset,sy=window.pageYOffset,w=Math.min(300,document.documentElement.clientWidth-24);
  pop.style.maxWidth=w+"px";
  var left=Math.max(12,Math.min(r.left+sx,sx+document.documentElement.clientWidth-w-12));
  pop.style.left=left+"px";
  var top=r.bottom+sy+8;pop.style.top=top+"px";
  var ph=pop.offsetHeight;
  if(r.bottom+ph+16>window.innerHeight&&r.top>ph+16)pop.style.top=(r.top+sy-ph-8)+"px";
  a.setAttribute("aria-describedby","jn-pop");
}
var touch=window.matchMedia&&window.matchMedia("(hover: none)").matches;
document.addEventListener("pointerdown",function(e){touch=e.pointerType!=="mouse";},true);
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a.jn-term");
  if(a){
    if(touch&&popFor!==a){e.preventDefault();showPop(a);return;}
    hidePop();return;
  }
  if(pop&&!pop.hidden&&!(e.target.closest&&e.target.closest(".jn-pop")))hidePop();
});
document.addEventListener("mouseover",function(e){var a=e.target.closest&&e.target.closest("a.jn-term");if(a&&!touch)showPop(a);});
document.addEventListener("mouseout",function(e){var a=e.target.closest&&e.target.closest("a.jn-term");if(a&&!touch&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".jn-pop")))hideSoon();});
document.addEventListener("focusin",function(e){var a=e.target.closest&&e.target.closest("a.jn-term");if(a&&!touch)showPop(a);});
document.addEventListener("focusout",function(e){var a=e.target.closest&&e.target.closest("a.jn-term");if(a&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".jn-pop")))hidePop();});
document.addEventListener("keydown",function(e){if(e.key==="Escape")hidePop();});
window.addEventListener("scroll",function(){if(touch)hidePop();},{passive:true});

/* ───────── Lesson page ───────── */
var page=$("[data-jn-lesson]");
if(page){
  document.documentElement.classList.add("jn-js");
  var LID=page.getAttribute("data-jn-lesson");
  var S=load(),L=lesson(S,LID);
  var steps=$$(".jn-step",page),cur=0;
  var fill=$(".jn-prog-fill"),ptext=$(".jn-prog-text .jn-pt"),pleft=$(".jn-prog-text .jn-pl"),menu=$(".jn-menu"),menuBtn=$(".jn-menu-btn");
  var mins=steps.map(function(s){return +s.getAttribute("data-min")||0;});
  var bar=$(".jn-bar"),navEl=$("nav"),bbEl=$(".board-bar");
  function stickTop(){var t=(navEl?navEl.offsetHeight:0)+(bbEl?bbEl.offsetHeight:0);if(bar&&t)bar.style.top=(t-1)+"px";}
  stickTop();window.addEventListener("resize",stickTop);window.addEventListener("load",stickTop);
  function offs(){return (bar?bar.offsetHeight:0)+(bar&&bar.style.top?parseInt(bar.style.top,10):0)+12;}

  /* menu */
  var ol=document.createElement("ol");
  steps.forEach(function(s,i){
    var li=document.createElement("li"),b=document.createElement("button");b.type="button";
    b.innerHTML='<span class="jn-dot" aria-hidden="true">'+(i+1)+'</span><span>'+esc(s.getAttribute("data-title"))+"</span>";
    b.addEventListener("click",function(){go(i,true);menu.classList.remove("jn-open");menuBtn.setAttribute("aria-expanded","false");});
    li.appendChild(b);ol.appendChild(li);
  });
  menu.appendChild(ol);
  function closeMenu(){menu.classList.remove("jn-open");menuBtn.setAttribute("aria-expanded","false");}
  menuBtn.addEventListener("click",function(){var o=menu.classList.toggle("jn-open");menuBtn.setAttribute("aria-expanded",o?"true":"false");});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.classList.contains("jn-open")){closeMenu();menuBtn.focus();}});
  document.addEventListener("click",function(e){if(menu.classList.contains("jn-open")&&!(e.target.closest&&e.target.closest(".jn-bar")))closeMenu();});

  function paint(){
    var done=steps.filter(function(s){return L.done[s.id];}).length;
    fill.style.width=Math.round(done/steps.length*100)+"%";
    ptext.textContent="Step "+(cur+1)+" of "+steps.length+" · "+done+" finished";
    var left=0;for(var i=cur;i<steps.length;i++)if(!L.done[steps[i].id])left+=mins[i];
    pleft.textContent=left?("about "+left+" min left"):"all done";
    $$("button",ol).forEach(function(b,i){
      var d=$(".jn-dot",b);d.className="jn-dot"+(L.done[steps[i].id]?" jn-done":"");d.textContent=L.done[steps[i].id]?"✓":(i+1);
      if(i===cur)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
    });
  }
  function go(i,focus){
    if(i<0||i>=steps.length)return;
    cur=i;
    steps.forEach(function(s,k){s.classList.toggle("jn-current",k===i);});
    L.cur=steps[i].id;save(S);
    if(steps[i].hasAttribute("data-fix"))buildFix(steps[i]);
    if(steps[i].hasAttribute("data-wrap"))buildWrap(steps[i]);
    paint();
    if(focus){try{history.replaceState(null,"","#"+steps[i].id);}catch(e){}
      var h=$("h2",steps[i]);if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}
      var top=steps[i].getBoundingClientRect().top+window.pageYOffset-offs();window.scrollTo(0,Math.max(0,top));
      live.textContent="Step "+(i+1)+" of "+steps.length+": "+steps[i].getAttribute("data-title");}
  }
  /* footers */
  steps.forEach(function(s,i){
    var f=document.createElement("div");f.className="jn-foot";
    var back=document.createElement("button");back.type="button";back.className="jn-btn";back.textContent="← Back";back.disabled=i===0;
    back.addEventListener("click",function(){go(i-1,true);});
    var nxt=document.createElement(i===steps.length-1?"a":"button");nxt.className="jn-btn jn-primary";
    if(i===steps.length-1){nxt.href=page.getAttribute("data-next-href")||"gcse-pe-journey.html";nxt.textContent=page.getAttribute("data-next-label")||"Back to the course map →";
      nxt.addEventListener("click",function(){if(!L.done[s.id]){track("jn_step_done",{unit:LID,step:s.id});track("jn_unit_done",{unit:LID});}L.done[s.id]=1;save(S);});}
    else{nxt.type="button";nxt.textContent="Finish this step and continue →";
      nxt.addEventListener("click",function(){if(!L.done[s.id])track("jn_step_done",{unit:LID,step:s.id});L.done[s.id]=1;save(S);go(i+1,true);});}
    f.appendChild(back);f.appendChild(nxt);s.appendChild(f);
  });

  /* ── multiple choice ── */
  function lockBtn(b){b.setAttribute("aria-disabled","true");}
  function isLocked(b){return b.getAttribute("aria-disabled")==="true";}
  function setupQ(q,fixMode){
    var id=q.getAttribute("data-id"),ans=q.getAttribute("data-answer"),warm=q.hasAttribute("data-warm"),fb=$(".jn-fb",q);
    var btns=$$(".jn-opts button",q);
    function verdict(ok,text){if(fb){fb.querySelectorAll("strong.jn-v").forEach(function(n){n.remove();});fb.insertAdjacentHTML("afterbegin",'<strong class="'+(ok?"ok":"no")+' jn-v">'+text+"</strong>");}}
    function apply(o){
      var ok=o===ans;
      q.setAttribute("data-done",ok?"right":"wrong");q.classList.add(ok?"jn-right":"jn-wrong");
      btns.forEach(function(b){lockBtn(b);if(b.getAttribute("data-o")===ans)b.classList.add("jn-ok");});
      if(!ok){var pick=btns.filter(function(b){return b.getAttribute("data-o")===o;})[0];if(pick)pick.classList.add("jn-no");}
      verdict(ok,ok?(fixMode?"Fixed. ":"Correct. "):"Not quite. The answer is "+esc(ans)+". ");
      return ok;
    }
    var st=fixMode?null:L.qs[id];
    if(st){apply(st.o);}
    btns.forEach(function(b){b.addEventListener("click",function(){
      if(q.getAttribute("data-done")||isLocked(b))return;
      var o=b.getAttribute("data-o");
      if(fixMode){
        if(o!==ans){b.classList.add("jn-no");lockBtn(b);q.classList.add("jn-wrong");verdict(false,"Not yet. Have another go. ");if(fb)fb.style.display="block";live.textContent="Not yet. Have another go.";return;}
        q.classList.remove("jn-wrong");apply(o);if(fb)fb.style.display="";delete L.fix[id];save(S);live.textContent="Fixed.";
        var left=$$(".jn-q",q.parentNode).filter(function(x){return x.getAttribute("data-done")!=="right";}).length;
        if(!left){var holder=q.parentNode;if(!$(".jn-empty",holder))holder.insertAdjacentHTML("beforeend",'<p class="jn-empty">That is the lot. Every question you missed is now fixed.</p>');}
        return;}
      var ok=apply(o);
      L.qs[id]={o:o,ok:ok};if(!warm)track("jn_q",{id:id,ok:ok?1:0});
      if(!warm){if(ok)delete L.fix[id];else L.fix[id]=1;}
      save(S);live.textContent=ok?"Correct.":"Not quite. The correct answer is "+ans+".";
      scoreCheck();
    });});
  }
  $$(".jn-q",page).forEach(function(q){if(!q.closest("[data-fix]"))setupQ(q,false);});
  function scoreCheck(){
    var qs=$$(".jn-q[data-check]",page);
    if(!qs.length)return;
    var right=0,done=0;
    qs.forEach(function(q){var st=L.qs[q.getAttribute("data-id")];if(st){done++;if(st.ok)right++;}});
    var out=$(".jn-checkscore",page);
    if(out)out.textContent=done?("Unit check: "+right+" right first time out of "+done+" answered ("+qs.length+" questions).") : ("Unit check: "+qs.length+" questions, marked straight away.");
    if(done===qs.length){var pm=L.mastery;L.mastery=Math.round(right/qs.length*100);L.total=qs.length;save(S);if(pm!==L.mastery)track("jn_mastery",{unit:LID,pct:L.mastery});}
  }
  scoreCheck();
  /* retake the unit check */
  var rt=$(".jn-retake",page);
  if(rt)rt.addEventListener("click",function(){
    $$(".jn-q[data-check]",page).forEach(function(q){
      var id=q.getAttribute("data-id");delete L.qs[id];delete L.fix[id];
      q.removeAttribute("data-done");q.classList.remove("jn-right","jn-wrong");
      $$(".jn-opts button",q).forEach(function(b){b.removeAttribute("aria-disabled");b.classList.remove("jn-ok","jn-no");});
      var f=$(".jn-fb",q);if(f)f.querySelectorAll("strong.jn-v").forEach(function(n){n.remove();});
    });
    L.mastery=null;save(S);scoreCheck();live.textContent="Unit check reset. Have another go.";
    var first=$(".jn-q[data-check]",page);if(first){var y=first.getBoundingClientRect().top+window.pageYOffset-offs();window.scrollTo(0,Math.max(0,y));}
  });

  /* ── sort / match ── */
  $$(".jn-sort",page).forEach(function(box){
    var id=box.getAttribute("data-id"),cats=box.getAttribute("data-cats").split("|"),rows=$$(".jn-row",box),total=rows.length,mist=0;
    var saved=L.sort[id]||{};var solved=saved.d||[],mistRows=saved.m||[];
    var score=$(".jn-sort-score",box);
    function persist(){var d=[],m=[];rows.forEach(function(r,i){if(r.classList.contains("jn-done"))d.push(i);if(r._mist)m.push(i);});L.sort[id]={d:d,m:m,n:total-m.length,t:total};save(S);}
    function upd(){var d=rows.filter(function(r){return r.classList.contains("jn-done");}).length;
      mist=rows.filter(function(r){return r._mist;}).length;
      score.textContent=d===total?("Sorted. "+(total-mist)+" of "+total+" right first time."):(d+" of "+total+" sorted.");}
    rows.forEach(function(r,ri){
      var want=+r.getAttribute("data-cat"),cb=document.createElement("div");cb.className="jn-cats";cb.setAttribute("role","group");cb.setAttribute("aria-label","Choose a category");
      r._mist=mistRows.indexOf(ri)>-1;
      var btnsR=[];
      cats.forEach(function(c,ci){var b=document.createElement("button");b.type="button";b.className="jn-cat-btn";b.textContent=c;btnsR.push(b);
        b.addEventListener("click",function(){
          if(r.classList.contains("jn-done")||isLocked(b))return;
          if(ci===want){b.classList.add("jn-ok");r.classList.add("jn-done");btnsR.forEach(lockBtn);live.textContent="Right.";persist();upd();}
          else{b.classList.add("jn-no");lockBtn(b);r._mist=true;live.textContent="Not that one. Try again.";persist();upd();}
        });cb.appendChild(b);});
      r.appendChild(cb);
      if(solved.indexOf(ri)>-1){r.classList.add("jn-done");btnsR.forEach(lockBtn);btnsR[want].classList.add("jn-ok");}
    });
    upd();
  });

  /* ── written answers ── */
  $$(".jn-write",page).forEach(function(w){
    var id=w.getAttribute("data-id"),marks=+w.getAttribute("data-marks")||0,ms=$(".jn-ms",w),btn=$(".jn-reveal",w),ta=$(".jn-ta",w);
    var capIdx=w.hasAttribute("data-cap-idx")?+w.getAttribute("data-cap-idx"):-1,cap=+w.getAttribute("data-cap")||marks;
    var boxes=$$(".jn-pts input",w),tot=$(".jn-tot b",w),note=$(".jn-capnote",w);
    var W=L.wr||(L.wr={}),sv=W[id]||{t:"",c:[],o:0};
    function count(){var n=boxes.filter(function(b){return b.checked;}).length;if(n>marks)n=marks;
      if(capIdx>-1&&!boxes[capIdx].checked&&n>cap)n=cap;return n;}
    var wt=null;function persist(){var n=count();tot.textContent=n;clearTimeout(wt);wt=setTimeout(function(){track("jn_write",{id:id,got:n,of:marks});},1500);L.score[id]=[n,marks];W[id]={t:ta.value,c:boxes.map(function(b,i){return b.checked?i:-1;}).filter(function(i){return i>-1;}),o:ms.classList.contains("jn-open")?1:0};save(S);}
    function setOpen(o){ms.classList.toggle("jn-open",o);btn.textContent=o?"Hide the mark scheme":"Show the mark scheme and mark yourself";btn.setAttribute("aria-expanded",o?"true":"false");}
    ta.value=sv.t||"";boxes.forEach(function(b,i){b.checked=(sv.c||[]).indexOf(i)>-1;});
    if(sv.o){setOpen(true);tot.textContent=count();}
    boxes.forEach(function(b){b.addEventListener("change",persist);});
    ta.addEventListener("input",function(){W[id]=W[id]||{c:[],o:0};W[id].t=ta.value;save(S);});
    btn.addEventListener("click",function(){setOpen(!ms.classList.contains("jn-open"));persist();});
  });

  /* ── Fix it ── */
  function boardOk(q){
    var bd=q.getAttribute("data-board"),cur=document.documentElement.getAttribute("data-gcse-board");
    if(!bd||!cur||cur==="all")return true;return (" "+bd+" ").indexOf(" "+cur+" ")>-1;}
  function qById(id){return $$(".jn-q",page).filter(function(q){return q.getAttribute("data-id")===id&&!q.closest("[data-fix]");})[0];}
  function buildFix(box){
    var holder=$(".jn-fixlist",box);holder.innerHTML="";
    var ids=Object.keys(L.fix).filter(function(id){var s=qById(id);return s&&boardOk(s);});
    if(!ids.length){holder.innerHTML='<p class="jn-empty">'+(Object.keys(L.fix).length?"Nothing to fix for your exam board.":"Nothing to fix. You have not got any questions wrong so far.")+"</p>";return;}
    holder.insertAdjacentHTML("beforeend","<p>"+ids.length+(ids.length===1?" question to fix.":" questions to fix.")+" Read the question again, think, and have another go.</p>");
    ids.forEach(function(id){var src=qById(id);var c=src.cloneNode(true);
      c.removeAttribute("data-done");c.removeAttribute("data-check");c.removeAttribute("data-warm");c.className="jn-q";
      $$("button",c).forEach(function(b){b.removeAttribute("aria-disabled");b.className="";});
      var f=$(".jn-fb",c);if(f)f.querySelectorAll("strong.jn-v").forEach(function(n){n.remove();});
      holder.appendChild(c);setupQ(c,true);});
  }
  document.addEventListener("gcseboard",function(){var fx=$("[data-fix]",page);if(fx&&fx.classList.contains("jn-current")){buildFix(fx);}});
  /* ── wrap-up ── */
  function buildWrap(box){
    var h=$(".jn-wrapstats",box);if(!h)return;
    var qsAll=$$(".jn-q",page).filter(function(q){return !q.closest("[data-fix]")&&!q.hasAttribute("data-warm");});
    var r=0,d=0;qsAll.forEach(function(q){var st=L.qs[q.getAttribute("data-id")];if(st){d++;if(st.ok)r++;}});
    var sc=0,sm=0;Object.keys(L.score).forEach(function(k){sc+=L.score[k][0];sm+=L.score[k][1];});
    var fixN=Object.keys(L.fix).length;
    var m=L.mastery;
    var msg=m==null?"Finish the unit check to see your mastery score.":(m>=70?"You have hit the 70% mastery mark. Move on, and come back to this unit in a week to check it has stuck.":"You are under 70% on the unit check. Do the Fix it step, read the steps you found hardest, then retry the unit check before you move on.");
    h.innerHTML='<div class="jn-summary"><div class="jn-sum"><b>'+(d?r+" / "+d:"–")+'</b><span>questions right first time</span></div><div class="jn-sum"><b>'+(m==null?"–":m+"%")+'</b><span>unit check score</span></div><div class="jn-sum"><b>'+(sm?sc+" / "+sm:"–")+'</b><span>written marks you gave yourself</span></div><div class="jn-sum"><b>'+fixN+'</b><span>still to fix</span></div></div><p>'+esc(msg)+"</p>";
  }
  /* start */
  var start=0,hash=(location.hash||"").replace("#","");
  var hi=steps.map(function(s){return s.id;}).indexOf(hash);
  if(hi>-1)start=hi;
  else if(L.cur){var ci=steps.map(function(s){return s.id;}).indexOf(L.cur);if(ci>-1)start=ci;}
  go(start,false);
  var resume=$(".jn-resume");
  window.addEventListener("hashchange",function(){var k=steps.map(function(s){return s.id;}).indexOf((location.hash||"").replace("#",""));if(k>-1&&k!==cur)go(k,true);});
}

/* ───────── Map page ───────── */
var map=$("[data-jn-map]");
if(map){
  var S2=load(),units=$$("[data-unit]",map),nextU=null;
  var fixTotal=0,doneTotal=0;
  units.forEach(function(u){
    var id=u.getAttribute("data-unit"),ready=u.hasAttribute("data-ready"),L2=S2.lessons[id];
    var n=+u.getAttribute("data-steps")||0,d=L2?Object.keys(L2.done||{}).length:0;
    var meter=$(".jn-meter i",u),stt=$(".jn-state",u),go2=$(".jn-go",u);
    if(!ready)return;
    var pct=n?Math.round(d/n*100):0;if(meter)meter.style.width=pct+"%";
    var m=L2&&L2.mastery;
    if(d>=n&&n){u.classList.add("jn-mastered");stt.textContent=m!=null?("Finished · unit check "+m+"%"):"Finished";go2.textContent="Revisit";
      if(m!=null&&m<70&&!nextU){nextU={u:u,why:"retry"};}
    }
    else if(d>0){stt.textContent=d+" of "+n+" steps done";go2.textContent="Continue";if(!nextU)nextU={u:u,why:"continue"};}
    else{stt.textContent="Not started · about "+u.getAttribute("data-mins")+" min";go2.textContent="Start";if(!nextU)nextU={u:u,why:"start"};}
    if(d>=n&&n)doneTotal++;
    fixTotal+=L2?Object.keys(L2.fix||{}).length:0;
  });
  var nb=$(".jn-next",map);
  if(nb){
    var t=$(".jn-next-t",nb),p=$(".jn-next-p",nb),a=$(".jn-next-a",nb);
    if(nextU){var u=nextU.u,h=$("h3",u).textContent,nn=$(".jn-un",u).textContent;
      t.textContent="Unit "+nn+": "+h;
      p.textContent=nextU.why==="start"?"This is where your journey starts.":nextU.why==="continue"?"Pick up where you left off.":"Your unit check was under 70%, so go back over this one before moving on.";
      a.href=$(".jn-go",u).getAttribute("href");a.textContent=nextU.why==="start"?"Start learning →":nextU.why==="continue"?"Continue →":"Go back over it →";}
    else if(map.hasAttribute("data-all-ready")){t.textContent="You have finished all 15 units";p.textContent="Brilliant. Now do the practice questions, and go back over any unit where your unit check was under 70%.";a.href="gcse-pe-practice.html";a.textContent="Practice questions →";}
    else{t.textContent="You have finished every unit that is ready so far";p.textContent="More units are on the way. In the meantime, use the unit pages for the rest of the course.";a.href="gcse-pe-hub.html#course-map";a.textContent="See all units →";}
  }
  var rs=$(".jn-reset",map);
  if(rs)rs.addEventListener("click",function(){if(window.confirm("Clear your learning journey progress on this device? This cannot be undone.")){try{localStorage.removeItem(KEY);}catch(e){}location.reload();}});
}
})();
