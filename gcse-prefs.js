/* Simply Sport Science: GCSE PE display settings and offline install.
   Settings live in this browser only (localStorage key sss_gcse_prefs_v1). No accounts, nothing sent anywhere.
   Part 1 runs straight away so the page never flashes the wrong theme. Part 2 adds the "Display" panel. */
(function(){
"use strict";
var KEY="sss_gcse_prefs_v1",DEF={theme:"dark",font:"def",size:100,motion:"on"};
function load(){try{var p=JSON.parse(localStorage.getItem(KEY));if(p&&typeof p==="object"){var o={};for(var k in DEF)o[k]=p[k]!=null?p[k]:DEF[k];return o;}}catch(e){}return JSON.parse(JSON.stringify(DEF));}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p));}catch(e){}}
var P=load();
function apply(){
  var h=document.documentElement;
  h.setAttribute("data-jn-theme",P.theme);
  h.setAttribute("data-jn-font",P.font);
  h.setAttribute("data-jn-size",String(P.size));
  h.setAttribute("data-jn-motion",P.motion);
}
apply();

/* offline support: a small service worker that only touches the GCSE learning pages */
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){
  window.addEventListener("load",function(){try{navigator.serviceWorker.register("gcse-sw.js").catch(function(){});}catch(e){}});
}
var deferred=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;var b=document.getElementById("jn-install");if(b)b.hidden=false;});
window.addEventListener("appinstalled",function(){deferred=null;var b=document.getElementById("jn-install");if(b)b.hidden=true;});

function ready(fn){if(document.readyState!=="loading")fn();else document.addEventListener("DOMContentLoaded",fn);}
ready(function(){
  if(!document.querySelector(".jn-wrap,[data-tool]"))return;
  var wrap=document.createElement("div");wrap.className="jn-prefs";
  wrap.innerHTML=
   '<button type="button" class="jn-prefs-btn" aria-expanded="false" aria-controls="jn-prefs-panel"><span aria-hidden="true">Aa</span><span class="jn-prefs-bt">Display</span></button>'+
   '<div class="jn-prefs-panel" id="jn-prefs-panel" role="group" aria-label="Display settings" hidden>'+
   '<h2>Display settings</h2>'+
   '<fieldset><legend>Colours</legend><div class="jn-seg" data-pref="theme"><button type="button" data-v="dark">Dark</button><button type="button" data-v="light">Light</button></div></fieldset>'+
   '<fieldset><legend>Text style</legend><div class="jn-seg" data-pref="font"><button type="button" data-v="def">Standard</button><button type="button" data-v="dys">Easy to read</button></div></fieldset>'+
   '<fieldset><legend>Text size</legend><div class="jn-seg" data-pref="size"><button type="button" data-v="100">Normal</button><button type="button" data-v="115">Large</button><button type="button" data-v="130">Largest</button></div></fieldset>'+
   '<fieldset><legend>Movement</legend><div class="jn-seg" data-pref="motion"><button type="button" data-v="on">Normal</button><button type="button" data-v="off">Reduce</button></div></fieldset>'+
   '<p class="jn-prefs-note">"Easy to read" uses a clear font with wider spacing. It helps many students with dyslexia. Your choices are saved on this device.</p>'+
   '<div class="jn-prefs-row"><button type="button" id="jn-install" class="jn-btn" hidden>Install for offline use</button>'+
   '<p class="jn-prefs-note" id="jn-ios" hidden>On an iPhone or iPad: tap Share, then Add to Home Screen, to use this offline.</p></div>'+
   '<button type="button" class="jn-btn jn-prefs-reset">Back to standard</button></div>';
  document.body.appendChild(wrap);
  var btn=wrap.querySelector(".jn-prefs-btn"),panel=wrap.querySelector(".jn-prefs-panel");
  function paint(){
    [].forEach.call(wrap.querySelectorAll(".jn-seg"),function(seg){
      var k=seg.getAttribute("data-pref");
      [].forEach.call(seg.querySelectorAll("button"),function(b){b.setAttribute("aria-pressed",String(P[k])===b.getAttribute("data-v")?"true":"false");});
    });
  }
  function close(focus){panel.hidden=true;btn.setAttribute("aria-expanded","false");if(focus)btn.focus();}
  btn.addEventListener("click",function(){var o=panel.hidden;panel.hidden=!o;btn.setAttribute("aria-expanded",o?"true":"false");if(o){var f=panel.querySelector("button");if(f)f.focus();}});
  panel.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest(".jn-seg button");
    if(b){var k=b.parentNode.getAttribute("data-pref"),v=b.getAttribute("data-v");P[k]=(k==="size")?+v:v;save(P);apply();paint();return;}
    if(e.target.closest&&e.target.closest(".jn-prefs-reset")){P=JSON.parse(JSON.stringify(DEF));save(P);apply();paint();}
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)close(true);});
  document.addEventListener("click",function(e){if(!panel.hidden&&!(e.target.closest&&e.target.closest(".jn-prefs")))close(false);});
  var inst=wrap.querySelector("#jn-install");
  inst.addEventListener("click",function(){if(deferred){deferred.prompt();deferred=null;inst.hidden=true;}});
  if(deferred)inst.hidden=false;
  var ua=navigator.userAgent||"";
  if(/iPad|iPhone|iPod/.test(ua)&&!window.navigator.standalone)wrap.querySelector("#jn-ios").hidden=false;
  paint();
});
})();
