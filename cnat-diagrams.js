/* Simply Sport Science: interactive labelling diagrams (heart, respiratory system, skeleton, muscles).
   Usage: <div class="sss-dg" data-diagram="heart"></div>. Modes: Explore (tap a structure), Labels (show all), Quiz (find it).
   Also exposes window.SSSDiagrams.svg(name, {labels:true}) for static, fully labelled versions. */
(function(){
"use strict";
var C={bone:"#EDE7F6",boneS:"#B9A9DE",skin:"#2A2350",skinS:"#5B4BA0",musc:"#E2557A",muscS:"#9E2A4C",blue:"#3B82F6",blueD:"#1D4ED8",red:"#EF4444",redD:"#B91C1C",lung:"#F2A7B8",lungS:"#C2607A",hl:"#FDE047"};
function L(x1,y1,x2,y2,w,col,cap){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(col||C.bone)+'" stroke-width="'+w+'" stroke-linecap="'+(cap||"round")+'"/>';}
function bone(x1,y1,x2,y2,w){return L(x1,y1,x2,y2,w+3,C.boneS)+L(x1,y1,x2,y2,w,C.bone)+'<circle cx="'+x1+'" cy="'+y1+'" r="'+(w*0.72)+'" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="1.5"/><circle cx="'+x2+'" cy="'+y2+'" r="'+(w*0.72)+'" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="1.5"/>';}
function g(id,inner){return '<g class="hs" data-id="'+id+'">'+inner+'</g>';}

/* ---------------- SKELETON ---------------- */
function skeleton(){
  var s='', X=320, i;
  var ribs='';for(i=0;i<7;i++){var y=160+i*17,w=58-Math.abs(i-2.5)*3;ribs+='<path d="M'+(X-6)+','+y+' C'+(X-w-6)+','+(y-8)+' '+(X-w-14)+','+(y+22)+' '+(X-20)+','+(y+30)+'" fill="none" stroke="'+C.boneS+'" stroke-width="7.5" stroke-linecap="round"/><path d="M'+(X-6)+','+y+' C'+(X-w-6)+','+(y-8)+' '+(X-w-14)+','+(y+22)+' '+(X-20)+','+(y+30)+'" fill="none" stroke="'+C.bone+'" stroke-width="5" stroke-linecap="round"/>'+
    '<path d="M'+(X+6)+','+y+' C'+(X+w+6)+','+(y-8)+' '+(X+w+14)+','+(y+22)+' '+(X+20)+','+(y+30)+'" fill="none" stroke="'+C.boneS+'" stroke-width="7.5" stroke-linecap="round"/><path d="M'+(X+6)+','+y+' C'+(X+w+6)+','+(y-8)+' '+(X+w+14)+','+(y+22)+' '+(X+20)+','+(y+30)+'" fill="none" stroke="'+C.bone+'" stroke-width="5" stroke-linecap="round"/>';}
  var vert='';for(i=0;i<20;i++){var vy=112+i*12.5;vert+='<rect x="'+(X-8)+'" y="'+vy+'" width="16" height="9.5" rx="3" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="1.5"/>';}
  // pelvis (not labelled)
  s+='<path d="M'+(X-62)+',372 C'+(X-70)+',340 '+(X-30)+',346 '+(X-10)+',362 L'+(X+10)+',362 C'+(X+30)+',346 '+(X+70)+',340 '+(X+62)+',372 C'+(X+56)+',400 '+(X+30)+',414 '+(X+16)+',418 L'+(X-16)+',418 C'+(X-30)+',414 '+(X-56)+',400 '+(X-62)+',372 Z" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/><ellipse cx="'+X+'" cy="392" rx="18" ry="14" fill="#1C1442" opacity=".55"/>';
  s+=g("scapula",'<path d="M262,146 L298,150 L282,214 Z" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2" opacity=".75"/><path d="M378,146 L342,150 L358,214 Z" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2" opacity=".75"/>');
  s+=g("ribs",ribs+'<rect x="'+(X-5)+'" y="150" width="10" height="92" rx="4" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="1.5"/>');
  s+=g("vertebrae",vert);
  s+=g("cranium",'<ellipse cx="'+X+'" cy="58" rx="36" ry="42" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2.5"/><ellipse cx="'+(X-13)+'" cy="60" rx="8" ry="9" fill="#1C1442"/><ellipse cx="'+(X+13)+'" cy="60" rx="8" ry="9" fill="#1C1442"/><path d="M'+(X-4)+',72 L'+X+',82 L'+(X+4)+',72 Z" fill="#1C1442"/><path d="M'+(X-20)+',92 Q'+X+',112 '+(X+20)+',92" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/>');
  s+=g("clavicle",L(314,140,262,134,10,C.boneS)+L(314,140,262,134,7)+L(326,140,378,134,10,C.boneS)+L(326,140,378,134,7));
  s+=g("humerus",bone(258,148,246,266,12)+bone(382,148,394,266,12));
  s+=g("radius",bone(238,280,224,390,7)+bone(402,280,416,390,7));
  s+=g("ulna",bone(252,280,244,392,7)+bone(388,280,396,392,7));
  s+='<ellipse cx="234" cy="414" rx="14" ry="20" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/><ellipse cx="406" cy="414" rx="14" ry="20" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/>';
  s+=g("femur",bone(296,426,290,544,15)+bone(344,426,350,544,15));
  s+=g("patella",'<ellipse cx="290" cy="560" rx="9" ry="11" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/><ellipse cx="350" cy="560" rx="9" ry="11" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/>');
  s+=g("tibia",bone(294,576,296,672,11)+bone(346,576,344,672,11));
  s+=g("fibula",bone(278,580,281,668,6)+bone(362,580,359,668,6));
  s+='<path d="M286,684 Q296,676 304,684 L310,700 L276,700 Z" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/><path d="M354,684 Q344,676 336,684 L330,700 L364,700 Z" fill="'+C.bone+'" stroke="'+C.boneS+'" stroke-width="2"/>';
  return {vb:"0 0 640 712",vbt:"190 0 260 712",body:s};
}
var SK=[
 {id:"cranium",n:"Cranium",i:"The skull. It protects the brain.",a:[350,52],l:[470,52]},
 {id:"clavicle",n:"Clavicle",i:"The collarbone. It connects the arm to the trunk and is often fractured in falls onto the shoulder.",a:[282,136],l:[160,120]},
 {id:"scapula",n:"Scapula",i:"The shoulder blade. It forms part of the shoulder joint and anchors muscles such as the deltoids and trapezius.",a:[360,178],l:[490,168]},
 {id:"humerus",n:"Humerus",i:"The upper arm bone. It forms the shoulder joint with the scapula and the elbow joint with the radius and ulna.",a:[252,206],l:[160,200]},
 {id:"ribs",n:"Ribs",i:"Twelve pairs of curved bones forming the rib cage. They protect the heart and lungs and move during breathing.",a:[366,224],l:[490,232]},
 {id:"vertebrae",n:"Vertebrae",i:"The bones of the spine. They protect the spinal cord and allow the trunk to bend and twist.",a:[328,300],l:[490,300]},
 {id:"radius",n:"Radius",i:"The forearm bone on the thumb side. It lets the forearm rotate.",a:[230,336],l:[160,336]},
 {id:"ulna",n:"Ulna",i:"The forearm bone on the little-finger side. It forms the main hinge of the elbow with the humerus.",a:[399,336],l:[490,370]},
 {id:"femur",n:"Femur",i:"The thigh bone: the longest and strongest bone in the body. It forms the hip and knee joints.",a:[293,486],l:[160,470]},
 {id:"patella",n:"Patella",i:"The kneecap. It protects the knee joint and helps the quadriceps extend the knee.",a:[359,560],l:[490,540]},
 {id:"tibia",n:"Tibia",i:"The shin bone. The larger, inner bone of the lower leg, which carries most of the body's weight.",a:[345,626],l:[490,620]},
 {id:"fibula",n:"Fibula",i:"The thin outer bone of the lower leg. It helps stabilise the ankle.",a:[279,626],l:[160,630]}
];

/* ---------------- MUSCLES ---------------- */
function silhouette(cx){
  var f=C.skin,st=C.skinS,s='';
  s+='<circle cx="'+cx+'" cy="46" r="27" fill="'+f+'" stroke="'+st+'" stroke-width="2"/><rect x="'+(cx-11)+'" y="70" width="22" height="20" fill="'+f+'"/>';
  s+='<path d="M'+(cx-62)+',98 Q'+cx+',84 '+(cx+62)+',98 L'+(cx+58)+',175 Q'+(cx+44)+',220 '+(cx+48)+',262 L'+(cx+54)+',304 L'+(cx-54)+',304 L'+(cx-48)+',262 Q'+(cx-44)+',220 '+(cx-58)+',175 Z" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
  [-1,1].forEach(function(d){
    s+=L(cx+d*70,108,cx+d*82,214,30,st)+L(cx+d*70,108,cx+d*82,214,26,f);
    s+=L(cx+d*82,220,cx+d*90,318,26,st)+L(cx+d*82,220,cx+d*90,318,22,f);
    s+='<ellipse cx="'+(cx+d*92)+'" cy="336" rx="12" ry="17" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
    s+=L(cx+d*27,306,cx+d*30,452,48,st)+L(cx+d*27,306,cx+d*30,452,44,f);
    s+=L(cx+d*30,462,cx+d*30,592,36,st)+L(cx+d*30,462,cx+d*30,592,32,f);
    s+='<ellipse cx="'+(cx+d*36)+'" cy="606" rx="20" ry="9" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
  });
  return s;
}
function M(d){return '<path d="'+d+'" fill="'+C.musc+'" stroke="'+C.muscS+'" stroke-width="1.6" opacity=".93"/>';}
function E(x,y,rx,ry,rot){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+(rot||0)+' '+x+' '+y+')" fill="'+C.musc+'" stroke="'+C.muscS+'" stroke-width="1.6" opacity=".93"/>';}
function muscles(){
  var F=190,B=470,s='';
  s+=silhouette(F)+silhouette(B);
  s+='<text x="'+F+'" y="640" text-anchor="middle" font-size="14" font-weight="800" fill="#A39FC0" letter-spacing="2">FRONT</text><text x="'+B+'" y="640" text-anchor="middle" font-size="14" font-weight="800" fill="#A39FC0" letter-spacing="2">BACK</text>';
  // front
  s+=g("deltoids",E(F-66,114,17,22,-12)+E(F+66,114,17,22,12)+E(B-66,114,17,22,12)+E(B+66,114,17,22,-12));
  s+=g("pectorals",M("M"+(F-4)+",112 Q"+(F-48)+",104 "+(F-52)+",126 Q"+(F-46)+",158 "+(F-4)+",152 Z")+M("M"+(F+4)+",112 Q"+(F+48)+",104 "+(F+52)+",126 Q"+(F+46)+",158 "+(F+4)+",152 Z"));
  s+=g("biceps",E(F-75,168,10,34,-6)+E(F+75,168,10,34,6));
  var ab='';[0,1,2].forEach(function(r){[-1,1].forEach(function(d){ab+='<rect x="'+(F+(d<0?-21:2))+'" y="'+(166+r*28)+'" width="19" height="24" rx="6" fill="'+C.musc+'" stroke="'+C.muscS+'" stroke-width="1.5" opacity=".93"/>';});});
  s+=g("abdominals",ab+'<rect x="'+(F-21)+'" y="250" width="42" height="30" rx="10" fill="'+C.musc+'" stroke="'+C.muscS+'" stroke-width="1.5" opacity=".93"/>');
  s+=g("quadriceps",E(F-28,372,19,62,3)+E(F+28,372,19,62,-3));
  // back
  s+=g("trapezius",M("M"+B+",80 L"+(B+52)+",104 Q"+(B+30)+",130 "+B+",196 Q"+(B-30)+",130 "+(B-52)+",104 Z"));
  s+=g("latissimus",M("M"+(B-50)+",128 Q"+(B-22)+",150 "+(B-6)+",206 L"+(B-8)+",246 Q"+(B-38)+",222 "+(B-54)+",176 Z")+M("M"+(B+50)+",128 Q"+(B+22)+",150 "+(B+6)+",206 L"+(B+8)+",246 Q"+(B+38)+",222 "+(B+54)+",176 Z"));
  s+=g("triceps",E(B-76,166,10,34,6)+E(B+76,166,10,34,-6));
  s+=g("gluteals",E(B-24,292,25,23)+E(B+24,292,25,23));
  s+=g("hamstrings",E(B-28,384,16,56,3)+E(B+28,384,16,56,-3));
  s+=g("gastrocnemius",E(B-30,496,16,30)+E(B+30,496,16,30));
  s+=g("soleus",E(B-30,553,11,24)+E(B+30,553,11,24));
  return {vb:"-170 0 1050 652",vbt:"70 0 520 652",body:s};
}
var MU=[
 {id:"deltoids",n:"Deltoids",i:"Top of the shoulder. Abduction (and flexion and extension) at the shoulder, e.g. raising the arms sideways.",a:[124,114],l:[0,96]},
 {id:"pectorals",n:"Pectorals",i:"Chest. Adduction and horizontal flexion at the shoulder, e.g. a forehand drive or chest pass.",a:[160,130],l:[0,146]},
 {id:"biceps",n:"Biceps",i:"Front of the upper arm. Flexion at the elbow, e.g. the upward phase of a bicep curl.",a:[115,180],l:[0,196]},
 {id:"abdominals",n:"Abdominals",i:"Front of the trunk. Flexion of the trunk and core stability, e.g. a sit-up.",a:[178,208],l:[0,246]},
 {id:"quadriceps",n:"Quadriceps",i:"Front of the thigh. Extension at the knee, e.g. kicking a ball.",a:[164,380],l:[0,380]},
 {id:"trapezius",n:"Trapezius",i:"Upper back and neck. Moves and stabilises the shoulder blade and extends the neck.",a:[488,120],l:[660,90]},
 {id:"latissimus",n:"Latissimus dorsi",i:"Side of the back. Adduction and extension at the shoulder, e.g. pulling the arm down in front crawl.",a:[512,186],l:[660,186]},
 {id:"triceps",n:"Triceps",i:"Back of the upper arm. Extension at the elbow, e.g. pushing up in a press-up.",a:[548,150],l:[660,138]},
 {id:"gluteals",n:"Gluteals",i:"Buttocks. Extension (and abduction) at the hip, e.g. driving out of the blocks.",a:[498,292],l:[660,282]},
 {id:"hamstrings",n:"Hamstrings",i:"Back of the thigh. Flexion at the knee and extension at the hip, e.g. drawing the leg back to kick.",a:[504,390],l:[660,388]},
 {id:"gastrocnemius",n:"Gastrocnemius",i:"Calf. Plantar flexion at the ankle (pointing the toes), e.g. pushing off when jumping.",a:[504,492],l:[660,482]},
 {id:"soleus",n:"Soleus",i:"Lower calf, under the gastrocnemius. Plantar flexion at the ankle, e.g. running on the balls of the feet.",a:[506,558],l:[660,566]}
];

/* ---------------- HEART ---------------- */
function heart(){
  var s='';
  // vessels behind
  s+=g("venacava",'<path d="M226,40 L226,170" stroke="'+C.blueD+'" stroke-width="34" stroke-linecap="round"/><path d="M226,40 L226,170" stroke="'+C.blue+'" stroke-width="28"/><path d="M120,330 L190,256" stroke="'+C.blueD+'" stroke-width="34" stroke-linecap="round"/><path d="M120,330 L190,256" stroke="'+C.blue+'" stroke-width="28" stroke-linecap="round"/>');
  s+=g("aorta",'<path d="M356,292 L356,130 Q356,52 296,54 Q246,58 250,112" fill="none" stroke="'+C.redD+'" stroke-width="38" stroke-linecap="round"/><path d="M356,292 L356,130 Q356,52 296,54 Q246,58 250,112" fill="none" stroke="'+C.red+'" stroke-width="32" stroke-linecap="round"/>');
  s+=g("pulmonaryartery",'<path d="M300,292 L300,168 Q300,140 270,140 L160,140" fill="none" stroke="'+C.blueD+'" stroke-width="30" stroke-linecap="round"/><path d="M300,292 L300,168 Q300,140 270,140 L160,140" fill="none" stroke="'+C.blue+'" stroke-width="24" stroke-linecap="round"/><path d="M302,170 Q320,158 400,160 L470,160" fill="none" stroke="'+C.blueD+'" stroke-width="30" stroke-linecap="round"/><path d="M302,170 Q320,158 400,160 L470,160" fill="none" stroke="'+C.blue+'" stroke-width="24" stroke-linecap="round"/>');
  s+=g("pulmonaryvein",'<path d="M540,206 L452,212" stroke="'+C.redD+'" stroke-width="24" stroke-linecap="round"/><path d="M540,206 L452,212" stroke="'+C.red+'" stroke-width="18" stroke-linecap="round"/><path d="M540,250 L456,244" stroke="'+C.redD+'" stroke-width="24" stroke-linecap="round"/><path d="M540,250 L456,244" stroke="'+C.red+'" stroke-width="18" stroke-linecap="round"/>');
  // chambers
  s+=g("ra",'<path d="M170,236 Q168,168 236,166 Q300,168 304,232 Q304,282 244,288 Q172,290 170,236 Z" fill="#60A5FA" stroke="'+C.blueD+'" stroke-width="4"/>');
  s+=g("la",'<path d="M336,226 Q338,170 398,170 Q462,172 462,230 Q460,280 404,284 Q338,284 336,226 Z" fill="#F87171" stroke="'+C.redD+'" stroke-width="4"/>');
  s+=g("rv",'<path d="M182,302 L314,302 L314,478 Q290,500 262,486 Q196,444 182,302 Z" fill="#3B82F6" stroke="'+C.blueD+'" stroke-width="5"/>');
  s+=g("lv",'<path d="M326,302 L462,302 Q456,410 400,470 Q352,516 326,494 Z" fill="#EF4444" stroke="'+C.redD+'" stroke-width="9"/>');
  s+='<line x1="320" y1="298" x2="320" y2="492" stroke="#7F1D1D" stroke-width="10" stroke-linecap="round"/>';
  // valves
  s+=g("tricuspid",'<path d="M206,294 L226,314 M246,294 L230,314" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M266,294 L250,316" stroke="#fff" stroke-width="6" stroke-linecap="round"/>');
  s+=g("bicuspid",'<path d="M374,292 L394,316 M418,292 L398,316" stroke="#fff" stroke-width="6" stroke-linecap="round"/>');
  s+=g("semilunar",'<path d="M286,296 Q300,282 314,296" fill="none" stroke="#fff" stroke-width="5"/><path d="M342,296 Q356,282 370,296" fill="none" stroke="#fff" stroke-width="5"/>');
  s+='<text x="232" y="232" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">RA</text><text x="400" y="232" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">LA</text><text x="250" y="400" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">RV</text><text x="388" y="400" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">LV</text>';
  s+='<text x="320" y="548" text-anchor="middle" font-size="13" fill="#A39FC0">Seen from the front: the heart’s right side is on the left of the diagram.</text>';
  return {vb:"-150 0 1000 560",vbt:"100 20 470 540",body:s};
}
var HE=[
 {id:"ra",n:"Right atrium",i:"Receives deoxygenated blood from the body through the vena cava.",a:[200,212],l:[40,212]},
 {id:"rv",n:"Right ventricle",i:"Pumps deoxygenated blood to the lungs through the pulmonary artery.",a:[214,410],l:[40,410]},
 {id:"la",n:"Left atrium",i:"Receives oxygenated blood from the lungs through the pulmonary veins.",a:[440,250],l:[600,262]},
 {id:"lv",n:"Left ventricle",i:"Pumps oxygenated blood to the whole body through the aorta. It has the thickest muscular wall.",a:[430,380],l:[600,410]},
 {id:"venacava",n:"Vena cava",i:"The large vein that brings deoxygenated blood from the body into the right atrium.",a:[226,70],l:[40,60]},
 {id:"aorta",n:"Aorta",i:"The largest artery. It carries oxygenated blood from the left ventricle to the body.",a:[356,110],l:[600,90]},
 {id:"pulmonaryartery",n:"Pulmonary artery",i:"Carries deoxygenated blood from the right ventricle to the lungs.",a:[180,140],l:[40,140]},
 {id:"pulmonaryvein",n:"Pulmonary veins",i:"Carry oxygenated blood from the lungs back to the left atrium.",a:[536,206],l:[600,184]},
 {id:"tricuspid",n:"Tricuspid valve",i:"Between the right atrium and right ventricle. Stops blood flowing back into the atrium.",a:[228,308],l:[40,350]},
 {id:"bicuspid",n:"Bicuspid (mitral) valve",i:"Between the left atrium and left ventricle. Stops blood flowing back into the atrium.",a:[410,308],l:[600,334]},
 {id:"semilunar",n:"Semilunar valves",i:"At the exits to the pulmonary artery and aorta. They stop blood flowing back into the ventricles.",a:[300,290],l:[40,282]}
];

/* ---------------- RESPIRATORY ---------------- */
function lungs(){
  var s='';
  s+=g("lungs",'<path d="M232,190 Q150,200 120,300 Q96,400 118,470 Q190,476 270,452 Q296,350 290,236 Q276,196 232,190 Z" fill="'+C.lung+'" stroke="'+C.lungS+'" stroke-width="4"/><path d="M408,190 Q490,200 520,300 Q544,400 522,470 Q450,476 370,452 Q344,350 350,236 Q364,196 408,190 Z" fill="'+C.lung+'" stroke="'+C.lungS+'" stroke-width="4"/>');
  s+=g("bronchioles",'<g fill="none" stroke="#B4536C" stroke-width="5" stroke-linecap="round"><path d="M262,256 Q232,290 206,330 M232,296 Q236,340 222,380 M206,330 Q180,350 168,390 M206,330 Q198,370 196,420 M222,380 Q240,410 246,440"/><path d="M378,256 Q408,290 434,330 M408,296 Q404,340 418,380 M434,330 Q460,350 472,390 M434,330 Q442,370 444,420 M418,380 Q400,410 394,440"/></g>');
  s+=g("bronchi",'<path d="M320,196 L262,256" stroke="#8E3550" stroke-width="20" stroke-linecap="round"/><path d="M320,196 L378,256" stroke="#8E3550" stroke-width="20" stroke-linecap="round"/><path d="M320,196 L262,256" stroke="#E7899F" stroke-width="13" stroke-linecap="round"/><path d="M320,196 L378,256" stroke="#E7899F" stroke-width="13" stroke-linecap="round"/>');
  var rings='';for(var y=58;y<192;y+=14)rings+='<line x1="304" y1="'+y+'" x2="336" y2="'+y+'" stroke="#8E3550" stroke-width="4"/>';
  s+=g("trachea",'<rect x="302" y="40" width="36" height="162" rx="10" fill="#E7899F" stroke="#8E3550" stroke-width="3"/>'+rings);
  s+=g("diaphragm",'<path d="M92,520 Q320,410 548,520" fill="none" stroke="#7C2D12" stroke-width="26" stroke-linecap="round"/><path d="M92,520 Q320,410 548,520" fill="none" stroke="#C2410C" stroke-width="20" stroke-linecap="round"/>');
  var al='';[[540,92],[566,104],[548,120],[576,128],[530,122],[560,148]].forEach(function(p){al+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="15" fill="#F9C2CF" stroke="#C2607A" stroke-width="2.5"/>';});
  s+=g("alveoli",'<circle cx="552" cy="118" r="64" fill="#1C1442" stroke="#FDBA74" stroke-width="3"/>'+al+'<path d="M500,140 Q540,170 600,142" fill="none" stroke="'+C.red+'" stroke-width="4"/><path d="M506,96 Q550,70 598,100" fill="none" stroke="'+C.blue+'" stroke-width="4"/><line x1="490" y1="150" x2="444" y2="380" stroke="#FDBA74" stroke-width="2" stroke-dasharray="6 5"/>');
  return {vb:"-110 0 840 570",vbt:"70 20 570 530",body:s};
}
var LU=[
 {id:"trachea",n:"Trachea",i:"The windpipe. It carries air to and from the lungs; rings of cartilage keep it open.",a:[304,110],l:[80,90]},
 {id:"bronchi",n:"Bronchi",i:"The two tubes that branch from the trachea, one into each lung.",a:[290,226],l:[80,190]},
 {id:"bronchioles",n:"Bronchioles",i:"Smaller airways that branch through the lungs and end in the alveoli.",a:[196,420],l:[50,444]},
 {id:"lungs",n:"Lungs",i:"The organs of gas exchange, containing the bronchioles and millions of alveoli.",a:[140,300],l:[50,310]},
 {id:"alveoli",n:"Alveoli",i:"Tiny air sacs with thin walls, a large surface area and many capillaries, where oxygen and carbon dioxide are exchanged.",a:[608,148],l:[640,240]},
 {id:"diaphragm",n:"Diaphragm",i:"A dome-shaped sheet of muscle below the lungs. It contracts and flattens to draw air in.",a:[470,470],l:[620,520]}
];

var D={
 skeleton:{t:"The skeleton: major bones",f:skeleton,r:SK},
 muscles:{t:"Major skeletal muscles",f:muscles,r:MU,fs:22},
 heart:{t:"The heart",f:heart,r:HE,fs:19},
 lungs:{t:"The respiratory system",f:lungs,r:LU}
};

function labelsSvg(d,fs){
  var s='';fs=fs||d.fs||17;
  d.r.forEach(function(r){
    var lx=r.l[0],ly=r.l[1],ax=r.a[0],ay=r.a[1],left=lx<ax;
    s+='<g class="lb" data-id="'+r.id+'"><line x1="'+ax+'" y1="'+ay+'" x2="'+(left?lx+6:lx-6)+'" y2="'+ly+'" stroke="#FDE047" stroke-width="2"/><circle cx="'+ax+'" cy="'+ay+'" r="4" fill="#FDE047"/>'+
      '<text x="'+lx+'" y="'+(ly+5)+'" text-anchor="'+(left?"end":"start")+'" font-size="'+fs+'" font-weight="800" fill="#fff" stroke="#0E0A24" stroke-width="4" paint-order="stroke">'+r.n+'</text></g>';
  });
  return s;
}
function svg(name,opt){
  var d=D[name],o=d.f();opt=opt||{};
  return '<svg data-vb="'+o.vb+'" data-vbt="'+(o.vbt||o.vb)+'" viewBox="'+(opt.vb||(opt.labels?o.vb:(o.vbt||o.vb)))+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+d.t+'" font-family="Segoe UI,system-ui,sans-serif">'+o.body+(opt.labels?labelsSvg(d,opt.fs):'<g class="lbs"></g>')+'</svg>';
}
window.SSSDiagrams={svg:svg,data:D};

/* ---------------- interactive widget ---------------- */
var css='.sss-dg{background:#120C30;border:1px solid #33275F;border-radius:16px;padding:16px;margin:18px 0}'+
'.sss-dg .dg-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}'+
'.sss-dg .dg-t{font-size:15px;font-weight:900;color:#fff}.sss-dg .dg-t small{display:block;font-size:12px;font-weight:600;color:#A39FC0}'+
'.sss-dg .dg-m{display:flex;gap:6px}.sss-dg .dg-m button{padding:7px 13px;border-radius:99px;border:1px solid #4B3C8A;background:#1C1442;color:#D4D0EA;font-weight:800;font-size:12.5px;cursor:pointer;font-family:inherit}'+
'.sss-dg .dg-m button.on{background:#F97316;border-color:#F97316;color:#1a0a00}'+
'.sss-dg .dg-w{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px;align-items:start}'+
'.sss-dg svg{width:100%;height:auto;display:block;background:radial-gradient(circle at 50% 40%,#22184D,#120C30 70%);border-radius:12px}'+
'.sss-dg .hs{cursor:pointer;transition:filter .15s,opacity .15s}.sss-dg .hs:hover{filter:drop-shadow(0 0 6px #FDE047) brightness(1.12)}'+
'.sss-dg .hs.sel{filter:drop-shadow(0 0 8px #FDE047) drop-shadow(0 0 3px #FDE047) brightness(1.18)}'+
'.sss-dg .hs.ok{filter:drop-shadow(0 0 8px #34D399) brightness(1.15)}.sss-dg .hs.no{filter:drop-shadow(0 0 8px #F87171)}'+
'.sss-dg .dg-p{background:#1C1442;border:1px solid #33275F;border-radius:12px;padding:14px;min-height:140px}'+
'.sss-dg .dg-p h5{font-size:17px;font-weight:900;color:#FDE047;margin:0 0 6px}.sss-dg .dg-p p{font-size:13.5px;color:#D4D0EA;line-height:1.6;margin:0}'+
'.sss-dg .dg-p .q{font-size:12px;color:#A39FC0;margin-top:10px}'+
'.sss-dg .dg-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.sss-dg .dg-list button{padding:5px 10px;border-radius:99px;border:1px solid #33275F;background:#150F38;color:#D4D0EA;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit}'+
'.sss-dg .dg-list button.on{border-color:#FDE047;color:#FDE047}'+
'.sss-dg .dg-score{font-size:22px;font-weight:900;color:#fff}.sss-dg .dg-btn{margin-top:10px;padding:8px 16px;border-radius:99px;border:0;background:#FDE047;color:#2a1a00;font-weight:900;cursor:pointer;font-family:inherit}'+
'@media(max-width:720px){.sss-dg .dg-w{grid-template-columns:1fr}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function mount(el){
  var name=el.getAttribute("data-diagram"),d=D[name];if(!d)return;
  var mode="explore",sel=null,quiz=null;
  el.innerHTML='<div class="dg-top"><div class="dg-t">'+d.t+'<small>Tap a structure to learn about it, show all labels, or test yourself.</small></div><div class="dg-m"><button type="button" data-m="explore" class="on">Explore</button><button type="button" data-m="labels">Labels</button><button type="button" data-m="quiz">Quiz</button></div></div>'+
    '<div class="dg-w"><div class="dg-svg">'+svg(name)+'</div><div class="dg-p"></div></div>';
  var box=el.querySelector(".dg-svg"),panel=el.querySelector(".dg-p"),lbs=el.querySelector(".lbs");
  function hs(id){return box.querySelector('.hs[data-id="'+id+'"]');}
  function clear(){[].forEach.call(box.querySelectorAll(".hs"),function(h){h.classList.remove("sel","ok","no");});}
  function explorePanel(){
    var r=sel&&d.r.filter(function(x){return x.id===sel;})[0];
    panel.innerHTML=(r?'<h5>'+r.n+'</h5><p>'+r.i+'</p>':'<h5>Tap a structure</h5><p>Tap any coloured part of the diagram, or choose a name below.</p>')+
      '<div class="dg-list">'+d.r.map(function(x){return '<button type="button" data-id="'+x.id+'" class="'+(x.id===sel?"on":"")+'">'+x.n+'</button>';}).join("")+'</div>';
    [].forEach.call(panel.querySelectorAll(".dg-list button"),function(b){b.onclick=function(){pick(b.dataset.id);};});
  }
  function pick(id){
    if(mode==="quiz")return answer(id);
    sel=id;clear();var h=hs(id);if(h)h.classList.add("sel");
    if(mode==="labels")mode="explore",setMode("explore");
    explorePanel();
  }
  function newQuiz(){
    var order=d.r.map(function(x){return x.id;}).sort(function(){return Math.random()-.5;});
    quiz={order:order,k:0,score:0,tries:0};askQ();
  }
  function askQ(){
    clear();
    if(quiz.k>=quiz.order.length){panel.innerHTML='<h5>Quiz complete</h5><div class="dg-score">'+quiz.score+' / '+quiz.order.length+'</div><p>'+(quiz.score===quiz.order.length?"Perfect! You can label every structure.":"Try again to beat your score.")+'</p><button class="dg-btn" type="button">Play again</button>';panel.querySelector(".dg-btn").onclick=newQuiz;return;}
    var r=d.r.filter(function(x){return x.id===quiz.order[quiz.k];})[0];quiz.tries=0;
    panel.innerHTML='<h5>Find the '+r.n.toLowerCase()+'</h5><p>Tap it on the diagram.</p><p class="q">Question '+(quiz.k+1)+' of '+quiz.order.length+' · Score '+quiz.score+'</p>';
  }
  function answer(id){
    if(!quiz||quiz.k>=quiz.order.length)return;
    var want=quiz.order[quiz.k],r=d.r.filter(function(x){return x.id===want;})[0];
    if(id===want){if(quiz.tries===0)quiz.score++;hs(id).classList.add("ok");panel.innerHTML='<h5>Correct: '+r.n+'</h5><p>'+r.i+'</p>';quiz.k++;setTimeout(askQ,1300);}
    else{quiz.tries++;var h=hs(id);if(h){h.classList.add("no");setTimeout(function(){h.classList.remove("no");},600);}
      if(quiz.tries>=2){hs(want).classList.add("sel");panel.innerHTML='<h5>That is the '+r.n.toLowerCase()+'</h5><p>'+r.i+'</p>';quiz.k++;setTimeout(askQ,1800);}
      else panel.querySelector(".q").textContent="Not quite, try again. Question "+(quiz.k+1)+" of "+quiz.order.length+" · Score "+quiz.score;}
  }
  function setMode(m){
    mode=m;[].forEach.call(el.querySelectorAll(".dg-m button"),function(b){b.classList.toggle("on",b.dataset.m===m);});
    lbs.innerHTML=m==="labels"?labelsSvg(d):"";clear();
    var sv=box.querySelector("svg");sv.setAttribute("viewBox",m==="labels"?sv.getAttribute("data-vb"):sv.getAttribute("data-vbt"));
    if(m==="quiz")newQuiz();else{if(m==="labels")sel=null;explorePanel();}
  }
  [].forEach.call(el.querySelectorAll(".dg-m button"),function(b){b.onclick=function(){setMode(b.dataset.m);};});
  [].forEach.call(box.querySelectorAll(".hs"),function(h){h.addEventListener("click",function(){pick(h.dataset.id);});});
  explorePanel();
}
function boot(){[].forEach.call(document.querySelectorAll(".sss-dg[data-diagram]"),mount);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
