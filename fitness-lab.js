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
    s+=t(L+bw+8,by+15,i.txt||(fmt(i.v,dp)+(unit?' '+unit:'')),{size:12,weight:700,fill:i.hi?C.you:C.txt});});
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
CALC.msft={name:'20 m multistage fitness test',unit:'mL/kg/min',main:'VO₂max estimate',group:{better:'high',label:'shuttles',dp:0},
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
      main:leger,gv:laps,mainTxt:fmt(leger,1),unit:'mL/kg/min',rating:rt,ptxt:ptxt,chart:chart,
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
CALC.cooper={name:'Cooper 12-minute run test',unit:'mL/kg/min',main:'VO₂max estimate',group:{better:'high',label:'distance (m)',dp:0},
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
    return {main:vo2,gv:m,mainTxt:fmt(vo2,1),unit:'mL/kg/min',rating:rt,chart:chart,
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
CALC.onerm={name:'One-rep max (1RM) calculator',unit:'kg',main:'Estimated 1RM',group:{better:'high',label:'estimated 1RM'},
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
    return {main:mean,gv:mean,mainTxt:fmt(mean,1),unit:u,rating:null,chart:chart+'<h3 class="fl-ch">Training loads from your estimate</h3>'+lt,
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

/* ───────────────────────── Phase 2: normative data ───────────────────────── */
/* Tomkinson GR et al. (2018) Br J Sports Med 52:1445-1456. European Eurofit centiles, ages 9-17. */
N.eurGrip={
  m:{9:[8.6,10.1,11.9,13.2,14.3,15.3,16.4,17.5,18.8,20.6,22.1],10:[9.5,11.1,13.0,14.5,15.7,16.8,18.0,19.2,20.6,22.6,24.2],11:[10.8,12.6,14.8,16.4,17.7,19.0,20.3,21.6,23.2,25.4,27.2],12:[13.1,15.2,17.7,19.6,21.2,22.6,24.1,25.7,27.6,30.1,32.3],13:[16.9,19.4,22.5,24.7,26.6,28.4,30.2,32.1,34.3,37.4,39.9],14:[21.6,24.5,27.9,30.4,32.6,34.6,36.6,38.7,41.2,44.7,47.6],15:[25.9,28.9,32.5,35.2,37.4,39.5,41.6,43.9,46.5,50.1,53.2],16:[29.1,32.1,35.8,38.5,40.7,42.9,45.0,47.2,49.9,53.6,56.7],17:[31.3,34.3,38.0,40.6,42.9,45.0,47.1,49.4,52.1,55.7,58.8]},
  f:{9:[7.2,8.7,10.4,11.6,12.6,13.6,14.6,15.6,16.8,18.5,19.9],10:[8.0,9.6,11.5,12.9,14.1,15.2,16.3,17.5,18.8,20.7,22.3],11:[9.4,11.2,13.4,14.9,16.3,17.5,18.8,20.1,21.7,23.9,25.6],12:[12.0,13.9,16.2,17.9,19.3,20.6,21.9,23.3,25.0,27.3,29.1],13:[16.1,18.0,20.3,21.9,23.3,24.6,25.9,27.3,29.0,31.2,33.1],14:[18.5,20.4,22.7,24.3,25.7,27.1,28.4,29.8,31.4,33.7,35.6],15:[19.1,21.1,23.5,25.2,26.7,28.0,29.4,30.8,32.5,34.9,36.8],16:[19.3,21.2,23.6,25.4,26.9,28.2,29.6,31.1,32.8,35.2,37.2],17:[19.4,21.4,23.8,25.5,27.0,28.4,29.8,31.3,33.0,35.5,37.4]}
};
/* Eurofit sit-and-reach (cm), where 15 cm = reaching the toes. */
N.eurSR={
  m:{9:[6.0,8.1,10.7,12.7,14.4,16.0,17.6,19.4,21.4,24.3,26.8],10:[6.0,8.1,10.8,12.7,14.4,16.1,17.7,19.4,21.5,24.5,26.9],11:[6.0,8.1,10.8,12.7,14.4,16.1,17.7,19.4,21.5,24.5,26.9],12:[6.0,8.2,10.8,12.8,14.5,16.1,17.8,19.6,21.7,24.6,27.1],13:[6.1,8.3,11.1,13.1,14.8,16.5,18.2,20.0,22.2,25.2,27.7],14:[6.7,9.1,12.1,14.3,16.2,18.0,19.9,21.9,24.2,27.5,30.3],15:[7.7,10.3,13.7,16.1,18.3,20.3,22.4,24.6,27.2,30.9,34.0],16:[8.4,11.1,14.6,17.1,19.3,21.4,23.6,25.9,28.6,32.4,35.6],17:[9.1,11.9,15.5,18.1,20.4,22.6,24.8,27.2,30.0,33.9,37.2]},
  f:{9:[7.9,10.2,13.1,15.2,16.9,18.6,20.3,22.1,24.2,27.2,29.6],10:[8.5,10.8,13.7,15.7,17.5,19.2,20.9,22.7,24.8,27.7,30.1],11:[9.4,11.7,14.5,16.6,18.4,20.1,21.7,23.5,25.6,28.6,31.0],12:[10.6,12.9,15.8,17.9,19.7,21.4,23.1,24.9,27.1,30.0,32.5],13:[11.9,14.4,17.3,19.5,21.3,23.1,24.8,26.7,28.9,31.9,34.4],14:[13.1,15.6,18.6,20.8,22.7,24.5,26.3,28.2,30.4,33.5,36.1],15:[13.9,16.4,19.5,21.7,23.6,25.4,27.2,29.1,31.3,34.4,37.0],16:[14.4,16.9,20.0,22.2,24.1,25.9,27.6,29.5,31.8,34.9,37.5],17:[14.7,17.2,20.3,22.5,24.4,26.1,27.9,29.8,32.1,35.2,37.8]}
};
/* Dodds RM et al. (2014) PLoS ONE 9(12):e113637 (CC BY). Grip strength centiles 10,25,50,75,90 (kg) by age. */
N.doddsP=[10,25,50,75,90];
N.dodds={
  m:{5:[6,7,8,9,10],10:[12,15,17,20,22],15:[21,25,29,33,38],20:[30,35,40,46,52],25:[36,41,48,55,61],30:[38,44,51,58,64],35:[39,45,51,58,64],40:[38,44,50,57,63],45:[36,42,49,56,61],50:[35,41,48,54,60],55:[34,40,47,53,59],60:[33,39,45,51,56],65:[31,37,43,48,53],70:[29,34,39,44,49],75:[26,31,35,41,45],80:[23,27,32,37,42],85:[19,24,29,33,38],90:[16,20,25,29,33]},
  f:{5:[6,7,8,9,10],10:[12,14,16,19,21],15:[17,20,24,27,30],20:[21,24,28,32,36],25:[23,26,30,35,38],30:[24,27,31,35,39],35:[23,27,31,35,39],40:[23,27,31,35,39],45:[22,26,30,34,38],50:[21,25,29,33,37],55:[19,23,28,32,35],60:[18,22,27,31,34],65:[17,21,25,29,33],70:[16,20,24,27,31],75:[14,18,21,25,28],80:[13,16,19,23,26],85:[11,14,17,20,23],90:[9,11,14,17,20]}
};
function doddsAt(sex,age){
  var a=clamp(age,5,90);if(a>=18&&a<20)a=20;var lo=Math.floor(a/5)*5,hi=Math.min(90,lo+5),A=N.dodds[sex][lo],B=N.dodds[sex][hi];
  if(lo===hi)return A.slice();var f=(a-lo)/5;return A.map(function(v,i){return v+(B[i]-v)*f;});
}

/* ───────────────────────── Phase 2: charts ───────────────────────── */
/* Value on a scale of labelled bands. bands:[{lo,hi,t,col}] lo/hi are the drawn domain limits of each band. */
function bandChart(v,bands,lab,dp){
  var W=CW,H=118,L=16,R=16,w=W-L-R,y=38,h=24,s='',mn=bands[0].lo,mx=bands[bands.length-1].hi;
  var X=function(x){return L+w*(clamp(x,mn,mx)-mn)/(mx-mn);};
  bands.forEach(function(b,i){var a=X(b.lo),c=X(b.hi),fs=CW<480?9.5:11;s+='<rect x="'+r(a,1)+'" y="'+y+'" width="'+r(Math.max(1,c-a-2),1)+'" height="'+h+'" rx="4" fill="'+b.col+'"/>';
    if(c-a>b.t.length*fs*0.56+4)s+=t((a+c)/2,y+h+(i%2&&CW<480?28:16),b.t,{size:fs,anchor:'middle',fill:C.dim});
    else if(c-a>18)s+=t((a+c)/2,y+h+(i%2?30:16),b.t,{size:fs,anchor:'middle',fill:C.dim});
    if(b.lo>mn)s+=t(a,y-5,fmt(b.lo,dp),{size:10,anchor:'middle',fill:C.dim});});
  var x=X(v);s+='<path d="M'+x+' '+(y-2)+' l-7 -12 h14z" fill="'+C.you+'"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+h)+'" stroke="'+C.you+'" stroke-width="3"/>';
  s+=t(clamp(x,60,W-60),14,lab,{size:12,anchor:'middle',weight:800,fill:C.you});
  return svg(W,H,lab+' on a scale of '+bands.map(function(b){return b.t;}).join(', '),s);
}
/* General centile curves. o={xs,p10,p50,p90,lo,hi,you:{x,y},xlab,ylab,group,bandLab} */
function curve2(o){
  var W=CW,H=300,L=44,R=CW<480?40:56,T=44,B=40,w=W-L-R,h=H-T-B,xs=o.xs,x0=xs[0],x1=xs[xs.length-1];
  var max=0;o.p90.concat([o.you.y]).forEach(function(v){max=Math.max(max,v);});max*=1.1;
  var X=function(a){return L+w*(a-x0)/(x1-x0);},Y=function(v){return T+h-h*v/max;},s='';
  var step=max>120?40:max>60?20:max>30?10:5;for(var g=0;g<=max;g+=step){s+='<line x1="'+L+'" y1="'+Y(g)+'" x2="'+(L+w)+'" y2="'+Y(g)+'" style="stroke:'+C.grid+'"/>'+t(L-8,Y(g)+4,g,{size:10,anchor:'end',fill:C.dim});}
  var lstep=xs.length>12?2:1;xs.forEach(function(a,i){if(i%lstep===0||i===xs.length-1)s+=t(X(a),T+h+16,a,{size:10,anchor:'middle',fill:C.dim});});
  s+=t(L+w/2,H-6,o.xlab||'Age (years)',{size:11,anchor:'middle',fill:C.dim});
  s+='<text transform="translate(13 '+(T+h/2)+') rotate(-90)" style="fill:'+C.dim+'" font-size="11" text-anchor="middle">'+esc(o.ylab)+'</text>';
  var area='';xs.forEach(function(a,i){area+=(i?'L':'M')+r(X(a),1)+' '+r(Y(o.hi[i]),1);});xs.slice().reverse().forEach(function(a,j){area+='L'+r(X(a),1)+' '+r(Y(o.lo[xs.length-1-j]),1);});
  s+='<path d="'+area+'Z" fill="rgba(179,139,255,.16)"/>';
  [[o.p10,'P10',C.dim,1],[o.p50,'P50',C.line,0],[o.p90,'P90',C.dim,1]].forEach(function(c){var d='';xs.forEach(function(a,i){d+=(i?'L':'M')+r(X(a),1)+' '+r(Y(c[0][i]),1);});s+='<path d="'+d+'" fill="none" style="stroke:'+c[2]+'" stroke-width="'+(c[3]?1.5:2.5)+'"'+(c[3]?' stroke-dasharray="4 4"':'')+'/>'+t(X(x1)+6,Y(c[0][xs.length-1])+4,c[1],{size:10.5,fill:c[2],weight:700});});
  var lg=T-26;s+='<line x1="'+L+'" y1="'+lg+'" x2="'+(L+18)+'" y2="'+lg+'" style="stroke:'+C.line+'" stroke-width="2.5"/>'+t(L+22,lg+4,'Median',{size:11,fill:C.dim});
  s+='<rect x="'+(L+78)+'" y="'+(lg-5)+'" width="16" height="10" fill="rgba(179,139,255,.3)"/>'+t(L+98,lg+4,o.bandLab||'Middle 60%',{size:11,fill:C.dim});
  s+='<circle cx="'+(L+176)+'" cy="'+lg+'" r="5" fill="'+C.you+'"/>'+t(L+185,lg+4,'You',{size:11,fill:C.dim});
  var ya=clamp(o.you.x,x0,x1);s+='<circle cx="'+X(ya)+'" cy="'+Y(o.you.y)+'" r="7" fill="'+C.you+'" stroke="#0E0A24" stroke-width="2"/>';
  return svg(W,H,'Centile curves for '+o.group+' with your result plotted',s);
}
function curveFromTable(tbl,ages,iLo,iHi){var o={xs:ages,p10:[],p50:[],p90:[],lo:[],hi:[]};ages.forEach(function(a){var v=tbl[a];o.p10.push(v[1]);o.p50.push(v[5]);o.p90.push(v[9]);o.lo.push(v[iLo]);o.hi.push(v[iHi]);});return o;}
/* Class comparison: each value as a dot, you highlighted. */
function classChart(vals,you,better,unit,dp){
  var W=CW,H=120,L=24,R=24,w=W-L-R,y=62,s='',all=vals.concat([you]),mn=Math.min.apply(null,all),mx=Math.max.apply(null,all),pad=(mx-mn)*0.08||Math.abs(mx)*0.05||1;mn-=pad;mx+=pad;
  var X=function(v){return L+w*(v-mn)/(mx-mn);},mean=vals.reduce(function(a,b){return a+b;},0)/vals.length;
  s+='<line x1="'+L+'" y1="'+y+'" x2="'+(L+w)+'" y2="'+y+'" style="stroke:'+C.grid+'" stroke-width="2"/>';
  var seen={};vals.forEach(function(v){var k=r(X(v),0),n=seen[k]=(seen[k]||0)+1;s+='<circle cx="'+X(v)+'" cy="'+(y-(n-1)*9)+'" r="5" fill="'+C.line+'" opacity=".85"/>';});
  s+='<line x1="'+X(mean)+'" y1="'+(y-34)+'" x2="'+X(mean)+'" y2="'+(y+12)+'" style="stroke:'+C.acc+'" stroke-width="2" stroke-dasharray="4 3"/>'+t(clamp(X(mean),40,W-40),y+28,'Class mean '+fmt(mean,dp),{size:11,anchor:'middle',fill:C.acc});
  s+='<circle cx="'+X(you)+'" cy="'+y+'" r="8" fill="'+C.you+'" stroke="#0E0A24" stroke-width="2"/>'+t(clamp(X(you),30,W-30),y-40,'You: '+fmt(you,dp),{size:12,anchor:'middle',weight:800,fill:C.you});
  s+=t(L,H-6,(better==='low'?'Faster / better ←':'')+fmt(mn+pad,dp),{size:10,fill:C.dim});s+=t(L+w,H-6,fmt(mx-pad,dp)+(better==='high'?' → better':''),{size:10,fill:C.dim,anchor:'end'});
  return svg(W,H,'Class results with your result highlighted',s);
}
var BC={red:'#7F1D1D',orange:'#9A3412',slate:'#3F3F77',green:'#065F46',green2:'#047857',amber:'#92400E'};
function pctRating(o){return rating(o.p);}

/* Youth (Eurofit) or adult (Dodds) comparison for grip strength. */
function gripRef(g,age,sex){
  if(age>=9&&age<=17){var a=Math.floor(age),vs=N.eurGrip[sex][a],o=pctFrom(g,P11,vs);var grp=(sex==='f'?'girls':'boys')+' aged '+a;
    return {o:o,group:grp,p50:vs[5],src:'tomk18',chart:curve2(Object.assign(curveFromTable(N.eurGrip[sex],[9,10,11,12,13,14,15,16,17],2,8),{you:{x:a,y:g},ylab:'Grip strength (kg)',group:grp}))};}
  var vs2=doddsAt(sex,age),o2=pctFrom(g,N.doddsP,vs2),xs=[],p10=[],p50=[],p90=[],lo=[],hi=[];
  for(var x=20;x<=90;x+=5){var v=N.dodds[sex][x];xs.push(x);p10.push(v[0]);lo.push(v[1]);p50.push(v[2]);hi.push(v[3]);p90.push(v[4]);}
  var grp2=(sex==='f'?'women':'men')+' aged '+(age<20?'20 (used for ages 18\u201319)':Math.floor(age));
  return {o:o2,group:grp2,p50:vs2[2],src:'dodds',chart:curve2({xs:xs,p10:p10,p50:p50,p90:p90,lo:lo,hi:hi,bandLab:'Middle 50%',you:{x:Math.max(20,age),y:g},ylab:'Grip strength (kg)',group:grp2})};
}
function minsec(m){var mm=Math.floor(m),ss=Math.round((m-mm)*60);if(ss===60){mm++;ss=0;}return mm+':'+(ss<10?'0':'')+ss;}
function parseList(s){return String(s||'').split(/[\s,;]+/).map(function(x){return parseFloat(x);}).filter(function(x){return isFinite(x);});}

/* ───────────────────────── Phase 2: calculators ───────────────────────── */
var HSB=[{lo:40,hi:55,t:'Poor',col:BC.red},{lo:55,hi:65,t:'Low average',col:BC.orange},{lo:65,hi:80,t:'High average',col:BC.slate},{lo:80,hi:90,t:'Good',col:BC.green},{lo:90,hi:110,t:'Excellent',col:BC.green2}];
CALC.harvard={name:'Harvard step test',unit:'',main:'Fitness index',dp:1,group:{better:'high',label:'fitness index'},
  init:function(){var s=$('fl-form');if(!s)return;var u=function(){var lng=sel('fl-form')==='long';document.querySelectorAll('[data-long]').forEach(function(e){e.hidden=!lng;});};s.addEventListener('change',u);u();},
  compute:function(){
    var d=val('fl-dur'),lng=sel('fl-form')==='long',p1=val('fl-p1'),p2=val('fl-p2'),p3=val('fl-p3');
    if(!(d>=10&&d<=300))return {err:'Enter how long you stepped, from 10 to 300 seconds (5 minutes is the full test).'};
    if(!(p1>=20&&p1<=120))return {err:'Enter the 30-second pulse count from 1 to 1.5 minutes after stopping (usually 30 to 90 beats).'};
    if(lng&&(!(p2>=20&&p2<=120)||!(p3>=20&&p3<=120)))return {err:'Enter all three 30-second pulse counts for the long form.'};
    var sum=lng?p1+p2+p3:p1,fi=lng?100*d/(2*sum):100*d/(5.5*p1),fiR=r(fi,1);
    var b=null;HSB.forEach(function(x){if(fiR>=x.lo&&(fiR<x.hi||x.hi===110))b=x;});if(fiR>=110)b=HSB[4];if(fiR<55)b=HSB[0];
    var rt=lng?{t:b.t,c:b===HSB[0]?'q1':b===HSB[1]?'q2':b===HSB[2]?'q3':b===HSB[3]?'q4':'q5'}:null;
    var rows=[['Time stepping',fmt(d,0)+' s ('+minsec(d/60)+')'],['Pulse count 1–1.5 min',fmt(p1,0)+' beats (about '+fmt(p1*2,0)+' bpm)']];
    if(lng){rows.push(['Pulse count 2–2.5 min',fmt(p2,0)+' beats']);rows.push(['Pulse count 3–3.5 min',fmt(p3,0)+' beats']);rows.push(['Sum of the three counts',fmt(sum,0)+' beats']);}
    rows.push(['Fitness index ('+(lng?'long':'short')+' form)',fmt(fi,1)]);if(rt)rows.push(['Rating (Brouha classification)',rt.t]);
    return {main:fi,mainTxt:fmt(fi,1),unit:'',rating:rt,gv:fi,
      chart:lng?bandChart(fi,HSB,'Fitness index '+fmt(fi,1),0):'',
      ptxt:lng?'A fitness index of '+fmt(fi,1)+' is rated '+rt.t.toLowerCase()+' on the classification usually attributed to Brouha (1943), developed with young men. A faster heart rate recovery gives smaller pulse counts and a higher index. Some textbooks use a different scale, so state which one you use.':'The short form uses only the first pulse count, so its index is not on the same scale as the long form and the long-form ratings do not apply. Use it to compare your own attempts or a class.',
      rows:rows,inputs:[['Form',lng?'long':'short'],['Duration (s)',d],['Pulse 1–1.5 min',p1]].concat(lng?[['Pulse 2–2.5 min',p2],['Pulse 3–3.5 min',p3]]:[]),
      method:'Harvard step test. Fitness index = 100 × duration (s) ÷ '+(lng?'(2 × sum of three 30-second recovery pulse counts)':'(5.5 × 30-second pulse count at 1–1.5 min)')+' (Brouha, 1943).',
      refs:['brouha'],short:'FI '+fmt(fi,1)};
  }
};

CALC.queens={name:'Queens College step test',unit:'mL/kg/min',main:'VO₂max estimate',dp:1,group:{better:'high',label:'VO₂max'},
  compute:function(){
    var sex=sel('fl-sex'),age=val('fl-age'),mode=sel('fl-hrmode'),x=val('fl-hr'),hr=mode==='c15'?x*4:x;
    if(!(age>=9&&age<=90))return {err:'Enter an age from 9 to 90.'};
    if(!(hr>=80&&hr<=220))return {err:mode==='c15'?'Enter the number of beats you counted in 15 seconds (usually 25 to 50).':'Enter a recovery heart rate between 80 and 220 bpm.'};
    var ageI=Math.floor(age),vo2=sex==='f'?65.81-0.1847*hr:111.33-0.42*hr;
    if(vo2<10)return {err:'That heart rate gives an estimate below 10 mL/kg/min, which is outside the equation’s range. Check the count.'};
    var R=vo2Ref(vo2,ageI,sex),rt=rating(R.o.p);
    var chart=stripChart(R.o.p,(R.o.below?'< ':R.o.above?'> ':'')+ord(R.o.p)+' percentile')+(R.kind==='normal'?bellChart(R.mu,R.sd,vo2,'mL/kg/min',R.group):curveChart(N.srtVO2[sex],ageI,vo2,'VO₂ (mL/kg/min)',R.group));
    return {main:vo2,mainTxt:fmt(vo2,1),unit:'mL/kg/min',rating:rt,gv:vo2,chart:chart,
      ptxt:'Your estimated VO₂max of '+fmt(vo2,1)+' mL/kg/min is '+pctText(R.o)+' for '+R.group+'. '+R.note+' The equations come from college-age adults, so they are less accurate for children and older adults.',
      rows:[['Recovery heart rate',fmt(hr,0)+' bpm'+(mode==='c15'?' ('+fmt(x,0)+' beats in 15 s × 4)':'')],['Step rate used',sex==='f'?'22 steps per minute (women)':'24 steps per minute (men)'],['VO₂max: '+(sex==='f'?'McArdle et al. (1972)':'McArdle, Katch and Katch'),fmt(vo2,1)+' mL/kg/min'],['Compared with',R.group],['Rating',rt.t]],
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Recovery HR (bpm)',Math.round(hr)]],
      method:'Queens College step test: 3 minutes on a 41.3 cm step; recovery heart rate counted for 15 s from 5 s after stopping. VO₂max = '+(sex==='f'?'65.81 − 0.1847 × HR (women; McArdle et al., 1972).':'111.33 − 0.42 × HR (men; McArdle, Katch and Katch).'),
      refs:[sex==='f'?'mcardle72':'katch',R.src],short:fmt(hr,0)+' bpm'};
  }
};

CALC.rockport={name:'Rockport one-mile walk test',unit:'mL/kg/min',main:'VO₂max estimate',dp:1,group:{better:'high',label:'VO₂max'},
  compute:function(){
    var sex=sel('fl-sex'),age=val('fl-age'),u=sel('fl-wunit'),m=val('fl-mass'),mi=val('fl-min'),se=val('fl-sec')||0,hr=val('fl-hr');
    if(!(age>=13&&age<=90))return {err:'Enter an age from 13 to 90.'};
    var lb=u==='lb'?m:m/0.45359237;if(!(lb>=66&&lb<=440))return {err:'Enter a body mass between 30 and 200 kg (66 to 440 lb).'};
    var T=mi+se/60;if(!(mi>=0&&se>=0&&se<60&&T>=8&&T<=30))return {err:'Enter your walking time in minutes and seconds (between 8 and 30 minutes).'};
    if(!(hr>=60&&hr<=220))return {err:'Enter your heart rate at the end of the walk (60 to 220 bpm).'};
    var ageI=Math.floor(age),vo2=132.853-0.0769*lb-0.3877*ageI+6.315*(sex==='f'?0:1)-3.2649*T-0.1565*hr;
    if(vo2<10)return {err:'Those values give an estimate below 10 mL/kg/min, outside the equation’s range. Check the inputs.'};
    var R=vo2Ref(vo2,ageI,sex),rt=rating(R.o.p),warn=ageI<30||ageI>69?' The equation was developed on adults aged 30 to 69, so treat this estimate with caution at your age.':'';
    var chart=stripChart(R.o.p,(R.o.below?'< ':R.o.above?'> ':'')+ord(R.o.p)+' percentile')+(R.kind==='normal'?bellChart(R.mu,R.sd,vo2,'mL/kg/min',R.group):curveChart(N.srtVO2[sex],ageI,vo2,'VO₂ (mL/kg/min)',R.group));
    return {main:vo2,mainTxt:fmt(vo2,1),unit:'mL/kg/min',rating:rt,gv:vo2,chart:chart,
      ptxt:'Your estimated VO₂max of '+fmt(vo2,1)+' mL/kg/min is '+pctText(R.o)+' for '+R.group+'. '+R.note+warn,
      rows:[['Walking time',minsec(T)+' ('+fmt(T,2)+' min)'],['Average walking speed',fmt(1.609344/(T/60),1)+' km/h'],['Heart rate at finish',fmt(hr,0)+' bpm'],['Body mass',fmt(lb*0.45359237,1)+' kg ('+fmt(lb,0)+' lb)'],['VO₂max: Kline et al. (1987)',fmt(vo2,1)+' mL/kg/min'],['Compared with',R.group],['Rating',rt.t]],
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Body mass (lb)',r(lb,1)],['Time (min)',r(T,2)],['Finish HR (bpm)',Math.round(hr)]],
      method:'Rockport one-mile walk. VO₂max = 132.853 − 0.0769 × mass (lb) − 0.3877 × age + 6.315 × sex (1 male, 0 female) − 3.2649 × time (min) − 0.1565 × heart rate (Kline et al., 1987).',
      refs:['kline',R.src],short:minsec(T)+', '+fmt(hr,0)+' bpm'};
  }
};

CALC.vjump={name:'Vertical jump power',unit:'W',main:'Peak power',dp:0,group:{better:'high',label:'jump height (cm)',key:'h'},
  init:function(){var s=$('fl-vmethod');if(!s)return;var u=function(){var rm=sel('fl-vmethod')==='reach';document.querySelectorAll('[data-reach]').forEach(function(e){e.hidden=!rm;});document.querySelectorAll('[data-height]').forEach(function(e){e.hidden=rm;});};s.addEventListener('change',u);u();},
  compute:function(){
    var rm=sel('fl-vmethod')==='reach',h=rm?val('fl-jreach')-val('fl-sreach'):val('fl-jh'),m=val('fl-mass');
    if(rm&&!(val('fl-sreach')>0&&val('fl-jreach')>0))return {err:'Enter your standing reach and your best jump reach in cm.'};
    if(!(h>=5&&h<=120))return {err:rm?'Jump reach must be 5 to 120 cm higher than standing reach. Check both values.':'Enter a jump height between 5 and 120 cm.'};
    if(!(m>=20&&m<=200))return {err:'Enter a body mass between 20 and 200 kg.'};
    var hm=h/100,sayers=60.7*h+45.3*m-2055,lewis=Math.sqrt(4.9)*m*Math.sqrt(hm)*9.81,v=Math.sqrt(2*9.81*hm),tf=2*v/9.81;
    if(sayers<=0)return {err:'These values are outside the range of the Sayers equation. Check jump height and body mass.'};
    var chart='<h3 class="fl-ch">Power estimates compared</h3>'+barChart([{l:'Sayers: peak power',v:sayers,hi:true},{l:'Lewis: average power',v:lewis}],'W',0,'Peak and average power estimates');
    return {main:sayers,mainTxt:fmt(sayers,0),unit:'W',rating:null,gv:h,chart:chart,
      ptxt:'Peak power depends on both jump height and body mass, so a heavier person can produce more power from the same jump. Divide by body mass (W/kg) to compare people of different sizes. The Sayers equation was built from squat jumps, so a jump with a countermovement or arm swing gives a slightly higher estimate. There are no reliable published norms for jump power across all ages, so use the class comparison below or track your own attempts.',
      rows:[['Jump height',fmt(h,1)+' cm'],['Body mass',fmt(m,1)+' kg'],['Peak power: Sayers et al. (1999)',fmt(sayers,0)+' W'],['Relative peak power',fmt(sayers/m,1)+' W/kg'],['Average power: Lewis formula (Mathews and Fox, 1976)',fmt(lewis,0)+' W'],['Take-off velocity (v = √(2gh))',fmt(v,2)+' m/s'],['Time in the air (2v ÷ g)',fmt(tf,2)+' s']],
      inputs:[['Jump height (cm)',r(h,1)],['Body mass (kg)',m]],
      method:'Vertical jump. Peak power (W) = 60.7 × jump height (cm) + 45.3 × body mass (kg) − 2055 (Sayers et al., 1999). Lewis average power (W) = √4.9 × mass (kg) × √height (m) × 9.81.',
      refs:['sayers','foxmathews'],short:fmt(h,1)+' cm, '+fmt(sayers,0)+' W'};
  }
};

CALC.sitreach={name:'Sit and reach test',unit:'cm',main:'Sit and reach score',dp:1,group:{better:'high',label:'score (cm)'},
  init:function(){var b=$('fl-box');if(!b)return;var u=function(){document.querySelectorAll('[data-other]').forEach(function(e){e.hidden=b.value!=='other';});};b.addEventListener('change',u);u();},
  compute:function(){
    var bx=sel('fl-box'),sc=val('fl-score'),toes=bx==='other'?val('fl-toes'):parseFloat(bx),age=val('fl-age'),sex=sel('fl-sex');
    if(!(toes>=0&&toes<=60))return {err:'Enter where your toes sit on the scale, in cm (0 to 60).'};
    if(!(sc>=-40&&sc<=100))return {err:'Enter your best reach in cm, as read from your box (between −40 and 100).'};
    if(!(age>=9&&age<=90))return {err:'Enter an age from 9 to 90.'};
    var ageI=Math.floor(age),eu=sc-toes+15,past=sc-toes,chart='',ptxt,rt=null;
    var rows=[['Your reading',fmt(sc,1)+' cm (toes at '+fmt(toes,0)+' cm on this box)'],['Distance past your toes',(past>=0?fmt(past,1)+' cm beyond':fmt(-past,1)+' cm short of')+' your toes'],['Eurofit-scale score (toes = 15 cm)',fmt(eu,1)+' cm']];
    if(ageI<=17){var vs=N.eurSR[sex][ageI],o=pctFrom(eu,P11,vs),grp=(sex==='f'?'girls':'boys')+' aged '+ageI;rt=rating(o.p);
      chart=stripChart(o.p,(o.below?'< ':o.above?'> ':'')+ord(o.p)+' percentile')+curve2(Object.assign(curveFromTable(N.eurSR[sex],[9,10,11,12,13,14,15,16,17],2,8),{you:{x:ageI,y:eu},ylab:'Sit and reach (cm, toes = 15)',group:grp}));
      ptxt='On the Eurofit scale your score of '+fmt(eu,1)+' cm is '+pctText(o)+' for '+grp+' across Europe (Tomkinson et al., 2018). The median is '+fmt(vs[5],1)+' cm.';
      rows.push(['Compared with',grp]);rows.push(['Rating',rt.t]);}
    else ptxt='The large European norms used here cover ages 9 to 17. There is no comparable open dataset for adults, so use the class comparison below or track your own attempts. Always compare scores taken on the same box.';
    return {main:eu,mainTxt:fmt(eu,1),unit:'cm',rating:rt,gv:eu,chart:chart,ptxt:ptxt,rows:rows,
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Reading (cm)',sc],['Toes at (cm)',toes]],
      method:'Sit and reach test. Score converted to the Eurofit scale, where reaching the toes scores 15 cm.',
      refs:ageI<=17?['eurofit','tomk18']:['eurofit'],short:fmt(eu,1)+' cm'};
  }
};

CALC.grip={name:'Grip strength test',unit:'kg',main:'Grip strength',dp:1,group:{better:'high',label:'grip (kg)'},
  compute:function(){
    var g=val('fl-grip'),age=val('fl-age'),sex=sel('fl-sex'),bm=val('fl-bm');
    if(!(g>=2&&g<=120))return {err:'Enter your best grip score in kg (2 to 120).'};
    if(!(age>=9&&age<=90))return {err:'Enter an age from 9 to 90.'};
    var ageI=Math.floor(age),R=gripRef(g,ageI,sex),rt=rating(R.o.p);
    var rows=[['Best grip',fmt(g,1)+' kg'],['Compared with',R.group],['Median for this group',fmt(R.p50,1)+' kg'],['Rating',rt.t]];
    if(bm>0)rows.splice(1,0,['Relative grip (grip ÷ body mass)',fmt(g/bm,2)+' kg per kg']);
    return {main:g,mainTxt:fmt(g,1),unit:'kg',rating:rt,gv:g,
      chart:stripChart(R.o.p,(R.o.below?'< ':R.o.above?'> ':'')+ord(R.o.p)+' percentile')+R.chart,
      ptxt:'Your grip of '+fmt(g,1)+' kg is '+pctText(R.o)+' for '+R.group+(R.src==='dodds'?' in a combined analysis of 12 British studies (Dodds et al., 2014), which reports centiles from the 10th to the 90th.':' across Europe (Tomkinson et al., 2018).'),
      rows:rows,inputs:[['Age',ageI],['Sex',sexWord(sex)],['Grip (kg)',g]].concat(bm>0?[['Body mass (kg)',bm]]:[]),
      method:'Handgrip dynamometer: best of the attempts with the stronger hand.',
      refs:[R.src],short:fmt(g,1)+' kg'};
  }
};

CALC.illinois={name:'Illinois agility run test',unit:'s',main:'Time',dp:2,group:{better:'low',label:'time (s)'},
  compute:function(){
    var tm=val('fl-time'),tm2=val('fl-time2');
    if(!(tm>=10&&tm<=40))return {err:'Enter your time in seconds (between 10 and 40).'};
    if(!isNaN(tm2)&&!(tm2>=10&&tm2<=40))return {err:'Your second time should be between 10 and 40 seconds, or leave it blank.'};
    var best=isNaN(tm2)?tm:Math.min(tm,tm2),rows=[['Best time',fmt(best,2)+' s']];
    if(!isNaN(tm2)){rows.push(['Attempt 1',fmt(tm,2)+' s']);rows.push(['Attempt 2',fmt(tm2,2)+' s']);rows.push(['Difference between attempts',fmt(Math.abs(tm-tm2),2)+' s']);}
    return {main:best,mainTxt:fmt(best,2),unit:'s',rating:null,gv:best,chart:'',
      ptxt:'A lower time is better. There are no large, recent open norms for the Illinois test, so this calculator does not give a rating. Compare with your class below, or save attempts to track progress.'+(!isNaN(tm2)?' Two attempts '+fmt(Math.abs(tm-tm2),2)+' s apart: as a rough rule of thumb, attempts within about 0.3 s of each other suggest '+(Math.abs(tm-tm2)<=0.3?'good':'less good')+' consistency.':''),
      rows:rows,inputs:[['Attempt 1 (s)',tm]].concat(isNaN(tm2)?[]:[['Attempt 2 (s)',tm2]]),
      method:'Illinois agility run test (10 m × 5 m course with four centre cones). Best time recorded.',
      refs:['getchell'],short:fmt(best,2)+' s'};
  }
};

CALC.sprint={name:'Sprint speed test',unit:'s',main:'Sprint time',dp:2,group:{better:'low',label:'time (s)'},
  compute:function(){
    var tm=val('fl-time'),d=val('fl-dist'),hand=sel('fl-timing')==='hand';
    if(!(d>=5&&d<=200))return {err:'Enter the sprint distance in metres (5 to 200).'};
    if(!(tm>0)||d/tm>12.5||d/tm<2)return {err:'Enter your time in seconds. That time gives an impossible average speed for '+fmt(d,0)+' m.'};
    var v=d/tm,items=[{l:'You ('+fmt(d,0)+' m)',v:v,hi:true},{l:'Men’s 100 m world record',v:100/9.58},{l:'Women’s 100 m world record',v:100/10.49}];
    return {main:tm,mainTxt:fmt(tm,2),unit:'s',rating:null,gv:tm,
      chart:'<h3 class="fl-ch">Average speed compared</h3>'+barChart(items,'m/s',2,'Average speed compared with 100 m world records'),
      ptxt:'Your average speed was '+fmt(v,2)+' m/s ('+fmt(v*3.6,1)+' km/h). The world-record bars are averages over 100 m including the start, so they are a fun benchmark rather than a norm.'+(hand?' Hand timing usually gives faster times than electronic timing, because the timer reacts late to the start, so compare hand times only with hand times.':''),
      rows:[['Distance',fmt(d,0)+' m'],['Time',fmt(tm,2)+' s ('+(hand?'hand':'electronic')+' timing)'],['Average speed',fmt(v,2)+' m/s'],['Average speed',fmt(v*3.6,1)+' km/h ('+fmt(v*2.236936,1)+' mph)']],
      inputs:[['Distance (m)',d],['Time (s)',tm],['Timing',hand?'hand':'electronic']],
      method:'Sprint test. Average speed = distance ÷ time.',
      refs:['bolt','flojo'],short:fmt(d,0)+' m in '+fmt(tm,2)+' s'};
  }
};

CALC.ruler={name:'Ruler drop test',unit:'ms',main:'Reaction time',dp:0,group:{better:'low',label:'reaction time (ms)'},
  compute:function(){
    var xs=parseList($('fl-catches')&&$('fl-catches').value);
    if(!xs.length)return {err:'Enter the distance the ruler fell before you caught it, in cm. Separate several catches with commas or spaces.'};
    if(xs.some(function(x){return x<0||x>100;}))return {err:'Each catch should be between 0 and 100 cm.'};
    if(xs.length>20)return {err:'Enter up to 20 catches.'};
    var g=9.81,tms=xs.map(function(d){return Math.sqrt(2*d/100/g)*1000;}),mean=xs.reduce(function(a,b){return a+b;},0)/xs.length,tMean=tms.reduce(function(a,b){return a+b;},0)/tms.length,best=Math.min.apply(null,xs);
    var W=CW,H=250,L=48,R=20,T=16,B=40,w=W-L-R,h=H-T-B,s='',dmax=Math.max(30,Math.ceil(Math.max.apply(null,xs)/10)*10),tmax=Math.sqrt(2*dmax/100/g)*1000;
    var X=function(d){return L+w*d/dmax;},Y=function(tt){return T+h-h*tt/tmax;},d='';
    for(var i=0;i<=60;i++){var dd=dmax*i/60;d+=(i?'L':'M')+r(X(dd),1)+' '+r(Y(Math.sqrt(2*dd/100/g)*1000),1);}
    for(var k=0;k<=4;k++){var tv=tmax*k/4;s+='<line x1="'+L+'" y1="'+Y(tv)+'" x2="'+(L+w)+'" y2="'+Y(tv)+'" style="stroke:'+C.grid+'"/>'+t(L-8,Y(tv)+4,fmt(tv,0),{size:10,anchor:'end',fill:C.dim});}
    for(k=0;k<=dmax;k+=10)s+=t(X(k),T+h+16,k,{size:10,anchor:'middle',fill:C.dim});
    s+=t(L+w/2,H-6,'Distance fallen (cm)',{size:11,anchor:'middle',fill:C.dim})+'<text transform="translate(13 '+(T+h/2)+') rotate(-90)" style="fill:'+C.dim+'" font-size="11" text-anchor="middle">Reaction time (ms)</text>';
    s+='<path d="'+d+'" fill="none" style="stroke:'+C.line+'" stroke-width="2.5"/>';
    xs.forEach(function(x,j){s+='<circle cx="'+X(x)+'" cy="'+Y(tms[j])+'" r="6" fill="'+C.you+'" stroke="#0E0A24" stroke-width="2"/>';});
    var chart='<h3 class="fl-ch">Distance fallen and reaction time</h3>'+svg(W,H,'Curve of reaction time against distance fallen, with your catches marked',s);
    var rows=[['Number of catches',xs.length],['Mean distance',fmt(mean,1)+' cm'],['Mean reaction time (average of each catch)',fmt(tMean,0)+' ms ('+fmt(tMean/1000,3)+' s)'],['Best catch',fmt(best,1)+' cm = '+fmt(Math.sqrt(2*best/100/g)*1000,0)+' ms']];
    if(xs.length>1){var sd=Math.sqrt(xs.reduce(function(a,b){return a+(b-mean)*(b-mean);},0)/(xs.length-1));rows.push(['Spread of catches (SD)',fmt(sd,1)+' cm']);}
    return {main:tMean,mainTxt:fmt(tMean,0),unit:'ms',rating:null,gv:tMean,chart:chart,
      ptxt:'The ruler falls faster and faster under gravity, so distance does not rise in step with time: a catch at 20 cm is about 202 ms, but 5 cm is already about 101 ms. Average several catches, because a single catch is easily affected by guessing. There are no reliable published norms for this simple test, so compare with your class below.',
      rows:rows,inputs:[['Catches (cm)',xs.join(' ')]],
      method:'Ruler drop test. Reaction time for each catch t = √(2d ÷ g), with d in metres and g = 9.81 m/s², then averaged.',
      refs:[],short:fmt(mean,1)+' cm'};
  }
};

function hw(){var imp=sel('fl-units')==='imp',H,W;if(imp){H=(val('fl-ft')*12+(val('fl-in')||0))*2.54;W=(val('fl-st')*14+(val('fl-lb')||0))*0.45359237;}else{H=val('fl-cm');W=val('fl-kg');}return {H:H,W:W,imp:imp};}
function unitsInit(){var s=$('fl-units');if(!s)return;var u=function(){var imp=sel('fl-units')==='imp';document.querySelectorAll('[data-u]').forEach(function(e){e.hidden=(e.getAttribute('data-u')==='imp')!==imp;});};s.addEventListener('change',u);u();}
CALC.bmi={name:'Body mass index (BMI)',unit:'kg/m²',main:'BMI',dp:1,init:unitsInit,
  compute:function(){
    var age=val('fl-age'),x=hw(),H=x.H,W=x.W,low=$('fl-eth')&&$('fl-eth').checked;
    if(!(age>=2&&age<=100))return {err:isNaN(age)?'Enter your age first. The results are read differently for under-18s and adults.':'Enter an age from 2 to 100.'};
    if(!(H>=80&&H<=230))return {err:'Enter a height between 80 and 230 cm (about 2 ft 8 in to 7 ft 7 in).'};
    if(!(W>=10&&W<=300))return {err:'Enter a body mass between 10 and 300 kg.'};
    var m=H/100,bmi=W/(m*m),ageI=Math.floor(age),rows=[['Height',fmt(H,1)+' cm'],['Body mass',fmt(W,1)+' kg'],['BMI = mass ÷ height²',fmt(bmi,1)+' kg/m²']];
    if(ageI<18){
      return {main:bmi,mainTxt:fmt(bmi,1),unit:'kg/m²',rating:null,chart:'',rows:rows,
        ptxt:'For children and young people under 18, BMI has to be compared with a centile chart for exact age and sex, because body shape changes as you grow. The adult categories do not apply, so this calculator does not give one. The NHS healthy weight calculator does the centile comparison for you. BMI does not measure body fat, and on its own it says nothing about fitness or health.',
        inputs:[['Age',ageI],['Height (cm)',r(H,1)],['Mass (kg)',r(W,1)]],method:'BMI = body mass (kg) ÷ height (m)².',refs:['nice246'],short:'BMI '+fmt(bmi,1)};
    }
    var cut=low?[18.5,23,27.5]:[18.5,25,30];
    var bands=[{lo:12,hi:cut[0],t:'Underweight',col:BC.amber},{lo:cut[0],hi:cut[1],t:'Healthy weight',col:BC.green},{lo:cut[1],hi:cut[2],t:'Overweight',col:BC.orange},{lo:cut[2],hi:45,t:'Obesity',col:BC.red}];
    var bR=r(bmi,1),cat=bR<cut[0]?bands[0]:bR<cut[1]?bands[1]:bR<cut[2]?bands[2]:bands[3];
    rows.push(['Category (NICE, 2025)',cat.t]);rows.push(['Healthy BMI range for your height',fmt(cut[0]*m*m,1)+'–'+fmt((cut[1]-0.1)*m*m,1)+' kg']);
    return {main:bmi,mainTxt:fmt(bmi,1),unit:'kg/m²',rating:null,cat:cat.t,chart:bandChart(bmi,bands,'BMI '+fmt(bmi,1),1),rows:rows,
      ptxt:'A BMI of '+fmt(bmi,1)+' is in the “'+cat.t.toLowerCase()+'” range'+(low?' using the lower thresholds NICE recommends for people from South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean backgrounds':'')+'. BMI does not separate muscle from fat, so muscular athletes often score as overweight without carrying excess fat. NICE recommends using it alongside waist-to-height ratio.',
      inputs:[['Age',ageI],['Height (cm)',r(H,1)],['Mass (kg)',r(W,1)],['Lower thresholds',low?'yes':'no']],method:'BMI = body mass (kg) ÷ height (m)². Adult categories from NICE NG246 (2025).',refs:['nice246'],short:'BMI '+fmt(bmi,1)};
  }
};

CALC.waist={name:'Waist-to-hip and waist-to-height ratio',unit:'',main:'Waist-to-height ratio',dp:2,
  init:function(){var s=$('fl-wu');if(!s)return;},
  compute:function(){
    var u=sel('fl-wu'),k=u==='in'?2.54:1,w=val('fl-waist')*k,hp=val('fl-hip')*k,H=val('fl-height')*k,sex=sel('fl-sex'),age=val('fl-age');
    if(!(age>=5&&age<=100))return {err:isNaN(age)?'Enter your age first. The results are read differently for under-18s and adults.':'Enter an age from 5 to 100.'};
    if(!(w>=35&&w<=200))return {err:'Enter your waist measurement ('+(u==='in'?'14 to 79 in':'35 to 200 cm')+').'};
    if(!(H>=90&&H<=230))return {err:'Enter your height ('+(u==='in'?'35 to 91 in':'90 to 230 cm')+').'};
    if(!isNaN(hp)&&!(hp>=40&&hp<=220))return {err:'Enter your hip measurement, or leave it blank.'};
    var ageI=Math.floor(age),whtr=w/H,adult=ageI>=18;
    var wb=[{lo:0.30,hi:0.40,t:'Below 0.4',col:BC.slate},{lo:0.40,hi:0.50,t:'Healthy',col:BC.green},{lo:0.50,hi:0.60,t:'Increased',col:BC.orange},{lo:0.60,hi:0.80,t:'High',col:BC.red}];
    var wR=r(whtr,2),wc=wR<0.4?'below 0.4':wR<0.5?'healthy central adiposity':wR<0.6?'increased central adiposity (increased health risk)':'high central adiposity (further increased health risk)';
    var rows=[['Waist',fmt(w,1)+' cm'],['Height',fmt(H,1)+' cm'],['Waist-to-height ratio',fmt(whtr,2)],['Classification (NICE, 2025)',wc]];
    var chart='<h3 class="fl-ch">Waist-to-height ratio</h3>'+bandChart(whtr,wb,'Ratio '+fmt(whtr,2),1);
    var extra='';
    if(!isNaN(hp)){var whr=w/hp,th=sex==='f'?0.85:0.90;rows.push(['Hip',fmt(hp,1)+' cm']);rows.push(['Waist-to-hip ratio',fmt(whr,2)]);
      if(adult){rows.push(['WHO threshold for substantially increased risk',(sex==='f'?'0.85 (women)':'0.90 (men)')]);rows.push(['Your waist-to-hip ratio is',r(whr,2)>=th?'at or above this threshold':'below this threshold']);
        chart+='<h3 class="fl-ch">Waist-to-hip ratio</h3>'+bandChart(whr,[{lo:0.6,hi:th,t:'Below threshold',col:BC.green},{lo:th,hi:1.2,t:'At or above',col:BC.red}],'Ratio '+fmt(whr,2),2);}}
    if(adult){var c1=sex==='f'?80:94,c2=sex==='f'?88:102;rows.push(['Waist circumference (WHO)',w>=c2?'substantially increased risk (≥'+c2+' cm)':w>=c1?'increased risk (≥'+c1+' cm)':'below the increased-risk level ('+c1+' cm)']);}
    else extra=' The WHO waist and waist-to-hip thresholds are for adults, so only waist-to-height ratio is classified for under-18s (NICE uses the same bands from age 5).';
    return {main:whtr,mainTxt:fmt(whtr,2),unit:'',rating:null,chart:chart,rows:rows,
      ptxt:'Your waist-to-height ratio is '+fmt(whtr,2)+': '+wc+'. A simple guide is to keep your waist to less than half your height. These measures show where fat is stored, which links to health risk more closely than BMI alone.'+(adult?' For adults, NICE applies these bands to people with a BMI below 35.':'')+extra,
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Waist (cm)',r(w,1)],['Height (cm)',r(H,1)]].concat(isNaN(hp)?[]:[['Hip (cm)',r(hp,1)]]),
      method:'Waist-to-height ratio = waist ÷ height (NICE NG246, 2025). Waist-to-hip ratio = waist ÷ hip (WHO, 2011).',refs:['nice246','who2011'],short:'WHtR '+fmt(whtr,2)};
  }
};

CALC.skinfold={name:'Skinfold body fat calculator',unit:'%',main:'Estimated body fat',dp:1,
  init:function(){var m=$('fl-method');var u=function(){var me=sel('fl-method'),sx=sel('fl-sex');document.querySelectorAll('[data-sites]').forEach(function(e){var a=e.getAttribute('data-sites').split(' ');e.hidden=a.indexOf(me+'-'+sx)<0&&a.indexOf(me)<0;});};if(m)m.addEventListener('change',u);var s=$('fl-sex');if(s)s.addEventListener('change',u);u();},
  compute:function(){
    var me=sel('fl-method'),sex=sel('fl-sex'),age=val('fl-age'),bm=val('fl-bm'),ageI=Math.floor(age);
    function sf(id){var v=val(id);return v;}
    if(!(age>=8&&age<=90))return {err:isNaN(age)?'Enter your age first. The results are read differently for under-18s and adults.':'Enter an age from 8 to 90.'};
    var sites,eqn,D=NaN,bf,refs,note='';
    if(me==='jp'){
      sites=sex==='f'?[['Triceps','fl-tri'],['Suprailiac','fl-supra'],['Thigh','fl-thigh']]:[['Chest','fl-chest'],['Abdomen','fl-abdo'],['Thigh','fl-thigh']];
      if(ageI<18)return {err:'The Jackson–Pollock equations were developed on adults. For under-18s choose the Slaughter equation.'};
    }else if(me==='dw'){
      sites=[['Biceps','fl-bi'],['Triceps','fl-tri'],['Subscapular','fl-sub'],['Suprailiac','fl-supra']];
      if(ageI<(sex==='f'?16:17))return {err:'Durnin and Womersley measured adults from age '+(sex==='f'?16:17)+'. For younger students choose the Slaughter equation.'};
    }else{
      sites=[['Triceps','fl-tri'],['Calf','fl-calf']];
      if(ageI>17)return {err:'The Slaughter equation is for ages 8 to 17. Choose Jackson–Pollock or Durnin–Womersley for adults.'};
    }
    var vals=sites.map(function(s){return sf(s[1]);});
    for(var i=0;i<vals.length;i++){if(!(vals[i]>=2&&vals[i]<=80))return {err:'Enter the '+sites[i][0].toLowerCase()+' skinfold in mm (2 to 80).'};}
    var S=vals.reduce(function(a,b){return a+b;},0);
    if(me==='jp'){D=sex==='f'?1.0994921-0.0009929*S+0.0000023*S*S-0.0001392*ageI:1.10938-0.0008267*S+0.0000016*S*S-0.0002574*ageI;eqn=sex==='f'?'Jackson, Pollock and Ward (1980)':'Jackson and Pollock (1978)';refs=[sex==='f'?'jpw':'jp','siri'];if(ageI>(sex==='f'?55:61))note=' The equation was developed on adults up to age '+(sex==='f'?55:61)+'.';}
    else if(me==='dw'){var c=sex==='f'?[[16,19,1.1549,0.0678],[20,29,1.1599,0.0717],[30,39,1.1423,0.0632],[40,49,1.1333,0.0612],[50,200,1.1339,0.0645]]:[[17,19,1.1620,0.0630],[20,29,1.1631,0.0632],[30,39,1.1422,0.0544],[40,49,1.1620,0.0700],[50,200,1.1715,0.0779]];var b=band(c,ageI);D=b[2]-b[3]*Math.log(S)/Math.LN10;eqn='Durnin and Womersley (1974), ages '+(b[1]>150?b[0]+'+':b[0]+'–'+b[1]);refs=['dw','siri'];}
    if(me==='sl'){bf=sex==='f'?0.610*S+5.1:0.735*S+1.0;eqn='Slaughter et al. (1988), triceps + calf';refs=['slaughter','freedman'];}else bf=495/D-450;
    if(!(bf>0&&bf<70))return {err:'These skinfolds give a result outside the equation’s range. Check each measurement.'};
    var rows=sites.map(function(s,j){return [s[0]+' skinfold',fmt(vals[j],1)+' mm'];});rows.push(['Sum of skinfolds',fmt(S,1)+' mm']);
    if(!isNaN(D))rows.push(['Body density',fmt(D,4)+' g/mL']);rows.push(['Body fat ('+eqn+(me==='sl'?'':' + Siri')+')',fmt(bf,1)+'%']);
    var chart='';
    if(bm>0){var fm=bm*bf/100;rows.push(['Fat mass',fmt(fm,1)+' kg']);rows.push(['Fat-free mass',fmt(bm-fm,1)+' kg']);chart='<h3 class="fl-ch">Body composition</h3>'+barChart([{l:'Fat-free mass',v:bm-fm,col:C.acc},{l:'Fat mass',v:fm}],'kg',1,'Fat mass and fat-free mass');}
    return {main:bf,mainTxt:fmt(bf,1),unit:'%',rating:null,chart:chart,rows:rows,
      ptxt:'Skinfold equations estimate body fat with an error of several percentage points for an individual, and the result depends heavily on the tester’s technique. Use the same tester, sites and equation each time, and focus on change over time rather than a single number.'+(me==='sl'?' Slaughter\u2019s equations have been found to overestimate body fat in children with high skinfold totals (Freedman et al., 2013, who tested the triceps and subscapular version).':'')+note,
      inputs:[['Age',ageI],['Sex',sexWord(sex)],['Method',eqn]].concat(sites.map(function(s,j){return [s[0]+' (mm)',vals[j]];})),
      method:me==='sl'?'Slaughter et al. (1988): body fat % = '+(sex==='f'?'0.610 × (triceps + calf) + 5.1':'0.735 × (triceps + calf) + 1.0')+'.':'Body density from '+eqn+'; body fat % = 495 ÷ density − 450 (Siri, 1961).',
      refs:refs,short:fmt(bf,1)+'% ('+(me==='jp'?'JP3':me==='dw'?'DW4':'Slaughter')+')'};
  }
};

/* ───────────────────────── Phase 3: training and energy ───────────────────────── */
function hms(sec){sec=Math.round(sec);var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return (h?h+':'+(m<10?'0':''):'')+m+':'+(s<10?'0':'')+s;}
var RACES=[['1500 m',1.5],['1 mile',1.609344],['3 km',3],['5 km',5],['10 km',10],['Half marathon',21.0975],['Marathon',42.195]];
CALC.pace={name:'Running pace and race predictor',unit:'min/km',main:'Average pace',dp:2,fv:function(v){return hms(v*60)+' /km';},
  init:function(){var s=$('fl-race');if(!s)return;var u=function(){document.querySelectorAll('[data-custom]').forEach(function(e){e.hidden=s.value!=='custom';});};s.addEventListener('change',u);u();},
  compute:function(){
    var rv=sel('fl-race'),km=rv==='custom'?val('fl-km'):parseFloat(rv),h=val('fl-h')||0,mi=val('fl-min')||0,se=val('fl-sec')||0,T=h*3600+mi*60+se;
    if(!(km>=0.1&&km<=100))return {err:'Choose a race distance, or enter a distance between 0.1 and 100 km.'};
    if(!(h>=0&&mi>=0&&se>=0&&mi<60&&se<60))return {err:'Enter the time as hours, minutes (0–59) and seconds (0–59).'};
    var v=km*1000/T;if(!(T>0)||v>10.5||v<1||(km>=1.5&&v>7.5))return {err:'That time gives an impossible running speed for '+fmt(km,2)+' km. Check the distance and time.'};
    var pk=T/km,pm=pk*1.609344,tmin=T/60,vmm=v*60;
    var dg=null;if(tmin>=3.5&&tmin<=300&&vmm>=134){var vo=-4.60+0.182258*vmm+0.000104*vmm*vmm,pct=0.8+0.1894393*Math.exp(-0.012778*tmin)+0.2989558*Math.exp(-0.1932605*tmin);dg=vo/pct;}
    var okP=km>=1.5&&km<=42.2&&tmin>=3.5&&tmin<=230;var preds=RACES.map(function(rc){return {l:rc[0],d:rc[1],t:T*Math.pow(rc[1]/km,1.06)};}).filter(function(p){return p.t>=210&&p.t<=230*60||Math.abs(p.d-km)<0.01;}),cut=preds.length<RACES.length;
    var rows=[['Distance',fmt(km,2)+' km ('+fmt(km/1.609344,2)+' miles)'],['Time',hms(T)],['Average pace',hms(pk)+' per km'],['Average pace per mile',hms(pm)+' per mile'],['Average speed',fmt(v*3.6,2)+' km/h ('+fmt(v,2)+' m/s)'],['400 m lap at this pace',hms(pk*0.4)]];
    if(dg)rows.push(['Performance VO₂max estimate (Daniels and Gilbert, 1979)',fmt(dg,1)+' mL/kg/min']);
    var tbl=!okP?'<p class="fl-note">Race predictions are shown only for races from 1500 m to the marathon lasting between 3.5 minutes and about 4 hours, the range Riegel’s formula was built on.</p>':'<h3 class="fl-ch">Predicted race times (Riegel, 1977, 1981)</h3><div class="fl-table-wrap"><table class="fl-table"><thead><tr><th>Race</th><th>Predicted time</th><th>Pace per km</th></tr></thead><tbody>'+preds.map(function(p){var near=Math.abs(p.d-km)<0.01;return '<tr'+(near?' style="font-weight:700"':'')+'><td>'+p.l+(near?' (your race)':'')+'</td><td>'+hms(p.t)+'</td><td>'+hms(p.t/p.d)+'</td></tr>';}).join('')+'</tbody></table></div>'+(okP&&cut?'<p class="fl-note">Distances whose predicted time falls outside 3.5 minutes to about 4 hours are left out.</p>':'');
    var spl=[],step=km<=10?1:5;for(var d=step;d<km-1e-9;d+=step)spl.push([fmt(d,0)+' km',hms(pk*d)]);spl.push([fmt(km,2)+' km (finish)',hms(T)]);
    var st='<h3 class="fl-ch">Even-pace splits</h3><div class="fl-table-wrap"><table class="fl-table"><thead><tr><th>Distance</th><th>Elapsed time</th></tr></thead><tbody>'+spl.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>';}).join('')+'</tbody></table></div>';
    var bars=!okP?'':barChart(preds.map(function(p){return {l:p.l,v:p.t/p.d/60,hi:Math.abs(p.d-km)<0.01,txt:hms(p.t/p.d)+' /km'};}),'',2,'Predicted average pace for each race distance');
    return {main:pk/60,mainTxt:hms(pk),unit:'per km',rating:null,chart:(okP?'<h3 class="fl-ch">Predicted pace by race distance</h3>'+bars:'')+tbl+st,
      ptxt:(okP?'Predictions use Riegel’s formula, which assumes you are equally well trained for every distance. They are usually most accurate for distances close to the one you raced; predicting a marathon from a 5 km race tends to be optimistic unless you have done the long training.':'Race predictions need a race from 1500 m to the marathon lasting 3.5 minutes to about 4 hours.')+(dg?' The VO₂max figure is a performance estimate from your race, not a laboratory measurement.':' A VO₂max estimate needs a race lasting between 3.5 minutes and 5 hours, run faster than about 8 km/h.'),
      rows:rows,inputs:[['Distance (km)',r(km,3)],['Time',hms(T)]],
      method:'Pace = time ÷ distance. Predicted time T₂ = T₁ × (D₂ ÷ D₁)^1.06 (Riegel, 1977, 1981).'+(dg?' Performance VO₂max from the Daniels and Gilbert (1979) equations.':''),
      refs:['riegel77','riegel'].concat(dg?['danielsg']:[]),short:fmt(km,2)+' km in '+hms(T)};
  }
};

CALC.sweat={name:'Sweat rate and hydration',unit:'L/h',main:'Sweat rate',dp:2,
  compute:function(){
    var pre=val('fl-pre'),post=val('fl-post'),fl=val('fl-drink')||0,ur=val('fl-urine')||0,min=val('fl-dur');
    if(!(pre>=20&&pre<=250&&post>=20&&post<=250))return {err:'Enter your body mass before and after exercise in kg (20 to 250).'};
    if(Math.abs(pre-post)>pre*0.08)return {err:'Before and after masses differ by more than 8%. Check both readings.'};
    if(!(min>=10&&min<=600))return {err:'Enter how long you exercised, in minutes (10 to 600).'};
    if(!(fl>=0&&fl<=10000&&ur>=0&&ur<=5000))return {err:'Enter fluid drunk and urine passed in mL, or leave them at 0.'};
    var loss=(pre-post)+fl/1000-ur/1000,rate=loss/(min/60),pc=(pre-post)/pre*100,rep=loss>0?fl/1000/loss*100:NaN;
    if(loss<=0)return {err:'These values give no sweat loss. Check the masses and the fluid figures.'};
    var bands=[{lo:-1,hi:0,t:'Gained',col:BC.amber},{lo:0,hi:1,t:'Under 1%',col:BC.green},{lo:1,hi:2,t:'1 to 2%',col:BC.orange},{lo:2,hi:4,t:'Over 2%',col:BC.red}];
    var chart='<h3 class="fl-ch">Body mass change</h3>'+bandChart(clamp(pc,-1,4),bands,fmt(pc,1)+'% of body mass',0)+'<h3 class="fl-ch">Fluid in and out</h3>'+barChart([{l:'Sweat lost',v:loss,hi:true},{l:'Fluid drunk',v:fl/1000,col:C.acc}],'L',2,'Sweat lost compared with fluid drunk');
    var msg=pc>2?'You lost more than 2% of your body mass. The American College of Sports Medicine advises drinking enough during exercise to avoid losing more than 2%, because larger losses impair performance, especially in the heat (Sawka et al., 2007).':pc<0?'You gained mass during exercise, which means you drank more than you sweated. Drinking well beyond your sweat losses is not advised, because it can lower blood sodium (hyponatraemia).':'Your loss stayed at or below the 2% level the American College of Sports Medicine uses as a guide (Sawka et al., 2007).';
    return {main:rate,mainTxt:fmt(rate,2),unit:'L/h',rating:null,chart:chart,
      ptxt:msg+' Sweat rates vary a lot between people and with heat, humidity and intensity, so test yourself in conditions like the ones you will compete in.',
      rows:[['Body mass before',fmt(pre,2)+' kg'],['Body mass after',fmt(post,2)+' kg'],['Change in body mass',fmt(pre-post,2)+' kg ('+fmt(pc,1)+'%)'],['Fluid drunk',fmt(fl,0)+' mL'],['Urine passed',fmt(ur,0)+' mL'],['Total sweat loss',fmt(loss,2)+' L'],['Sweat rate',fmt(rate,2)+' L per hour ('+fmt(rate*1000/4,0)+' mL per 15 min)'],['Fluid replaced during exercise',isFinite(rep)?fmt(rep,0)+'%':'–']],
      inputs:[['Mass before (kg)',pre],['Mass after (kg)',post],['Fluid drunk (mL)',fl],['Urine (mL)',ur],['Duration (min)',min]],
      method:'Sweat loss (L) = mass before − mass after (kg) + fluid drunk (L) − urine (L), taking 1 kg of mass as 1 L of water. Sweat rate = sweat loss ÷ time (h).',
      refs:['sawka'],short:fmt(rate,2)+' L/h'};
  }
};

CALC.met={name:'METs and energy cost of activity',unit:'kcal',main:'Energy used',dp:0,
  init:function(){var s=$('fl-act');if(!s)return;var u=function(){document.querySelectorAll('[data-custommet]').forEach(function(e){e.hidden=s.value!=='custom';});};s.addEventListener('change',u);u();},
  compute:function(){
    var s=$('fl-act'),cm=s.value==='custom',met=cm?val('fl-met'):parseFloat(s.value),name=cm?'Custom activity':s.options[s.selectedIndex].text,mass=val('fl-mass'),min=val('fl-dur'),age=val('fl-age');
    if(!(met>=1&&met<=25))return {err:'Enter a MET value between 1 and 25.'};
    if(!(mass>=20&&mass<=250))return {err:'Enter your body mass in kg (20 to 250).'};
    if(!(min>=1&&min<=600))return {err:'Enter the duration in minutes (1 to 600).'};
    var kcal=met*mass*min/60,band=met<1.6?'sedentary':met<3?'light':met<6?'moderate':'vigorous';
    var refs=[['Sitting quietly',1.0],['Walking, moderate pace',3.8],['Cycling, leisure, moderate effort',8.0],['Running, 9.7 km/h',9.3],['Football, competitive',9.5]];
    var items=refs.map(function(x){return {l:x[0],v:x[1]};});items.push({l:'Your activity',v:met,hi:true});items.sort(function(a,b){return a.v-b.v;});
    return {main:kcal,mainTxt:fmt(kcal,0),unit:'kcal',rating:null,
      chart:'<h3 class="fl-ch">MET values compared</h3>'+barChart(items,'METs',1,'MET value of your activity compared with others')+bandChart(met,[{lo:1,hi:1.6,t:'Sedentary',col:BC.slate},{lo:1.6,hi:3,t:'Light',col:BC.green},{lo:3,hi:6,t:'Moderate',col:BC.orange},{lo:6,hi:16,t:'Vigorous',col:BC.red}],fmt(met,1)+' METs',1),
      ptxt:'At '+fmt(met,1)+' METs this activity is '+band+' intensity (light 1.6–2.9, moderate 3.0–5.9, vigorous 6 or more). One MET is the energy used sitting quietly, so this activity uses about '+fmt(met,1)+' times as much.'+(age<19?' The Compendium values are for adults. Children and teenagers have a higher resting metabolic rate per kg, so adult values are less accurate for them; a separate Youth Compendium covers ages 6 to 18.':''),
      rows:[['Activity',name],[cm?'MET value (entered)':'MET value (2024 Adult Compendium)',fmt(met,1)],['Intensity',band.charAt(0).toUpperCase()+band.slice(1)],['Duration',fmt(min,0)+' min'],['MET-minutes',fmt(met*min,0)],['Energy used',fmt(kcal,0)+' kcal ('+fmt(kcal*4.184,0)+' kJ)'],['Energy per minute',fmt(kcal/min,1)+' kcal/min'],['Oxygen uptake',fmt(met*3.5,1)+' mL/kg/min']],
      inputs:[['Activity',name],['METs',met],['Body mass (kg)',mass],['Duration (min)',min]],
      method:'Energy (kcal) ≈ MET × body mass (kg) × time (h), using 1 MET ≈ 1 kcal/kg/h and 3.5 mL O₂/kg/min. MET values from the 2024 Adult Compendium of Physical Activities.',
      refs:['compendium','cmo'],short:name.split(',')[0]+', '+fmt(min,0)+' min'};
  }
};

var DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
CALC.srpe={name:'Session RPE training load',unit:'AU',main:'Weekly training load',dp:0,
  compute:function(){
    var loads=[],rows=[],bad='';
    DAYS.forEach(function(d,i){var rp=val('fl-r'+i),mn=val('fl-m'+i);if(isNaN(rp)&&isNaN(mn)){loads.push(0);return;}
      if(!(rp>=0&&rp<=10))bad='Give each training day an RPE from 0 to 10.';if(!(mn>=0&&mn<=600))bad='Give each training day a duration in minutes (0 to 600).';
      loads.push((rp||0)*(mn||0));});
    if(bad)return {err:bad};
    var tot=loads.reduce(function(a,b){return a+b;},0);if(!(tot>0))return {err:'Enter RPE and minutes for at least one session.'};
    var mean=tot/7,sd=Math.sqrt(loads.reduce(function(a,b){return a+(b-mean)*(b-mean);},0)/6),mono=sd>0?mean/sd:NaN,strain=isFinite(mono)?tot*mono:NaN,days=loads.filter(function(x){return x>0;}).length;
    rows.push(['Training days',days+' of 7']);DAYS.forEach(function(d,i){if(loads[i]>0)rows.push([d+' session load',fmt(loads[i],0)+' AU ('+val('fl-r'+i)+' × '+val('fl-m'+i)+' min)']);});
    rows.push(['Weekly load',fmt(tot,0)+' AU']);rows.push(['Mean daily load',fmt(mean,0)+' AU']);rows.push(['Standard deviation of daily load',fmt(sd,0)+' AU']);rows.push(['Monotony (mean ÷ SD)',isFinite(mono)?fmt(mono,2):'–']);rows.push(['Strain (weekly load × monotony)',isFinite(strain)?fmt(strain,0)+' AU':'–']);
    var chart='<h3 class="fl-ch">Daily training load</h3>'+barChart(DAYS.map(function(d,i){return {l:d,v:Math.max(loads[i],0.0001),hi:loads[i]===Math.max.apply(null,loads)};}),'AU',0,'Training load for each day of the week');
    return {main:tot,mainTxt:fmt(tot,0),unit:'AU',rating:null,chart:chart,
      ptxt:'Session load = RPE × minutes (Foster et al., 2001). Monotony shows how similar each day’s load is: easy days and rest days lower it. Foster (1998) found that weeks of high load combined with high monotony, and so high strain, were linked with illness in athletes, which is why programmes alternate hard and easy days. Compare your own weeks rather than other people’s, because RPE is personal.'+(isFinite(mono)?'':' Monotony cannot be calculated when every day has the same load (a standard deviation of zero), which is the most monotonous pattern possible.'),
      rows:rows,inputs:DAYS.map(function(d,i){return [d+' load (AU)',loads[i]];}),
      method:'Session RPE method: load (AU) = session RPE (0–10) × duration (min). Monotony = mean daily load ÷ standard deviation of the seven daily loads (rest days count as 0; this calculator uses the sample SD); strain = weekly load × monotony.',
      refs:['foster01','foster98'],short:'Week: '+fmt(tot,0)+' AU'};
  }
};

/* ───────────────────────── Page wiring ───────────────────────── */
var root=document.querySelector('[data-fl-calc]');if(!root)return;
var key=root.getAttribute('data-fl-calc'),K=CALC[key];if(!K)return;
var REFS={};try{REFS=JSON.parse(($('fl-refs')||{}).textContent||'{}');}catch(e){}
var last=null,tracked=false,DP=(K.dp===undefined?1:K.dp);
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
  classCompare();
  if(!tracked){tracked=true;track('calculate');}
}
function classCompare(){
  var box=$('fl-class-out'),ta=$('fl-class');if(!box||!ta||!K.group)return;
  try{localStorage.setItem('sss-fl-class-'+key,ta.value);}catch(e){}
  if(last)last.classTxt='';
  var vs=parseList(ta.value);
  if(!last||last.gv===undefined){box.innerHTML='';return;}
  if(vs.length<2){box.innerHTML='<p class="fl-muted">Paste at least two class results to see where you rank.</p>';return;}
  var you=last.gv,lowB=K.group.better==='low',n=vs.length,better=0,eq=0;
  vs.forEach(function(v){if(Math.abs(v-you)<1e-9)eq++;else if(lowB?v<you:v>you)better++;});
  var rank=better+1,pc=(n-better-eq+0.5*eq)/n*100,mean=vs.reduce(function(a,b){return a+b;},0)/n;
  var sd=Math.sqrt(vs.reduce(function(a,b){return a+(b-mean)*(b-mean);},0)/(n-1)),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs);
  var gdp=K.group.dp===undefined?DP:K.group.dp,lab=K.group.label;
  var txt='Class comparison ('+lab+'): you '+fmt(you,gdp)+'; class of '+n+': mean '+fmt(mean,gdp)+', SD '+fmt(sd,gdp)+', range '+fmt(mn,gdp)+' to '+fmt(mx,gdp)+'. You would rank '+ord(rank)+' of '+(n+1)+' and score better than '+fmt(pc,0)+'% of the class.';
  last.classTxt=txt;
  var cw0=CW;CW=Math.round(clamp(box.clientWidth||640,300,640));var cch=classChart(vs,you,K.group.better,lab,gdp);CW=cw0;
  box.innerHTML=cch+'<table class="fl-rows"><tbody>'+[['Class results entered',n],['Class mean',fmt(mean,gdp)],['Standard deviation',fmt(sd,gdp)],['Range',fmt(mn,gdp)+' to '+fmt(mx,gdp)],['Your result',fmt(you,gdp)],['Your rank (including you)',ord(rank)+' of '+(n+1)],['Better than',fmt(pc,0)+'% of the class']].map(function(x){return '<tr><th scope="row">'+esc(x[0])+'</th><td>'+esc(String(x[1]))+'</td></tr>';}).join('')+'</tbody></table>';
}
function reportText(){
  if(!last)return '';
  var L=['Simply Sport Science Fitness Lab: '+K.name,'Date: '+today(),''];
  L.push('Inputs');last.inputs.forEach(function(i){L.push('  '+i[0]+': '+i[1]);});L.push('');
  L.push('Results');L.push('  '+K.main+': '+last.mainTxt+' '+last.unit+(last.rating?' ('+last.rating.t+')':''));
  last.rows.forEach(function(x){L.push('  '+x[0]+': '+x[1]);});L.push('');
  L.push('Comparison');L.push('  '+last.ptxt);if(last.classTxt)L.push('  '+last.classTxt);L.push('');L.push('Method');L.push('  '+last.method);L.push('');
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
  rows.push([new Date().toISOString().slice(0,10),K.name].concat(last.inputs.map(function(i){return i[1];})).concat([r(last.main,DP),last.rating?last.rating.t:'']));
  rows.push([]);rows.push(['Detailed results for the latest calculation']);last.rows.forEach(function(x){rows.push([x[0],x[1]]);});
  if(last.classTxt){rows.push([]);rows.push(['Class comparison',last.classTxt]);}
  rows.push([]);rows.push(['Method',last.method]);last.refs.forEach(function(k){if(REFS[k])rows.push(['Reference',REFS[k]]);});
  var csv='﻿'+rows.map(function(rw){return rw.map(csvCell).join(',');}).join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='fitness-lab-'+key+'-'+new Date().toISOString().slice(0,10)+'.csv';
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
  track('csv');
}
function drawHistory(){
  var box=$('fl-hist');if(!box)return;var h=store();
  if(!h.length){box.innerHTML='<p class="fl-muted">No saved attempts yet. Press <b>Save attempt</b> after a test to track your progress on this device.</p>';return;}
  var s=h.length>=2?historyChart(h.map(function(x){return {v:x.v,d:x.d.slice(5)};}),K.unit||K.main):'';
  s+='<div class="fl-table-wrap"><table class="fl-table"><thead><tr><th>Date</th><th>Attempt</th><th>'+esc(K.main)+'</th><th><span class="fl-sr">Delete</span></th></tr></thead><tbody>'+
    h.map(function(x,i){return '<tr><td>'+esc(x.d)+'</td><td>'+esc(x.s)+'</td><td>'+(K.fv?K.fv(x.v):fmt(x.v,DP))+'</td><td><button type="button" class="fl-del" data-i="'+i+'" aria-label="Delete attempt from '+esc(x.d)+'">×</button></td></tr>';}).reverse().join('')+'</tbody></table></div>'+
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
  l.push({d:new Date().toISOString().slice(0,10),s:last.short,v:r(last.main,DP),in:last.inputs.map(function(i){return i[1];}),rt:last.rating?last.rating.t:''});
  var b=this,o=b.textContent;if(save(l)){b.textContent='Saved ✓';drawHistory();track('save');}else b.textContent='Saving is blocked in this browser';
  setTimeout(function(){b.textContent=o;},1800);
};
var pd=$('fl-print-date');if(pd)pd.textContent=today();
document.querySelectorAll('.fl-today').forEach(function(e){e.textContent=today();});
var cta=$('fl-class');if(cta){try{cta.value=localStorage.getItem('sss-fl-class-'+key)||'';}catch(e){}cta.addEventListener('input',function(){classCompare();});var cc=$('fl-class-clear');if(cc)cc.onclick=function(){cta.value='';classCompare();};}
render();drawHistory();
var lastW=CW,rt=0;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var c=$('fl-chart');var w=Math.round(clamp(c&&c.clientWidth?c.clientWidth:640,300,640));if(Math.abs(w-lastW)>24){lastW=w;render();drawHistory();}},150);});

/* Expose for tests. */
window.SSS_FL={N:N,CALC:CALC,pctFrom:pctFrom,pctNormal:pctNormal,schofield:schofield,HRF:HRF,RMF:RMF,doddsAt:doddsAt};
})();
