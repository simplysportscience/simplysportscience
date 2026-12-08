/* Simply Sport Science: inline slide decks for the GCSE PE unit pages.
   Markup: <div class="deck" data-deck="assets/presentations/<slug>" data-count="10" data-title="..."></div> */
(function(){
  var decks=[].slice.call(document.querySelectorAll(".deck[data-deck]"));
  if(!decks.length)return;
  var active=null;
  decks.forEach(function(d,k){
    var base=d.getAttribute("data-deck"),n=+d.getAttribute("data-count")||0,title=d.getAttribute("data-title")||"Presentation",i=0;
    if(!n)return;
    function src(j){return base+"/slide-"+(j<9?"0":"")+(j+1)+".jpg";}
    d.setAttribute("role","region");d.setAttribute("aria-label",title+" slides");
    d.innerHTML='<div class="deck-stage"><img class="deckImg" alt="" draggable="false"/></div>'+
      '<div class="deck-progress" aria-hidden="true"><span></span></div>'+
      '<div class="deck-controls"><button type="button" class="deck-btn prevBtn" aria-label="Previous slide">← Prev</button>'+
      '<span class="deck-count" aria-live="polite"></span>'+
      '<button type="button" class="deck-btn fsBtn">⛶ Fullscreen</button>'+
      '<button type="button" class="deck-btn nextBtn" aria-label="Next slide">Next →</button></div>';
    var img=d.querySelector(".deckImg"),count=d.querySelector(".deck-count"),bar=d.querySelector(".deck-progress span"),stage=d.querySelector(".deck-stage");
    stage.setAttribute("tabindex","0");stage.setAttribute("aria-label",title+" slides: use the arrow keys to move through them");
    function show(){img.src=src(i);img.alt=title+": slide "+(i+1)+" of "+n;count.textContent="Slide "+(i+1)+" of "+n;bar.style.width=((i+1)/n*100)+"%";
      var pre=new Image();pre.src=src((i+1)%n);}
    function go(s){active=d;i=(i+s+n)%n;show();}
    d.querySelector(".prevBtn").addEventListener("click",function(){go(-1);});
    d.querySelector(".nextBtn").addEventListener("click",function(){go(1);});
    function fs(){active=d;var r=stage.requestFullscreen||stage.webkitRequestFullscreen;if(r)r.call(stage);}
    d.querySelector(".fsBtn").addEventListener("click",fs);
    img.addEventListener("click",function(){if(document.fullscreenElement||document.webkitFullscreenElement)go(1);else fs();});
    d.addEventListener("focusin",function(){active=d;});
    d.addEventListener("mousedown",function(){active=d;});
    var x0=null;
    stage.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
    stage.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(dx<0?1:-1);x0=null;});
    if(k===0)active=d;
    show();
  });
  document.addEventListener("keydown",function(e){
    if(!active)return;var t=e.target;if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"||t.tagName==="SELECT"||t.isContentEditable))return;
    var fsEl=document.fullscreenElement||document.webkitFullscreenElement;
    if(!fsEl&&!active.contains(document.activeElement))return;
    if(e.key==="ArrowRight"){e.preventDefault();active.querySelector(".nextBtn").click();}
    if(e.key==="ArrowLeft"){e.preventDefault();active.querySelector(".prevBtn").click();}
  });
})();
