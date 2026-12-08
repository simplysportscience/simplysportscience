/* Simply Sport Science: GCSE PE exam-board switcher, knowledge checks and practice questions.
   The chosen board is kept in this browser only (localStorage key sss_gcse_board: all | aqa | edexcel | ocr).
   Content tagged data-board="aqa edexcel" is shown when either board is chosen (CSS in gcse-pe.css). */
(function(){
"use strict";
var KEY="sss_gcse_board",BOARDS=["all","aqa","edexcel","ocr"];
var NAMES={all:"all three boards",aqa:"AQA (8582)",edexcel:"Edexcel (1PE0)",ocr:"OCR (J587)"};
var SHORT={aqa:"AQA",edexcel:"Edexcel",ocr:"OCR"};
function get(){try{var b=localStorage.getItem(KEY);return BOARDS.indexOf(b)>-1?b:"all";}catch(e){return "all";}}
function put(b){try{localStorage.setItem(KEY,b);}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var live=document.createElement("div");live.className="sr-only";live.setAttribute("aria-live","polite");document.body.appendChild(live);

function apply(b,announce){
  document.documentElement.setAttribute("data-gcse-board",b);
  [].forEach.call(document.querySelectorAll("[data-set-board]"),function(x){x.setAttribute("aria-pressed",x.getAttribute("data-set-board")===b?"true":"false");});
  [].forEach.call(document.querySelectorAll("[data-gcse-nea]"),function(a){
    if(!a.getAttribute("data-nea-default"))a.setAttribute("data-nea-default",a.getAttribute("href"));
    var d=a.getAttribute("data-nea-default"),pre=d.replace(/gcse-pe-hub\.html.*$/,"");
    a.setAttribute("href",b==="all"?d:pre+"gcse-nea-"+b+".html");});
  if(announce)live.textContent="Showing content for "+NAMES[b]+".";
  document.dispatchEvent(new CustomEvent("gcseboard",{detail:b}));
}
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-set-board]");if(!t)return;
  var b=t.getAttribute("data-set-board");if(BOARDS.indexOf(b)<0)return;
  put(b);apply(b,true);
});
apply(get(),false);

/* ── Knowledge check: auto-marked multiple choice (.kc-q with data-answer="B") ── */
function kcScore(box){
  var qs=[].filter.call(box.querySelectorAll(".kc-q"),function(q){return q.offsetParent!==null;});
  var done=qs.filter(function(q){return q.getAttribute("data-done");}),right=qs.filter(function(q){return q.getAttribute("data-done")==="right";});
  var out=box.querySelector(".kc-score-text");
  if(out)out.textContent=done.length?("Score: "+right.length+" / "+done.length+" answered ("+qs.length+" questions for "+NAMES[get()]+")"):("Answer each question: they are marked straight away. "+qs.length+" questions for "+NAMES[get()]+".");
}
[].forEach.call(document.querySelectorAll(".kc"),function(box){
  [].forEach.call(box.querySelectorAll(".kc-q"),function(q){
    var ans=q.getAttribute("data-answer"),fb=q.querySelector(".kc-fb");
    [].forEach.call(q.querySelectorAll(".kc-opts button"),function(btn){
      btn.addEventListener("click",function(){
        if(q.getAttribute("data-done"))return;
        var ok=btn.getAttribute("data-opt")===ans;
        q.setAttribute("data-done",ok?"right":"wrong");
        [].forEach.call(q.querySelectorAll(".kc-opts button"),function(o){o.disabled=true;if(o.getAttribute("data-opt")===ans)o.classList.add("right");});
        if(!ok)btn.classList.add("wrong");
        if(fb){fb.hidden=false;fb.insertAdjacentHTML("afterbegin",ok?'<strong class="ok">Correct. </strong>':'<strong class="no">Not quite. The answer is '+esc(ans)+'. </strong>');}
        kcScore(box);
      });
    });
  });
  var reset=box.querySelector(".kc-reset");
  if(reset)reset.addEventListener("click",function(){
    [].forEach.call(box.querySelectorAll(".kc-q"),function(q){q.removeAttribute("data-done");
      [].forEach.call(q.querySelectorAll(".kc-opts button"),function(o){o.disabled=false;o.classList.remove("right","wrong");});
      var fb=q.querySelector(".kc-fb");if(fb){var s=fb.querySelector("strong");if(s)s.remove();fb.hidden=true;}});
    kcScore(box);
  });
  kcScore(box);
  document.addEventListener("gcseboard",function(){kcScore(box);});
});

/* ── Practice question engine (gcse-pe-practice.html) ── */
var app=document.getElementById("gp-app");
if(app&&window.GCSE){
  var G=window.GCSE,qs=G.questions,topics=G.syllabus.topics;
  var tSel=document.getElementById("gp-topic"),typeSel=document.getElementById("gp-type"),list=document.getElementById("gp-list");
  var stat=document.getElementById("gp-stat"),timerEl=document.getElementById("gp-timer"),timer=null,left=0;
  var TYPE={mcq:"Multiple choice",short:"Short answer",extended_6:"Extended (6 marks)",extended_9:"Extended (9 marks)"};
  var MIN_PER_MARK={aqa:75/78,edexcel:90/80,ocr:1,all:1};
  topics.forEach(function(t){var n=qs.filter(function(q){return q.topic===t.slug;}).length,o=document.createElement("option");o.value=t.slug;o.textContent=t.title+(n?" ("+n+")":" (coming soon)");if(!n)o.disabled=true;tSel.appendChild(o);});
  try{var p=new URLSearchParams(location.search);if(p.get("topic"))tSel.value=p.get("topic");}catch(e){}
  function filtered(){
    var b=get(),tp=tSel.value,ty=typeSel.value;
    return qs.filter(function(q){
      if(b!=="all"&&q.board!=="all"&&q.board!==b)return false;
      if(tp&&q.topic!==tp)return false;if(ty&&q.question_type!==ty)return false;return true;});
  }
  function topicTitle(s){for(var i=0;i<topics.length;i++)if(topics[i].slug===s)return topics[i].title;return s;}
  function paperTag(q){
    var b=get(),out=[];
    ["aqa","edexcel","ocr"].forEach(function(k){if((b==="all"||b===k)&&(q.board==="all"||q.board===k)&&q.paper[k])out.push('<span class="bd bd-'+k+'">'+SHORT[k]+" · "+esc(q.paper[k])+"</span>");});
    return out.join(" ");
  }
  function render(){
    stopTimer();var set=filtered(),marks=0;
    list.innerHTML="";
    set.forEach(function(q,i){
      marks+=q.marks;
      var d=document.createElement("article");d.className="gq";d.setAttribute("data-id",q.id);
      var h='<div class="gq-top">'+paperTag(q)+'<span class="bd bd-all">'+esc(TYPE[q.question_type])+'</span><span class="gq-m">'+q.marks+' mark'+(q.marks>1?"s":"")+'</span></div>'+
            '<div class="gq-q">'+(i+1)+". "+esc(q.question)+'</div>';
      if(q.question_type==="mcq"){
        h+='<div class="kc-opts">'+q.options.map(function(o,j){var L="ABCD"[j];return '<button type="button" data-opt="'+L+'"><b>'+L+'</b><span>'+esc(o)+'</span></button>';}).join("")+'</div><div class="kc-fb" hidden></div>';
      }else{
        h+='<label class="sr-only" for="ta-'+q.id+'">Your answer</label><textarea id="ta-'+q.id+'" placeholder="Write your answer, then check it against the mark scheme."></textarea>'+
           '<button type="button" class="gq-reveal" aria-expanded="false">Show mark scheme</button><div class="gq-ms" hidden></div>';
      }
      d.innerHTML=h;list.appendChild(d);
      if(q.question_type==="mcq"){
        [].forEach.call(d.querySelectorAll(".kc-opts button"),function(btn){btn.addEventListener("click",function(){
          if(d.getAttribute("data-done"))return;var ok=btn.getAttribute("data-opt")===q.answer;
          d.setAttribute("data-done",ok?"right":"wrong");d.setAttribute("data-got",ok?1:0);
          [].forEach.call(d.querySelectorAll(".kc-opts button"),function(o){o.disabled=true;if(o.getAttribute("data-opt")===q.answer)o.classList.add("right");});
          if(!ok)btn.classList.add("wrong");
          var fb=d.querySelector(".kc-fb");fb.hidden=false;
          fb.innerHTML=(ok?'<strong class="ok">Correct.</strong> ':'<strong class="no">Not quite. The answer is '+q.answer+'.</strong> ')+esc(q.mark_scheme.join(" "))+(q.examiner_tip?'<div class="gq-tip">Examiner tip: '+esc(q.examiner_tip)+'</div>':"");
          tally();});});
      }else{
        var rb=d.querySelector(".gq-reveal"),ms=d.querySelector(".gq-ms");
        rb.addEventListener("click",function(){
          var open=ms.hidden;ms.hidden=!open;rb.setAttribute("aria-expanded",open?"true":"false");rb.textContent=open?"Hide mark scheme":"Show mark scheme";
          if(open&&!ms.innerHTML){
            var inner="";
            if(q.levels){
              inner='<h5>Levels of response (mark the whole answer)</h5><table class="levels"><tbody>'+q.levels.map(function(l){return "<tr><td>"+esc(l[0])+"</td><td>"+esc(l[1])+"</td></tr>";}).join("")+'</tbody></table>'+
                    '<h5 style="margin-top:12px;">Indicative content</h5>'+q.mark_scheme.map(function(m){return '<label><span aria-hidden="true">•</span><span>'+esc(m)+'</span></label>';}).join("")+
                    '<label style="margin-top:8px;align-items:center;">Your mark: <select class="gq-lvl"><option value="">Choose</option>'+Array.apply(null,{length:q.marks+1}).map(function(_,k){return '<option value="'+k+'">'+k+'</option>';}).join("")+'</select></label>';
            }else{
              inner='<h5>Mark scheme: tick each point you made (max '+q.marks+')</h5>'+q.mark_scheme.map(function(m,k){return '<label><input type="checkbox" data-k="'+k+'"/><span>'+esc(m)+'</span></label>';}).join("");
            }
            if(q.examiner_tip)inner+='<div class="gq-tip">Examiner tip: '+esc(q.examiner_tip)+'</div>';
            inner+='<div class="gq-score" aria-live="polite"></div>';
            ms.innerHTML=inner;
            var sc=ms.querySelector(".gq-score");
            function upd(){var got;
              if(q.levels){var v=ms.querySelector(".gq-lvl").value;got=v===""?null:+v;}
              else got=Math.min(q.marks,ms.querySelectorAll("input:checked").length);
              if(got===null){d.removeAttribute("data-got");sc.textContent="";}else{d.setAttribute("data-got",got);sc.textContent="Self-marked: "+got+" / "+q.marks;}
              tally();}
            [].forEach.call(ms.querySelectorAll("input,select"),function(x){x.addEventListener("change",upd);});
          }
        });
      }
    });
    if(!set.length)list.innerHTML='<p class="gq">No questions match these filters yet. Try another topic or type, or choose "All boards".</p>';
    list.setAttribute("data-total",marks);
    tally();
  }
  function tally(){
    var cards=[].slice.call(list.querySelectorAll(".gq[data-id]")),got=0,marked=0,total=+list.getAttribute("data-total")||0;
    cards.forEach(function(c){if(c.hasAttribute("data-got")){got+=+c.getAttribute("data-got");var q=qs.filter(function(x){return x.id===c.getAttribute("data-id");})[0];marked+=q.marks;}});
    stat.innerHTML="<b>"+cards.length+"</b> question"+(cards.length===1?"":"s")+" · <b>"+total+"</b> marks for "+esc(NAMES[get()])+(marked?" · Score so far: <b>"+got+" / "+marked+"</b>":"");
  }
  function stopTimer(){if(timer){clearInterval(timer);timer=null;}timerEl.textContent="";timerEl.classList.remove("low");}
  document.getElementById("gp-timed").addEventListener("click",function(){
    stopTimer();var total=+list.getAttribute("data-total")||0;if(!total)return;
    left=Math.round(total*MIN_PER_MARK[get()]*60);
    function tick(){var m=Math.floor(left/60),s=left%60;timerEl.textContent=m+":"+(s<10?"0":"")+s;timerEl.classList.toggle("low",left<=60);
      if(left<=0){stopTimer();timerEl.textContent="Time up";return;}left--;}
    tick();timer=setInterval(tick,1000);
  });
  document.getElementById("gp-reset").addEventListener("click",function(){stopTimer();render();});
  tSel.addEventListener("change",render);typeSel.addEventListener("change",render);
  document.addEventListener("gcseboard",function(){stopTimer();render();});
  render();
}
})();
