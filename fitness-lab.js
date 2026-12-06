/* Simply Sport Science: Fitness Lab engine.
   One shared file for every calculator page. Each page holds its own form; this file
   reads the inputs, calculates, draws the charts and handles copy / CSV / print / saved attempts.
   Normative data are rebuilt from the primary sources cited on each page. */
(function(){
'use strict';

/* ───────────────────────── Normative data ───────────────────────── */
var P11=[5,10,20,30,40,50,60,70,80,90,95];
var N={
  /* Tomkinson GR et al. (2017) Br J Sports Med 51:1545-1554. International 20 m shuttle run centiles,
     ages 9-17 (age at last birthday), standardised to Leger's 1-minute protocol. Laps = completed 20 m shuttles. */
  srtLaps:{
    m:{9:[9,14,20,24,28,32,36,40,45,52,58],10:[9,14,21,25,29,33,37,42,47,55,62],11:[9,15,22,27,31,36,40,45,51,60,67],12:[9,16,24,29,34,39,45,50,57,67,75],13:[11,18,26,33,39,44,50,56,64,75,84],14:[13,20,29,36,43,48,55,62,70,81,92],15:[14,22,31,39,45,52,58,66,74,86,97],16:[15,23,33,41,48,54,61,69,78,91,102],17:[16,25,35,43,50,57,64,72,81,95,107]},
    f:{9:[8,12,17,21,24,26,29,33,36,42,47],10:[7,11,17,21,24,27,30,34,38,44,49],11:[6,11,16,21,24,28,31,35,40,46,52],12:[5,10,16,21,25,28,32,36,41,48,54],13:[5,10,17,21,25,29,33,37,42,50,56],14:[5,10,17,21,25,29,33,38,43,50,57],15:[5,10,17,22,26,30,34,38,44,51,58],16:[5,10,17,22,26,30,34,39,44,52,59],17:[5,11,17,22,26,30,35,39,45,53,60]}
  },
  /* Tomkinson et al. (2017): relative VO2peak (mL/kg/min) centiles, estimated with the Leger et al. (1988) equation. */
  srtVO2:{
    m:{9:[41.7,43.1,44.8,46.1,47.1,48.1,49.1,50.2,51.5,53.2,54.6],10:[39.7,41.3,43.2,44.6,45.8,46.9,48.0,49.2,50.6,52.5,54.1],11:[37.7,39.5,41.7,43.2,44.6,45.8,47.0,48.4,49.9,52.1,53.9],12:[36.0,38.0,40.5,42.3,43.8,45.2,46.7,48.2,50.0,52.4,54.5],13:[34.6,36.9,39.7,41.7,43.4,45.0,46.6,48.3,50.3,53.1,55.4],14:[33.3,35.8,38.8,41.0,42.9,44.6,46.4,48.3,50.5,53.5,56.0],15:[31.8,34.5,37.8,40.1,42.1,44.0,45.9,47.9,50.2,53.4,56.1],16:[30.4,33.2,36.6,39.1,41.3,43.2,45.2,47.3,49.8,53.3,56.1],17:[28.9,32.0,35.6,38.2,40.5,42.6,44.7,46.9,49.5,53.2,56.2]},
    f:{9:[41.3,42.5,44.0,45.0,45.9,46.7,47.5,48.4,49.4,50.8,52.0],10:[39.0,40.4,42.0,43.2,44.2,45.1,46.0,47.0,48.2,49.8,51.1],11:[36.8,38.3,40.1,41.4,42.5,43.5,44.5,45.7,47.0,48.7,50.2],12:[34.6,36.2,38.2,39.6,40.8,42.0,43.1,44.3,45.7,47.7,49.3],13:[32.6,34.3,36.4,37.9,39.2,40.4,41.6,42.9,44.4,46.5,48.2],14:[30.6,32.4,34.6,36.2,37.6,38.8,40.1,41.4,43.0,45.2,47.0],15:[28.7,30.5,32.8,34.5,35.9,37.2,38.5,39.9,41.6,43.9,45.7],16:[26.7,28.7,31.1,32.8,34.2,35.6,37.0,38.4,40.2,42.5,44.5],17:[24.7,26.8,29.3,31.1,32.6,34.1,35.5,37.0,38.8,41.3,43.3]}
  },
  /* Loe H et al. (2013) PLoS ONE 8(5):e64319 (CC BY). Directly measured treadmill VO2max, mean and SD. */
  adultVO2:{
    m:[[20,29,54.4,8.4],[30,39,49.1,7.5],[40,49,47.2,7.7],[50,59,42.6,7.4],[60,69,39.2,6.7],[70,200,35.3,6.5]],
    f:[[20,29,43.0,7.7],[30,39,40.0,6.8],[40,49,38.4,6.9],[50,59,34.4,5.7],[60,69,31.1,5.1],[70,200,28.3,5.2]]
  },
  /* Loe et al. (2013): measured maximal heart rate, mean and SD (beats/min). */
  adultHRmax:{
    m:[[20,29,196,10],[30,39,190,9.5],[40,49,184,11],[50,59,177,12],[60,69,171,13],[70,200,163,15]],
    f:[[20,29,194,9],[30,39,188,11],[40,49,182,11],[50,59,176,11],[60,69,169,12],[70,200,165,16]]
  },
  /* Ostchega Y et al. (2011) National Health Statistics Reports no. 41, Tables 2-3 (NHANES 1999-2008, public domain). Seated pulse after about 4 minutes' quiet rest, 30 s count doubled.
     Resting pulse rate percentiles 5,10,25,50,75,90,95 (beats/min). */
  rhrP:[5,10,25,50,75,90,95],
  rhr:{
    m:[[9,11,[61,66,70,78,86,94,97]],[12,15,[57,60,66,74,83,91,97]],[16,19,[52,56,61,69,78,87,92]],[20,39,[52,55,61,69,76,84,89]],[40,59,[52,55,61,68,77,85,90]],[60,79,[50,54,60,67,75,84,91]],[80,200,[51,54,61,68,78,86,94]]],
    f:[[9,11,[66,69,76,83,91,98,103]],[12,15,[60,63,70,79,87,94,99]],[16,19,[58,62,69,77,85,94,99]],[20,39,[57,60,66,74,82,89,95]],[40,59,[56,59,64,71,79,86,92]],[60,79,[56,59,64,70,78,86,92]],[80,200,[56,59,64,71,77,85,93]]]
  },
  /* 20 m multistage fitness test (Ramsbottom et al., 1988): shuttles in each level; speed = 8.0 + 0.5 x level km/h. */
  msftShuttles:[7,8,8,9,9,10,10,11,11,11,12,12,13,13,13,14,14,15,15,16,16]
};

/* ───────────────────────── Helpers ───────────────────────── */
function $(id){return document.getElementById(id);}
function val(id){var e=$(id);if(!e)return NaN;var v=String(e.value).trim().replace(/\s/g,'');if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replace(/,/g,'');else v=v.replace(',','.');return v===''?NaN:parseFloat(v);}
function sel(id){var e=$(id);if(!e)return '';var c=e.querySelector?e.querySelector('input:checked'):null;return c?c.value:e.value;}
function r(x,d){var p=Math.pow(10,d||0);return Math.round(x*p)/p;}
function fmt(x,d){if(!isFinite(x))return '–';return r(x,d).toLocaleString('en-GB',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ord(n){n=Math.round(n);var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function band(rows,age){for(var i=0;i<rows.length;i++){if(age>=rows[i][0]&&age<=rows[i][1])return rows[i];}return null;}
/* Percentile from a table of centile cut-points (values increase with percentile). */
function pctFrom(x,ps,vs){
  if(x<vs[0])return {p:ps[0],below:true};
  if(x>vs[vs.length-1])return {p:ps[ps.length-1],above:true};
  for(var i=1;i<vs.length;i++){
    if(x<=vs[i]){
      var a=vs[i-1],b=vs[i];
      /* Equal cut-points (ties): use the highest percentile reached. */
      var j=i;while(j+1<vs.length&&vs[j+1]===x)j++;
      if(b===a||x===vs[j])return {p:ps[j]};
      return {p:ps[i-1]+(ps[i]-ps[i-1])*(x-a)/(b-a)};
    }
  }
  return {p:ps[ps.length-1]};
}
function erf(x){var t=1/(1+0.3275911*Math.abs(x));var y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return x>=0?y:-y;}
function ncdf(z){return 0.5*(1+erf(z/Math.SQRT2));}
function pctNormal(x,mu,sd){var p=ncdf((x-mu)/sd)*100;return {p:clamp(p,1,99),below:p<1,above:p>99};}
/* Quintile description used on every page. */
function rating(p){
  if(p<20)return {t:'Well below average',c:'q1'};
  if(p<40)return {t:'Below average',c:'q2'};
  if(p<60)return {t:'Average',c:'q3'};
  if(p<80)return {t:'Above average',c:'q4'};
  return {t:'Well above average',c:'q5'};
}
function pctText(o){if(o.below)return 'below the '+ord(o.p)+' percentile';if(o.above)return 'above the '+ord(o.p)+' percentile';return 'at about the '+ord(o.p)+' percentile';}
function sexWord(s){return s==='f'?'female':'male';}
function today(){var d=new Date();return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});}

/* VO2 helpers shared by the aerobic tests. */
function vo2Ref(vo2,age,sex){
  if(age>=9&&age<=17){
    var a=Math.floor(age),vs=N.srtVO2[sex][a],o=pctFrom(vo2,P11,vs);
    return {o:o,label:'boys and girls aged '+a,group:(sex==='f'?'girls':'boys')+' aged '+a,src:'tomk',p50:vs[5],kind:'table',ps:P11,vs:vs,
      note:'Reference values are estimated VO₂peak centiles from 20 m shuttle run tests of over a million children in 50 countries (Tomkinson et al., 2017).'};
  }
  if(age>=18){
    var b=band(N.adultVO2[sex],Math.max(20,age));
    var lab=b[1]>150?b[0]+' and over':b[0]+'–'+b[1];
    return {o:pctNormal(vo2,b[2],b[3]),group:(sex==='f'?'women':'men')+' aged '+lab,src:'loe',p50:b[2],mu:b[2],sd:b[3],kind:'normal',
      note:'Reference values are directly measured treadmill VO₂max from 3,816 healthy Norwegian adults (Loe et al., 2013). Percentiles assume a normal distribution around the published mean and SD.'+(age<20?' There are no published values for 18–19-year-olds in this dataset, so the 20–29 group is used.':'')};
  }
  return null;
}

/* ───────────────────────── SVG charts ───────────────────────── */
var C={txt:'var(--fl-chart-text,#D4D0EA)',dim:'var(--fl-chart-dim,#A39FC0)',grid:'var(--fl-chart-grid,#33275F)',you:'#F5C866',line:'#B38BFF',acc:'#22D3EE',mag:'#F07CC4'};
var CW=640;
var QCOL=['#7F1D1D','#9A3412','#3F3F77','#065F46','#047857'];
function svg(w,h,label,body){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label)+'" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,system-ui,sans-serif">'+body+'</svg>';}
function t(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" style="fill:'+(o.fill||C.txt)+'" font-size="'+(o.size||12)+'"'+(o.anchor?' text-anchor="'+o.anchor+'"':'')+(o.weight?' font-weight="'+o.weight+'"':'')+'>'+esc(s)+'</text>';}

/* Percentile strip: five quintile bands with a marker. */
function stripChart(p,label){
  var W=CW,H=96,L=20,R=20,w=W-L-R,y=34,h=22,s='';
  var names=['Well below','Below','Average','Above','Well above'];
  for(var i=0;i<5;i++){s+='<rect x="'+(L+w*i/5)+'" y="'+y+'" width="'+(w/5-2)+'" height="'+h+'" rx="4" fill="'+QCOL[i]+'"/>';s+=t(L+w*(i+0.5)/5,y+h+16,names[i],{size:11,anchor:'middle',fill:C.dim});}
  [0,20,40,60,80,100].forEach(function(v){s+=t(L+w*v/100,y-6,v,{size:10,anchor:'middle',fill:C.dim});});
  var x=L+w*clamp(p,0,100)/100;
  s+='<path d="M'+x+' '+(y-2)+' l-7 -12 h14z" fill="'+C.you+'"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+h)+'" stroke="'+C.you+'" stroke-width="3"/>';
  s+=t(clamp(x,60,W-60),14,label,{size:12,anchor:'middle',weight:800,fill:C.you});
  return svg(W,H,'Percentile chart: '+label,s);
}
/* Normal curve with the shaded area below the result. */
function bellChart(mu,sd,x,unit,group){
  var W=CW,H=230,L=CW<480?30:46,R=20,T=24,B=40,w=W-L-R,h=H-T-B,lo=mu-3.2*sd,hi=mu+3.2*sd;
  var X=function(v){return L+w*(v-lo)/(hi-lo);},pk=1/(sd*Math.sqrt(2*Math.PI)),Y=function(v){return T+h-h*(Math.exp(-0.5*Math.pow((v-mu)/sd,2))/(sd*Math.sqrt(2*Math.PI)))/pk;};
  var s='',d='',fill='',xc=clamp(x,lo,hi),n=120;
  for(var i=0;i<=n;i++){var v=lo+(hi-lo)*i/n;d+=(i?'L':'M')+r(X(v),1)+' '+r(Y(v),1);}
  fill='M'+X(lo)+' '+(T+h);for(i=0;i<=n;i++){v=lo+(xc-lo)*i/n;fill+='L'+r(X(v),1)+' '+r(Y(v),1);}fill+='L'+X(xc)+' '+(T+h)+'Z';
  s+='<path d="'+fill+'" fill="rgba(179,139,255,.28)"/><path d="'+d+'" fill="none" stroke="'+C.line+'" stroke-width="2.5"/>';
  s+='<line x1="'+L+'" y1="'+(T+h)+'" x2="'+(W-R)+'" y2="'+(T+h)+'" style="stroke:'+C.grid+'"/>';
  [-2,-1,0,1,2].forEach(function(k){var v=mu+k*sd;s+='<line x1="'+X(v)+'" y1="'+(T+h)+'" x2="'+X(v)+'" y2="'+(T+h+5)+'" style="stroke:'+C.dim+'"/>'+t(X(v),T+h+18,fmt(v,1),{size:10,anchor:'middle',fill:C.dim});});
  s+=t(X(mu),T+h+33,'mean for '+group+' ('+unit+')',{size:10.5,anchor:'middle',fill:C.dim});
  s+='<line x1="'+X(xc)+'" y1="'+T+'" x2="'+X(xc)+'" y2="'+(T+h)+'" stroke="'+C.you+'" stroke-width="3"/>';
  s+=t(clamp(X(xc),50,W-50),T-8,'You: '+fmt(x,1),{size:12,anchor:'middle',weight:800,fill:C.you});
  return svg(W,H,'Distribution for '+group+' with your result of '+fmt(x,1)+' '+unit,s);
}
/* Centile curves across ages 9-17 with the result plotted. */
function curveChart(tbl,age,y,ylab,group){
  var W=CW,H=300,L=44,R=CW<480?40:56,T=44,B=40,w=W-L-R,h=H-T-B,ages=[9,10,11,12,13,14,15,16,17];
  var max=0;ages.forEach(function(a){max=Math.max(max,tbl[a][10]);});max=Math.max(max,y)*1.08;
  var X=function(a){return L+w*(a-9)/8;},Y=function(v){return T+h-h*v/max;},s='';
  var step=max>80?20:10;for(var g=0;g<=max;g+=step){s+='<line x1="'+L+'" y1="'+Y(g)+'" x2="'+(L+w)+'" y2="'+Y(g)+'" style="stroke:'+C.grid+'"/>'+t(L-8,Y(g)+4,g,{size:10,anchor:'end',fill:C.dim});}
  ages.forEach(function(a){s+=t(X(a),T+h+16,a,{size:10,anchor:'middle',fill:C.dim});});
  s+=t(L+w/2,H-6,'Age (years)',{size:11,anchor:'middle',fill:C.dim});
  s+='<text transform="translate(13 '+(T+h/2)+') rotate(-90)" style="fill:'+C.dim+'" font-size="11" text-anchor="middle">'+esc(ylab)+'</text>';
  var area='';ages.forEach(function(a,i){area+=(i?'L':'M')+X(a)+' '+Y(tbl[a][8]);});ages.slice().reverse().forEach(function(a){area+='L'+X(a)+' '+Y(tbl[a][2]);});
  s+='<path d="'+area+'Z" fill="rgba(179,139,255,.16)"/>';
  [[1,'P10',C.dim,'4 4'],[5,'P50',C.line,''],[9,'P90',C.dim,'4 4']].forEach(function(c){var d='';ages.forEach(function(a,i){d+=(i?'L':'M')+X(a)+' '+Y(tbl[a][c[0]]);});s+='<path d="'+d+'" fill="none" style="stroke:'+c[2]+'" stroke-width="'+(c[3]?1.5:2.5)+'"'+(c[3]?' stroke-dasharray="'+c[3]+'"':'')+'/>'+t(X(17)+6,Y(tbl[17][c[0]])+4,c[1],{size:10.5,fill:c[2],weight:700});});
  var lg=T-26;s+='<line x1="'+L+'" y1="'+lg+'" x2="'+(L+18)+'" y2="'+lg+'" style="stroke:'+C.line+'" stroke-width="2.5"/>'+t(L+22,lg+4,'Median',{size:11,fill:C.dim});
  s+='<rect x="'+(L+78)+'" y="'+(lg-5)+'" width="16" height="10" fill="rgba(179,139,255,.3)"/>'+t(L+98,lg+4,'Middle 60%',{size:11,fill:C.dim});
  s+='<circle cx="'+(L+176)+'" cy="'+lg+'" r="5" fill="'+C.you+'"/>'+t(L+185,lg+4,'You',{size:11,fill:C.dim});
  var ya=clamp(age,9,17);s+='<circle cx="'+X(ya)+'" cy="'+Y(y)+'" r="7" fill="'+C.you+'" stroke="#0E0A24" stroke-width="2"/>'+t(X(ya)+(ya>15?-12:12),Y(y)-10,'You',{size:12,weight:800,fill:C.you,anchor:ya>15?'end':'start'});
  return svg(W,H,'Centile curves for '+group+' with your result plotted',s);
}
/* Horizontal bars, e.g. comparing equations. items: [{l,v,hi,sub}] */
function barChart(items,unit,dp,title){
  var st=CW<520,W=CW,rowH=st?46:34,L=st?0:190,R=st?80:86,T=8,H=T+items.length*rowH+8,w=W-L-R,max=0,s='';
  items.forEach(function(i){max=Math.max(max,i.v);});
  items.forEach(function(i,k){var y=T+k*rowH,by=st?y+18:y+6,bw=Math.max(2,w*i.v/max);
    s+=st?t(0,y+12,i.l,{size:12,fill:i.hi?C.you:C.txt,weight:i.hi?800:400}):t(L-10,y+20,i.l,{size:12,anchor:'end',fill:i.hi?C.you:C.txt,weight:i.hi?800:400});
    s+='<rect x="'+L+'" y="'+by+'" width="'+r(bw,1)+'" height="20" rx="4" fill="'+(i.hi?C.you:(i.col||C.line))+'" opacity="'+(i.hi?1:0.85)+'"/>';
    s+=t(L+bw+8,by+15,fmt(i.v,dp)+(unit?' '+unit:''),{size:12,weight:700,fill:i.hi?C.you:C.txt});});
  return svg(W,H,title||'Bar chart',s);
}
/* Heart-rate zones from resting to maximum, with the target marked. */
function zoneChart(rhr,max,zones,target,i){
  var W=CW,H=120,L=20,R=20,w=W-L-R,y=40,h=30,s='',X=function(b){return L+w*(b-rhr)/(max-rhr);};
  var cols=['#3F3F77','#065F46','#9A3412','#BE185D','#7F1D1D'];
  s+='<rect x="'+L+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="rgba(255,255,255,.06)"/>';
  zones.forEach(function(z,k){var a=X(z.lo),b=X(z.hi);s+='<rect x="'+r(a,1)+'" y="'+y+'" width="'+r(Math.max(1,b-a-1),1)+'" height="'+h+'" fill="'+cols[k]+'"/>'+t((a+b)/2,y+h/2+4,'Z'+(k+1),{size:11,anchor:'middle',weight:800,fill:'#fff'});});
  s+=t(L,y+h+18,'Rest '+Math.round(rhr),{size:10.5,fill:C.dim});s+=t(L+w,y+h+18,'Max '+Math.round(max),{size:10.5,fill:C.dim,anchor:'end'});
  var tx=X(target);s+='<path d="M'+tx+' '+(y-2)+' l-7 -12 h14z" fill="'+C.you+'"/>'+t(clamp(tx,70,W-70),18,'Target '+Math.round(target)+' bpm ('+Math.round(i*100)+'% HRR)',{size:12,anchor:'middle',weight:800,fill:C.you});
  return svg(W,H,'Heart rate training zones from '+Math.round(rhr)+' to '+Math.round(max)+' beats per minute',s);
}
/* Line chart of saved attempts. */
function historyChart(pts,unit){
  var W=CW,H=200,L=50,R=20,T=18,B=34,w=W-L-R,h=H-T-B,lo=Infinity,hi=-Infinity,s='';
  pts.forEach(function(p){lo=Math.min(lo,p.v);hi=Math.max(hi,p.v);});var pad=(hi-lo)*0.15||Math.abs(hi)*0.05||1;lo-=pad;hi+=pad;
  var X=function(i){return pts.length===1?L+w/2:L+w*i/(pts.length-1);},Y=function(v){return T+h-h*(v-lo)/(hi-lo);};
  for(var k=0;k<=4;k++){var v=lo+(hi-lo)*k/4;s+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(L+w)+'" y2="'+Y(v)+'" style="stroke:'+C.grid+'"/>'+t(L-8,Y(v)+4,fmt(v,1),{size:10,anchor:'end',fill:C.dim});}
  var d='';pts.forEach(function(p,i){d+=(i?'L':'M')+r(X(i),1)+' '+r(Y(p.v),1);});
  s+='<path d="'+d+'" fill="none" stroke="'+C.acc+'" stroke-width="2.5"/>';
  pts.forEach(function(p,i){s+='<circle cx="'+X(i)+'" cy="'+Y(p.v)+'" r="5" fill="'+C.acc+'"/>';if(pts.length<=8||i===0||i===pts.length-1)s+=t(X(i),T+h+16,p.d,{size:10,anchor:'middle',fill:C.dim});});
  return svg(W,H,'Your saved attempts ('+unit+')',s);
}

/* ───────────────────────── Calculators ───────────────────────── */
var CALC={};

/* 20 m multistage fitness test */
CALC.msft={name:'20 m multistage fitness test',unit:'mL/kg/min',main:'VO₂max estimate',
  init:function(){
    var lv=$('fl-level'),sh=$('fl-shuttle');if(!lv||!sh)return;
    function fill(){var n=N.msftShuttles[(+lv.value||1)-1],cur=+sh.value||1;sh.innerHTML='';for(var i=1;i<=n;i++){var o=document.createElement('option');o.value=i;o.textContent=i;sh.appendChild(o);}sh.value=Math.min(cur,n);}
    lv.addEventListener('change',fill);fill();
  },
  compute:function(){
    var L=val('fl-level'),S=val('fl-shuttle'),age=val('fl-age'),sex=sel('fl-sex');
    if(!(L>=1&&L<=21))return {err:'Choose the level you reached (1 to 21).'};
    var n=N.msftShuttles[L-1];if(!(S>=1&&S<=n))return {err:'Level '+L+' has '+n+' shuttles. Choose a shuttle from 1 to '+n+'.'};
    if(!(age>=9&&age<=90))return {err:'Enter an age from 9 to 90.'};
    var cum=0;for(var i=0;i<L-1;i++)cum+=N.msftShuttles[i];var laps=cum+S,dist=laps*20;
    var done=S===n?L:L-1;if(done<1)return {err:'Complete level 1 for a VO₂max estimate. The equations use the speed of the last completed level.'};
    var spd=8.0+0.5*done,ageI=Math.floor(age);
    var leger=ageI<=17?31.025+3.238*spd-3.248*ageI+0.1536*ageI*spd:6.0*spd-24.4;
    var flouris=3.46*(L+S/(L*0.4325+7.0048))+12.2;
    var ref,chart,ptxt,rt,grp;
    if(ageI<=17){
      var vs=N.srtLaps[sex][ageI],o=pctFrom(laps,P11,vs);rt=rating(o.p);grp=(sex==='f'?'girls':'boys')+' aged '+ageI;
      ptxt='Your score of '+laps+' shuttles puts you '+pctText(o)+' for '+grp+'. The median (50th percentile) is '+vs[5]+' shuttles.';
      chart=stripChart(o.p,(o.below?'< ':o.above?'> ':'')+ord(o.p)+' percentile')+curveChart(N.srtLaps[sex],ageI,laps,'Shuttles completed',grp);
      ref='tomk';
    }else{
      var R=vo2Ref(leger,ageI,sex);rt=rating(R.o.p);grp=R.group;
      ptxt='Your estimated VO₂max of '+fmt(leger,1)+' mL/kg/min is '+pctText(R.o)+' for '+grp+' (mean '+fmt(R.mu,1)+'). '+R.note;
      chart=stripChart(R.o.p,(R.o.below?'< ':R.o.above?'> ':'')+ord(R.o.p)+' percentile')+bellChart(R.mu,R.sd,leger,'mL/kg/min',grp);
      ref='loe';
    }
    return {
      main:leger,mainTxt:fmt(leger,1),unit:'mL/kg/min',rating:rt,ptxt:ptxt,chart:chart,
      rows:[['Score','Level '+L+', shuttle '+S],['Total shuttles',laps],['Distance covered',fmt(dist,0)+' m'],['Speed at last completed level','Level '+done+': '+fmt(spd,1)+' km/h'],
        ['VO₂max: Léger et al. (1988) '+(ageI<=17?'child and youth equation':'adult equation'),fmt(leger,1)+' mL/kg/min'],
        ['VO₂max: Ramsbottom protocol (Flouris et al., 2005)',fmt(flouris,1)+' mL/kg/min'],['Compared with',grp],['Rating',rt.t]],
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Level',L],['Shuttle',S]],
      method:'20 m multistage fitness test. VO₂max estimated from the speed of the last completed level ('+fmt(spd,1)+' km/h) using the Léger et al. (1988) '+(ageI<=17?'child and youth':'adult')+' equation.',
      refs:ref==='tomk'?['leger','ramsbottom','flouris','tomk']:['leger','ramsbottom','flouris','loe'],short:'Level '+L+'.'+S
    };
  }
};

/* Cooper 12-minute run */
CALC.cooper={name:'Cooper 12-minute run test',unit:'mL/kg/min',main:'VO₂max estimate',
  compute:function(){
    var d=val('fl-dist'),u=sel('fl-dunit'),age=val('fl-age'),sex=sel('fl-sex');
    if(!(d>0))return {err:'Enter the distance covered in 12 minutes.'};
    var m=u==='km'?d*1000:u==='mi'?d*1609.344:d;
    if(m<800||m>5500)return {err:'Enter a distance between 800 m and 5,500 m'+(u==='mi'?' (0.5 to 3.4 miles)':u==='km'?' (0.8 to 5.5 km)':'')+'. Check the units.'};
    if(!(age>=9&&age<=90))return {err:'Enter an age from 9 to 90.'};
    var ageI=Math.floor(age),vo2=(m-504.9)/44.73,kmh=m/1000*5,pace=12/(m/1000);
    var R=vo2Ref(vo2,ageI,sex);if(!R)return {err:'Normative data start at age 9.'};
    var rt=rating(R.o.p),need=44.73*R.p50+504.9;
    var chart=stripChart(R.o.p,(R.o.below?'< ':R.o.above?'> ':'')+ord(R.o.p)+' percentile')+(R.kind==='normal'?bellChart(R.mu,R.sd,vo2,'mL/kg/min',R.group):curveChart(N.srtVO2[sex],ageI,vo2,'VO₂ (mL/kg/min)',R.group));
    var pm=Math.floor(pace),ps=Math.round((pace-pm)*60);if(ps===60){pm++;ps=0;}
    return {main:vo2,mainTxt:fmt(vo2,1),unit:'mL/kg/min',rating:rt,chart:chart,
      ptxt:'Your estimated VO₂max of '+fmt(vo2,1)+' mL/kg/min is '+pctText(R.o)+' for '+R.group+'. The median for this group is '+fmt(R.p50,1)+' mL/kg/min, which equals about '+fmt(Math.round(need/10)*10,0)+' m in 12 minutes. '+R.note,
      rows:[['Distance',fmt(m,0)+' m ('+fmt(m/1609.344,2)+' miles)'],['Average speed',fmt(kmh,1)+' km/h'],['Average pace',pm+':'+(ps<10?'0':'')+ps+' per km'],['VO₂max: Cooper (1968)',fmt(vo2,1)+' mL/kg/min'],['Compared with',R.group],['Rating',rt.t]],
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Distance (m)',Math.round(m)]],
      method:'Cooper 12-minute run. VO₂max = (distance in metres − 504.9) ÷ 44.73 (Cooper, 1968).',
      refs:['cooper',R.src],short:fmt(m,0)+' m'};
  }
};

/* Karvonen heart rate reserve */
var HRF={fox:{n:'220 − age (Fox et al., 1971)',f:function(a){return 220-a;}},tanaka:{n:'208 − 0.7 × age (Tanaka et al., 2001)',f:function(a){return 208-0.7*a;}},gellish:{n:'207 − 0.7 × age (Gellish et al., 2007)',f:function(a){return 207-0.7*a;}},nes:{n:'211 − 0.64 × age (Nes et al., 2013)',f:function(a){return 211-0.64*a;}}};
CALC.karvonen={name:'Karvonen heart rate zones',unit:'bpm',main:'Target heart rate',
  init:function(){var s=$('fl-int'),o=$('fl-int-out');if(s&&o){var u=function(){o.textContent=s.value+'%';};s.addEventListener('input',u);u();}},
  compute:function(){
    var age=val('fl-age'),sex=sel('fl-sex'),rhr=val('fl-rhr'),meas=val('fl-hrmax'),fk=sel('fl-formula'),I=val('fl-int')/100;
    if(!(age>=10&&age<=90))return {err:'Enter an age from 10 to 90.'};
    if(!(rhr>=30&&rhr<=120))return {err:'Enter a resting heart rate between 30 and 120 beats per minute.'};
    if(!isNaN(meas)&&!(meas>=120&&meas<=230))return {err:'A measured maximum heart rate should be between 120 and 230 bpm. Leave it blank to use a formula.'};
    var ageI=Math.floor(age),pred=HRF[fk]||HRF.fox,max=!isNaN(meas)?meas:pred.f(ageI);
    if(max<=rhr+20)return {err:'Maximum heart rate must be well above resting heart rate. Check both values.'};
    var hrr=max-rhr,thr=rhr+I*hrr,zones=[];
    [[.5,.6,'Very light / recovery'],[.6,.7,'Light: aerobic base'],[.7,.8,'Moderate: aerobic endurance'],[.8,.9,'Hard: threshold'],[.9,1,'Maximal: anaerobic']].forEach(function(z){zones.push({lo:rhr+z[0]*hrr,hi:rhr+z[1]*hrr,n:z[2],a:z[0],b:z[1]});});
    var chart=zoneChart(rhr,max,zones,thr,I);
    var items=[];Object.keys(HRF).forEach(function(k){items.push({l:k==='fox'?'220 − age':k==='tanaka'?'Tanaka':k==='gellish'?'Gellish':'Nes',v:HRF[k].f(ageI),hi:isNaN(meas)&&k===fk});});
    if(!isNaN(meas))items.push({l:'Your measured max',v:meas,hi:true});
    var hb=ageI>=18?band(N.adultHRmax[sex],Math.max(20,ageI)):null;
    if(hb)items.push({l:'Measured average ('+(sex==='f'?'women':'men')+')',v:hb[2],col:C.acc});
    chart+='<h3 class="fl-ch">Maximum heart rate: formulas compared</h3>'+barChart(items,'bpm',0,'Predicted maximum heart rate by formula');
    var rb=band(N.rhr[sex],Math.max(9,ageI)),ro=pctFrom(rhr,N.rhrP,rb[2]),lab=rb[1]>150?rb[0]+' and over':rb[0]+'–'+rb[1];
    var grp=(sex==='f'?'females':'males')+' aged '+lab;
    var ztab=zones.map(function(z,k){return ['Zone '+(k+1)+' ('+Math.round(z.a*100)+'–'+Math.round(z.b*100)+'% HRR): '+z.n,Math.round(z.lo)+'–'+Math.round(z.hi)+' bpm'];});
    return {main:thr,mainTxt:fmt(thr,0),unit:'bpm',rating:null,chart:chart,
      ptxt:'Your resting heart rate of '+Math.round(rhr)+' bpm is '+pctText(ro)+' for '+grp+' in a large US survey, where the median is '+rb[2][3]+' bpm (Ostchega et al., 2011). A lower resting heart rate often goes with better aerobic fitness, but it is also affected by sleep, stress, caffeine, illness and genetics, so it is not a diagnosis. A lower percentile simply means a lower resting heart rate than most people in that group. If your resting heart rate is often above 100 bpm, or below 40 bpm and you feel dizzy or faint, speak to your school nurse or GP.'+(hb?' Measured maximum heart rate in healthy '+(sex==='f'?'women':'men')+' aged '+(hb[1]>150?hb[0]+'+':hb[0]+'–'+hb[1])+' averaged '+hb[2]+' ± '+hb[3]+' bpm (Loe et al., 2013), so any formula can be out by 10 bpm or more for an individual.'+(ageI<20?' There are no measured values for under-20s in that study, so the 20\u201329 group is shown.':''):' The age-based formulas were developed on adults. In children and teenagers maximum heart rate changes little with age, so a measured maximum is better if you have one.'),
      rows:[['Maximum heart rate',Math.round(max)+' bpm ('+(!isNaN(meas)?'measured':pred.n)+')'],['Aerobic training zone (60\u201380% of max HR, the GCSE/CNAT method)',Math.round(.6*max)+'\u2013'+Math.round(.8*max)+' bpm'],['Anaerobic training zone (80\u201390% of max HR)',Math.round(.8*max)+'\u2013'+Math.round(.9*max)+' bpm'],['Heart rate reserve (max − resting)',Math.round(hrr)+' bpm'],['Training intensity',Math.round(I*100)+'% of HRR'],['Target heart rate (Karvonen)',Math.round(thr)+' bpm'],['Same % of max HR, for comparison',Math.round(I*max)+' bpm'],
        ['ACSM moderate intensity (40–59% HRR)',Math.round(rhr+.4*hrr)+'–'+Math.round(rhr+.59*hrr)+' bpm'],['ACSM vigorous intensity (60–89% HRR)',Math.round(rhr+.6*hrr)+'–'+Math.round(rhr+.89*hrr)+' bpm']].concat(ztab),
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Resting HR (bpm)',Math.round(rhr)],['Max HR (bpm)',Math.round(max)],['Intensity (% HRR)',Math.round(I*100)]],
      method:'Karvonen method: target HR = resting HR + intensity × (max HR − resting HR) (Karvonen et al., 1957). Max HR '+(!isNaN(meas)?'measured.':'predicted with '+pred.n+'.'),
      refs:['karvonen','acsm',fk==='tanaka'?'tanaka':fk==='gellish'?'gellish':fk==='nes'?'nes':'fox','ostchega'].concat(hb?['loe']:[]),short:Math.round(thr)+' bpm at '+Math.round(I*100)+'%'};
  }
};

/* One-repetition maximum */
var RMF=[
  ['Epley (1985)',function(w,r){return w*(1+r/30);}],
  ['Brzycki (1993)',function(w,r){return w*36/(37-r);}],
  ['Lander (1985)',function(w,r){return 100*w/(101.3-2.67123*r);}],
  ['Lombardi (1989)',function(w,r){return w*Math.pow(r,0.10);}],
  ['Mayhew et al. (1992)',function(w,r){return 100*w/(52.2+41.9*Math.exp(-0.055*r));}],
  ["O'Connor et al. (1989)",function(w,r){return w*(1+0.025*r);}],
  ['Wathen (1994)',function(w,r){return 100*w/(48.8+53.8*Math.exp(-0.075*r));}]
];
CALC.onerm={name:'One-rep max (1RM) calculator',unit:'kg',main:'Estimated 1RM',
  compute:function(){
    var w=val('fl-load'),reps=val('fl-reps'),u=sel('fl-wunit'),bm=val('fl-bm'),ex=sel('fl-ex')||'Lift';
    if(!(w>0&&w<=1000))return {err:'Enter the load you lifted.'};
    if(!(reps>=1&&reps<=15&&Math.floor(reps)===reps))return {err:'Enter a whole number of repetitions from 1 to 15.'};
    var est=RMF.map(function(f){return {l:f[0],v:reps===1?w:f[1](w,reps)};});
    var sum=0,lo=Infinity,hi=-Infinity;est.forEach(function(e){sum+=e.v;lo=Math.min(lo,e.v);hi=Math.max(hi,e.v);});
    var mean=sum/est.length,dp=1;
    var items=est.map(function(e){return {l:e.l,v:e.v};});items.push({l:'Average of all seven',v:mean,hi:true});
    var chart='<h3 class="fl-ch">Seven equations compared</h3>'+barChart(items,u,1,'Estimated one-rep max by equation');
    var loads=[100,95,90,85,80,75,70,65,60,55,50].map(function(p){return [p+'% 1RM',fmt(mean*p/100,1)+' '+u];});
    var rows=[['Exercise',ex],['Lifted',fmt(w,1)+' '+u+' × '+reps+' rep'+(reps>1?'s':'')]];
    est.forEach(function(e){rows.push([e.l,fmt(e.v,1)+' '+u]);});
    rows.push(['Average estimate',fmt(mean,1)+' '+u]);rows.push(['Spread between equations',fmt(lo,1)+'–'+fmt(hi,1)+' '+u]);
    var rel='';
    if(bm>0){var ratio=mean/bm;rows.push(['Relative strength (1RM ÷ body mass)',fmt(ratio,2)+' × body mass']);rel=' Your relative strength is '+fmt(ratio,2)+' times your body mass, which lets you compare with people of a different size.';}
    var note=reps>10?'Above 10 reps the equations disagree more and become less accurate (Mayhew et al., 2008), so use a heavier load for 3\u201310 reps if you can.':'With 10 or fewer reps the equations usually agree closely. The spread above shows how much they differ for your lift.';
    var lt='<div class="fl-table-wrap"><table class="fl-table"><thead><tr><th>% of 1RM</th><th>Load</th></tr></thead><tbody>'+loads.map(function(l){return '<tr><td>'+l[0]+'</td><td>'+l[1]+'</td></tr>';}).join('')+'</tbody></table></div>';
    return {main:mean,mainTxt:fmt(mean,1),unit:u,rating:null,chart:chart+'<h3 class="fl-ch">Training loads from your estimate</h3>'+lt,
      ptxt:note+rel+' There are no reliable published percentile norms that cover every lift, age and training background, so this calculator compares the equations rather than rating your score.',
      rows:rows,inputs:[['Exercise',ex],['Load ('+u+')',w],['Reps',reps]].concat(bm>0?[['Body mass ('+u+')',bm]]:[]),
      method:'Repetitions-to-fatigue test. 1RM estimated with seven published equations and averaged. '+(reps===1?'A single repetition is already a 1RM, so every equation returns the load lifted.':''),
      refs:['epley','brzycki','lander','lombardi','mayhew','oconner','wathen','lesuer','mayhew08','acsmrt'],short:ex+' '+fmt(mean,1)+' '+u};
  }
};

/* BMR and total daily energy expenditure */
function schofield(sex,age,W){
  var t=sex==='f'?[[10,17,13.384,692.6],[18,29,14.818,486.6],[30,59,8.126,845.6],[60,200,9.082,658.5]]:[[10,17,17.686,658.2],[18,29,15.057,692.2],[30,59,11.472,873.1],[60,200,11.711,587.7]];
  var b=band(t,age);return b?b[2]*W+b[3]:NaN;
}
CALC.bmr={name:'BMR and daily energy calculator',unit:'kcal/day',main:'Basal metabolic rate',
  init:function(){var s=$('fl-units');if(!s)return;var u=function(){var imp=sel('fl-units')==='imp';document.querySelectorAll('[data-u]').forEach(function(e){e.hidden=(e.getAttribute('data-u')==='imp')!==imp;});};s.addEventListener('change',u);u();},
  compute:function(){
    var sex=sel('fl-sex'),age=val('fl-age'),imp=sel('fl-units')==='imp',H,W;
    if(imp){var ft=val('fl-ft'),inch=val('fl-in')||0,st=val('fl-st'),lb=val('fl-lb')||0;H=(ft*12+inch)*2.54;W=(st*14+lb)*0.45359237;}
    else{H=val('fl-cm');W=val('fl-kg');}
    var bf=val('fl-bf'),pal=parseFloat(sel('fl-pal'));
    if(!(age>=10&&age<=90))return {err:'Enter an age from 10 to 90.'};
    if(!(H>=120&&H<=230))return {err:'Enter a height between 120 and 230 cm (about 3 ft 11 in to 7 ft 7 in).'};
    if(!(W>=25&&W<=250))return {err:'Enter a body mass between 25 and 250 kg (about 4 to 39 stone).'};
    if(!isNaN(bf)&&!(bf>=3&&bf<=60))return {err:'Body fat should be between 3% and 60%, or leave it blank.'};
    var ageI=Math.floor(age);
    var mif=10*W+6.25*H-5*ageI+(sex==='f'?-161:5);
    var hb=sex==='f'?447.593+9.247*W+3.098*H-4.330*ageI:88.362+13.397*W+4.799*H-5.677*ageI;
    var sch=schofield(sex,ageI,W);
    var km=!isNaN(bf)?370+21.6*W*(1-bf/100):NaN;
    var head=ageI<18?sch:mif,headN=ageI<18?'Schofield (1985)':'Mifflin–St Jeor (1990)';
    var items=[{l:'Mifflin–St Jeor',v:mif,hi:ageI>=18},{l:'Harris–Benedict (revised)',v:hb},{l:'Schofield',v:sch,hi:ageI<18}];if(!isNaN(km))items.push({l:'Katch–McArdle',v:km});
    var palB=[['Sedentary or light activity',1.40,1.69],['Active or moderately active',1.70,1.99],['Vigorous or very active',2.00,2.40]];
    var tdee=head*pal;
    var chart='<h3 class="fl-ch">BMR: equations compared</h3>'+barChart(items,'kcal',0,'Basal metabolic rate by equation')+
      '<h3 class="fl-ch">Daily energy expenditure by activity level</h3>'+barChart(palB.map(function(b){return {l:b[0].split(' ')[0]+' (PAL '+b[1].toFixed(2)+'–'+b[2].toFixed(2)+')',v:head*(b[1]+b[2])/2,hi:pal>=b[1]&&pal<=b[2]};}),'kcal',0,'Estimated daily energy expenditure by physical activity level');
    var rows=[['Height',fmt(H,1)+' cm'],['Body mass',fmt(W,1)+' kg'],['BMR: Mifflin–St Jeor (1990)',fmt(mif,0)+' kcal/day'],['BMR: revised Harris–Benedict (Roza and Shizgal, 1984)',fmt(hb,0)+' kcal/day'],['BMR: Schofield (1985)',fmt(sch,0)+' kcal/day']];
    if(!isNaN(km))rows.push(['BMR: Katch–McArdle (uses fat-free mass '+fmt(W*(1-bf/100),1)+' kg)',fmt(km,0)+' kcal/day']);
    rows.push(['BMR used for daily estimate',headN+': '+fmt(head,0)+' kcal/day ('+fmt(head*4.184/1000,1)+' MJ)']);
    rows.push(['Physical activity level (PAL)',pal.toFixed(2)]);rows.push(['Estimated daily energy expenditure',fmt(tdee,0)+' kcal/day ('+fmt(tdee*4.184/1000,1)+' MJ)']);
    var spread=Math.max.apply(null,items.map(function(i){return i.v;}))-Math.min.apply(null,items.map(function(i){return i.v;}));
    return {main:head,mainTxt:fmt(head,0),unit:'kcal/day',rating:null,chart:chart,
      ptxt:'The equations differ by '+fmt(spread,0)+' kcal/day for you, which shows that every BMR equation is an estimate with an error of roughly 10% for an individual. '+(ageI<18?'You are under 18, so the Schofield equation is used for the daily estimate: Mifflin–St Jeor and Harris–Benedict were developed on adults. ':'')+'Daily energy expenditure = BMR × PAL. A typical PAL for most people is 1.4 to 2.0 (FAO/WHO/UNU, 2004).',
      rows:rows,inputs:[['Age',ageI],['Sex',sexWord(sex)],['Height (cm)',r(H,1)],['Body mass (kg)',r(W,1)],['PAL',pal]].concat(isNaN(bf)?[]:[['Body fat (%)',bf]]),
      method:'Resting energy estimated with prediction equations; daily energy expenditure = BMR × physical activity level (PAL).',
      refs:['mifflin','roza','schofield','fao','katch'],short:fmt(head,0)+' kcal BMR'};
  }
};

/* ───────────────────────── Page wiring ───────────────────────── */
var root=document.querySelector('[data-fl-calc]');if(!root)return;
var key=root.getAttribute('data-fl-calc'),K=CALC[key];if(!K)return;
var REFS={};try{REFS=JSON.parse(($('fl-refs')||{}).textContent||'{}');}catch(e){}
var last=null,tracked=false;
function track(a){try{if(window.umami&&umami.track)umami.track('fitness-lab',{calc:key,action:a});}catch(e){}}
function store(){try{return JSON.parse(localStorage.getItem('sss-fl-'+key)||'[]');}catch(e){return [];}}
function save(list){try{localStorage.setItem('sss-fl-'+key,JSON.stringify(list.slice(-50)));return true;}catch(e){return false;}}

function render(){
  var ch=$('fl-chart');CW=Math.round(clamp(ch&&ch.clientWidth?ch.clientWidth:640,300,640));
  var res;try{res=K.compute();}catch(e){res={err:'Something went wrong with that calculation. Please check your inputs.'};}
  var out=$('fl-out'),err=$('fl-err');
  if(res.err){last=null;err.textContent=res.err;err.hidden=false;out.classList.add('fl-empty');$('fl-main').innerHTML='<span class="fl-big">\u2013</span>';$('fl-rating').hidden=true;$('fl-rows').innerHTML='';$('fl-chart').innerHTML='';$('fl-norm').textContent='Results will appear here when the details on the left are complete. '+res.err;return;}
  err.hidden=true;out.classList.remove('fl-empty');last=res;
  $('fl-main').innerHTML='<span class="fl-big">'+res.mainTxt+'</span> <span class="fl-unit">'+esc(res.unit)+'</span>';
  var rb=$('fl-rating');if(res.rating){rb.textContent=res.rating.t;rb.className='fl-rating '+res.rating.c;rb.hidden=false;}else rb.hidden=true;
  $('fl-rows').innerHTML=res.rows.map(function(x){return '<tr><th scope="row">'+esc(x[0])+'</th><td>'+esc(x[1])+'</td></tr>';}).join('');
  $('fl-norm').textContent=res.ptxt;
  $('fl-chart').innerHTML=res.chart;
  if(!tracked){tracked=true;track('calculate');}
}
function reportText(){
  if(!last)return '';
  var L=['Simply Sport Science Fitness Lab: '+K.name,'Date: '+today(),''];
  L.push('Inputs');last.inputs.forEach(function(i){L.push('  '+i[0]+': '+i[1]);});L.push('');
  L.push('Results');L.push('  '+K.main+': '+last.mainTxt+' '+last.unit+(last.rating?' ('+last.rating.t+')':''));
  last.rows.forEach(function(x){L.push('  '+x[0]+': '+x[1]);});L.push('');
  L.push('Comparison');L.push('  '+last.ptxt);L.push('');L.push('Method');L.push('  '+last.method);L.push('');
  L.push('References');last.refs.forEach(function(k){if(REFS[k])L.push('  '+REFS[k]);});
  L.push('');L.push('Calculated at '+location.href.split('#')[0]);
  return L.join('\n');
}
function copyText(s,btn){
  function ok(){var o=btn.textContent;btn.textContent='Copied ✓';setTimeout(function(){btn.textContent=o;},1800);}
  function fallback(){var ta=document.createElement('textarea');ta.value=s;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){alertBox('Select and copy the text below.',s);}document.body.removeChild(ta);}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(s).then(ok,fallback);}else fallback();
}
function alertBox(msg,s){var b=$('fl-copybox');if(!b)return;b.hidden=false;b.querySelector('p').textContent=msg;b.querySelector('textarea').value=s;}
function csvCell(v){v=String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function download(){
  if(!last)return;
  var hist=store(),rows=[],head=['Date','Test'].concat(last.inputs.map(function(i){return i[0];})).concat([K.main+' ('+last.unit+')','Rating']);
  rows.push(head);
  hist.forEach(function(h){rows.push([h.d,K.name].concat(h.in||[]).concat([h.v,h.rt||'']));});
  rows.push([new Date().toISOString().slice(0,10),K.name].concat(last.inputs.map(function(i){return i[1];})).concat([r(last.main,1),last.rating?last.rating.t:'']));
  rows.push([]);rows.push(['Detailed results for the latest calculation']);last.rows.forEach(function(x){rows.push([x[0],x[1]]);});
  rows.push([]);rows.push(['Method',last.method]);last.refs.forEach(function(k){if(REFS[k])rows.push(['Reference',REFS[k]]);});
  var csv='﻿'+rows.map(function(rw){return rw.map(csvCell).join(',');}).join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='fitness-lab-'+key+'-'+new Date().toISOString().slice(0,10)+'.csv';
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
  track('csv');
}
function drawHistory(){
  var box=$('fl-hist');if(!box)return;var h=store();
  if(!h.length){box.innerHTML='<p class="fl-muted">No saved attempts yet. Press <b>Save attempt</b> after a test to track your progress on this device.</p>';return;}
  var s=h.length>=2?historyChart(h.map(function(x){return {v:x.v,d:x.d.slice(5)};}),K.unit):'';
  s+='<div class="fl-table-wrap"><table class="fl-table"><thead><tr><th>Date</th><th>Attempt</th><th>'+esc(K.main)+'</th><th><span class="fl-sr">Delete</span></th></tr></thead><tbody>'+
    h.map(function(x,i){return '<tr><td>'+esc(x.d)+'</td><td>'+esc(x.s)+'</td><td>'+fmt(x.v,1)+'</td><td><button type="button" class="fl-del" data-i="'+i+'" aria-label="Delete attempt from '+esc(x.d)+'">×</button></td></tr>';}).reverse().join('')+'</tbody></table></div>'+
    '<button type="button" class="fl-btn fl-ghost" id="fl-clear">Clear all saved attempts</button>';
  box.innerHTML=s;
  box.querySelectorAll('.fl-del').forEach(function(b){b.onclick=function(){var l=store();l.splice(+b.getAttribute('data-i'),1);save(l);drawHistory();};});
  var c=$('fl-clear');if(c)c.onclick=function(){if(save([]))drawHistory();};
}

if(K.init)K.init();
root.querySelectorAll('input,select').forEach(function(e){e.addEventListener('input',render);e.addEventListener('change',render);});
var f=root.querySelector('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();render();});
$('fl-copy').onclick=function(){if(last){copyText(reportText(),this);track('copy');}};
$('fl-csv').onclick=download;
$('fl-print').onclick=function(){if(last){track('print');window.print();}};
$('fl-save').onclick=function(){
  if(!last)return;var l=store();
  l.push({d:new Date().toISOString().slice(0,10),s:last.short,v:r(last.main,1),in:last.inputs.map(function(i){return i[1];}),rt:last.rating?last.rating.t:''});
  var b=this,o=b.textContent;if(save(l)){b.textContent='Saved ✓';drawHistory();track('save');}else b.textContent='Saving is blocked in this browser';
  setTimeout(function(){b.textContent=o;},1800);
};
var pd=$('fl-print-date');if(pd)pd.textContent=today();
document.querySelectorAll('.fl-today').forEach(function(e){e.textContent=today();});
render();drawHistory();
var lastW=CW,rt=0;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var c=$('fl-chart');var w=Math.round(clamp(c&&c.clientWidth?c.clientWidth:640,300,640));if(Math.abs(w-lastW)>24){lastW=w;render();drawHistory();}},150);});

/* Expose for tests. */
window.SSS_FL={N:N,CALC:CALC,pctFrom:pctFrom,pctNormal:pctNormal,schofield:schofield,HRF:HRF,RMF:RMF};
})();
