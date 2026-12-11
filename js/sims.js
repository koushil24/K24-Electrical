(function(){
var NS='http://www.w3.org/2000/svg';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function slider(box,label,min,max,step,val,unit,fn,dec){var w=el('label','sm-row'),o=el('output','sm-val'),r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;
 function show(){o.textContent=(+r.value).toFixed(dec||0)+(unit?' '+unit:'')}
 r.addEventListener('input',function(){show();fn(+r.value)});w.appendChild(el('span','sm-lab',label));w.appendChild(r);w.appendChild(o);box.appendChild(w);show();
 return{el:r,get:function(){return +r.value},set:function(v){r.value=v;show();fn(+r.value)}}}
function tabs(box,names){var bar=el('div','chips sm-tabs'),ps=[];names.forEach(function(n,i){var b=el('button','chip'+(i?'':' on'),n);b.type='button';var p=el('div','sm-panel');if(i)p.hidden=true;b.onclick=function(){[].forEach.call(bar.children,function(x,j){x.className='chip'+(j===i?' on':'');ps[j].hidden=j!==i})};bar.appendChild(b);ps.push(p)});box.appendChild(bar);ps.forEach(function(p){box.appendChild(p)});return ps}
function legend(box,items){var d=el('div','sm-leg');items.forEach(function(i){var s=el('span');var k=el('i');k.style.background=i[0];s.appendChild(k);s.appendChild(document.createTextNode(i[1]));d.appendChild(s)});box.appendChild(d)}
function readouts(box,keys){var g=el('div','sm-out'),o={};keys.forEach(function(k){var c=el('div','sm-cell');c.appendChild(el('span','sm-k',k[1]));var v=el('b','sm-v','-');c.appendChild(v);g.appendChild(c);o[k[0]]=v});box.appendChild(g);return o}
function canvas(box,w,h,label){var c=document.createElement('canvas');c.width=w;c.height=h;c.className='sm-cv';c.setAttribute('role','img');c.setAttribute('aria-label',label);box.appendChild(c);return c}
function assembly(box,cfg){
 var wrap=el('div','sm-asm'),svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',cfg.vb||('0 0 '+cfg.w+' '+cfg.h));svg.setAttribute('role','img');svg.setAttribute('aria-label',cfg.label);
 var kids={};cfg.parts.forEach(function(p){if(p.parent){(kids[p.parent]=kids[p.parent]||[]).push(p)}});
 function draw(p){return '<g class="part" data-p="'+p.id+'" tabindex="0" role="button" aria-label="'+p.name+'">'+p.draw+(kids[p.id]||[]).map(draw).join('')+'</g>'}
 svg.innerHTML='<g transform="translate('+(cfg.ox||0)+' '+(cfg.oy||0)+')">'+cfg.base+cfg.parts.filter(function(p){return !p.parent}).map(draw).join('')+'</g>';
 wrap.appendChild(svg);box.appendChild(wrap);
 var cap=el('div','box sm-cap');cap.setAttribute('aria-live','polite');var info=el('div','box sm-info');
 var t=0,anim=0;var sl=slider(box,'Disassembly',0,100,1,0,'%',function(v){t=v/100;upd()});
 var bt=el('div','sm-btns');
 function mk(label,fn){var b=el('button','btn s g',label);b.type='button';b.onclick=fn;bt.appendChild(b)}
 function go(to){cancelAnimationFrame(anim);var from=t*100,t0=null,d=Math.abs(to-from)*45;if(reduced()||d<1){sl.set(to);return}
  (function f(ts){if(t0===null)t0=ts;var k=clamp((ts-t0)/d,0,1);sl.set(from+(to-from)*k);if(k<1)anim=requestAnimationFrame(f)})(performance.now())}
 mk('Disassemble',function(){go(100)});mk('Assemble',function(){go(0)});mk('Reset',function(){cancelAnimationFrame(anim);sl.set(0)});
 box.appendChild(bt);box.appendChild(cap);box.appendChild(info);
 function upd(){cfg.parts.forEach(function(p){var g=svg.querySelector('[data-p="'+p.id+'"]'),k=clamp((t-p.ts)/(p.te-p.ts||1),0,1);k=k*k*(3-2*k);g.style.transform='translate('+(p.dx*k).toFixed(1)+'px,'+(p.dy*k).toFixed(1)+'px)'});
  var s=cfg.stages.filter(function(x){return t<=x.to})[0]||cfg.stages[cfg.stages.length-1];cap.textContent=t===0?cfg.start:s.text}
 function show(id){var p=cfg.parts.filter(function(x){return x.id===id})[0];if(!p)return;[].forEach.call(svg.querySelectorAll('.part'),function(g){g.classList.toggle('sel',g.dataset.p===id)});info.textContent='';info.appendChild(el('h4','',p.name));info.appendChild(el('p','',p.does));var f=el('p');f.appendChild(el('b','','Common faults: '));f.appendChild(document.createTextNode(p.fault));info.appendChild(f)}
 svg.addEventListener('click',function(e){var g=e.target.closest('.part');if(g)show(g.dataset.p)});
 svg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var g=e.target.closest('.part');if(g){e.preventDefault();show(g.dataset.p)}}});
 info.appendChild(el('p','note','Tap any part to see what it does and how it fails.'));box.appendChild(el('p','note',cfg.note));upd()}
function loop(box,step){var run=!reduced(),last=0,id=0,btn=el('button','btn s g',run?'Pause':'Play');btn.type='button';
 function f(ts){if(!box.isConnected)return;var dt=last?Math.min((ts-last)/1000,.1):0;last=ts;if(run)step(dt);id=requestAnimationFrame(f)}
 btn.onclick=function(){run=!run;btn.textContent=run?'Pause':'Play';if(!run)last=0};id=requestAnimationFrame(f);return{btn:btn,once:function(){step(0)}}}
var S=window.K24Sims={};
/* ================= INDUCTION MOTOR ================= */
S['induction-motor']=function(root){
 var ps=tabs(root,['Parts and assembly','Run the motor']);
 var sh='<rect x="190" y="119" width="12" height="12" fill="none"/>';
 var P=[
 {id:'cover',name:'Terminal box cover',ts:0,te:.12,dx:0,dy:-42,draw:'<rect x="352" y="34" width="62" height="10" rx="2" fill="#94a3b8" stroke="#475569"/>',does:'Closes the terminal box, which holds the terminals where the supply cables connect. Links in the box set star or delta.',fault:'Loose or overheated terminals, burnt lugs, moisture entering the box.'},
 {id:'fancover',name:'Fan cover',ts:.12,te:.27,dx:-70,dy:0,draw:'<rect x="150" y="84" width="52" height="82" rx="10" fill="#475569" stroke="#94a3b8"/><path d="M158 100h36M158 114h36M158 128h36M158 142h36" stroke="#94a3b8" stroke-width="2"/>',does:'Guards people from the fan and guides cooling air along the frame fins.',fault:'A blocked or damaged cover reduces cooling and the motor overheats.'},
 {id:'fan',name:'Cooling fan',ts:.27,te:.42,dx:-45,dy:0,draw:'<rect x="206" y="96" width="26" height="58" rx="3" fill="#2f6f8f" stroke="#7dd3fc"/><path d="M209 102l20 10M209 116l20 10M209 130l20 10M209 144l20-10" stroke="#bae6fd" stroke-width="2"/>',does:'Fitted on the shaft. It blows air over the frame to carry the heat away.',fault:'Broken blades or a loose fan cause vibration and overheating.'},
 {id:'nde',name:'Non-drive-end shield and bearing',ts:.42,te:.57,dx:-28,dy:0,draw:'<rect x="238" y="78" width="24" height="94" rx="3" fill="#7a889c" stroke="#cbd5e1"/><rect x="243" y="108" width="14" height="34" rx="2" fill="#e2e8f0" stroke="#475569"/>',does:'Holds the rear bearing and keeps the rotor centred inside the stator.',fault:'Worn bearings cause noise, heat and vibration. Too little or too much grease also damages them.'},
 {id:'de',name:'Drive-end shield and bearing',ts:.57,te:.72,dx:28,dy:0,draw:'<rect x="512" y="78" width="24" height="94" rx="3" fill="#7a889c" stroke="#cbd5e1"/><rect x="517" y="108" width="14" height="34" rx="2" fill="#e2e8f0" stroke="#475569"/>',does:'Holds the front bearing, which carries the load from the shaft (coupling, belt or gear).',fault:'Overload, misalignment or excess belt tension wear this bearing out first.'},
 {id:'rotor',name:'Rotor and shaft (squirrel cage)',ts:.72,te:1,dx:110,dy:0,draw:'<rect x="190" y="119" width="450" height="12" fill="#cbd5e1" stroke="#64748b"/><rect x="300" y="96" width="174" height="58" fill="#7b8aa0" stroke="#cbd5e1"/><path d="M302 104h170M302 113h170M302 122h170M302 131h170M302 140h170M302 148h170" stroke="#d9a441" stroke-width="3"/><rect x="296" y="96" width="6" height="58" fill="#c77d2a"/><rect x="472" y="96" width="6" height="58" fill="#c77d2a"/><rect x="610" y="113" width="24" height="6" fill="#94a3b8"/>',does:'A laminated core with aluminium or copper bars joined by end rings. The rotating field induces current in the bars, and the current makes torque.',fault:'Broken rotor bars give low torque, speed swings and high current. A bent shaft or worn bearings make the rotor rub the stator.'},
 {id:'stator',name:'Stator frame, core and winding',ts:0,te:0,dx:0,dy:0,draw:'<rect x="262" y="70" width="250" height="110" rx="6" fill="#5b6b82" stroke="#cbd5e1"/><path d="M276 70v-10M292 70v-10M308 70v-10M324 70v-10M420 70v-10M436 70v-10M452 70v-10M468 70v-10M484 70v-10M276 180v10M292 180v10M308 180v10M324 180v10M340 180v10M356 180v10M372 180v10M388 180v10M404 180v10M420 180v10M436 180v10M452 180v10M468 180v10M484 180v10" stroke="#94a3b8" stroke-width="3"/><rect x="266" y="90" width="242" height="70" fill="#0f172a"/><rect x="280" y="88" width="214" height="74" fill="#8896ab" opacity=".55"/><rect x="268" y="96" width="14" height="58" rx="6" fill="#c77d2a"/><rect x="492" y="96" width="14" height="58" rx="6" fill="#c77d2a"/><rect x="340" y="46" width="76" height="26" fill="#6b7a90" stroke="#475569"/>',does:'A steel frame holding a laminated core with a three-phase copper winding. The winding carries the supply and creates the rotating magnetic field.',fault:'Insulation failure, inter-turn and earth faults, a burnt winding and overheating from overload or poor cooling.'}];
 assembly(ps[0],{vb:'70 0 700 270',w:840,h:250,ox:0,oy:26,label:'Exploded view of a three-phase induction motor',base:'',parts:P.slice().sort(function(a,b){return a.id==='stator'?-1:b.id==='stator'?1:0}),start:'Fully assembled. Drag the slider or press Disassemble. Tap a part to learn about it.',stages:[{to:.12,text:'Step 1: isolate and lock out the supply, prove it dead, then open the terminal box and disconnect and label the leads.'},{to:.27,text:'Step 2: remove the fan cover.'},{to:.42,text:'Step 3: remove the cooling fan from the shaft (use a puller if it is tight).'},{to:.57,text:'Step 4: remove the non-drive-end shield with its bearing.'},{to:.72,text:'Step 5: remove the drive-end shield with its bearing.'},{to:1,text:'Step 6: withdraw the rotor and shaft carefully, supporting its weight so it does not drag on the stator winding. The stator frame and winding stay behind.'}],note:'Typical order only. Always follow the manufacturer manual and your company procedure, and lock out the supply first.'});
 /* run */
 var run=ps[1],left=el('div','sm-vis'),ctl=el('div','sm-ctl');run.appendChild(left);run.appendChild(ctl);
 var cv=canvas(left,300,300,'Motor cross-section showing the rotating magnetic field and the rotor'),cw=canvas(left,300,90,'Three-phase currents'),ct=canvas(left,300,170,'Torque against speed curve');
 legend(left,[['#ef4444','Field N pole'],['#3b82f6','Field S pole'],['#fb923c','Rotor marker']]);
 var F=slider(ctl,'Supply frequency',30,60,1,50,'Hz',calc),V=slider(ctl,'Supply voltage',60,110,1,100,'% of rated',calc),L=slider(ctl,'Load torque',0,160,1,100,'% of rated',calc),K=slider(ctl,'Slow motion',5,100,1,50,'x slower',function(){});
 var pw=el('label','sm-row');pw.appendChild(el('span','sm-lab','Poles'));var sel=document.createElement('select');[2,4,6,8].forEach(function(n){var o=el('option','',n+' poles');o.value=n;sel.appendChild(o)});sel.value=4;sel.onchange=calc;pw.appendChild(sel);ctl.appendChild(pw);
 var out=readouts(ctl,[['ns','Synchronous speed'],['n','Rotor speed'],['s','Slip'],['fr','Rotor frequency'],['tm','Max torque'],['i','Stator current'],['pf','Power factor'],['st','Status']]);
 var lp=loop(ctl,anim);ctl.appendChild(lp.btn);var rb=el('button','btn s g','Rated conditions');rb.type='button';rb.onclick=function(){sel.value=4;F.set(50);V.set(100);L.set(100)};ctl.appendChild(rb);
 ctl.appendChild(el('p','note','Simplified per-unit model: an equivalent circuit with fixed constants, so values are approximate and for learning. Torque and current are shown against the rated values at 50 Hz and 100 % voltage. The animation is slowed down so you can see the rotation.'));
 var R=0.2221*0.1916,X0=0.2221,Kn=1/((R/0.04)/((R/0.04)*(R/0.04)+X0*X0)),st={};
 function circ(s,f,v){var X=X0*f/50,a=R/s,z=Math.sqrt(a*a+X*X);return{T:Kn*v*v*(a/(a*a+X*X))*(50/f),I2:v/z,c:a/z,sn:X/z,X:X}}
 function cur(s,f,v){var c=circ(s,f,v),im=0.35*v/(f/50),re=c.I2*c.c,im2=c.I2*c.sn+im;return{I:Math.sqrt(re*re+im2*im2),pf:re/Math.sqrt(re*re+im2*im2)}}
 var Irated=cur(0.04,50,1).I;
 function calc(){var f=F.get(),v=V.get()/100,p=+sel.value,tl=L.get()/100,ns=120*f/p,sm=R/(X0*f/50),tmax=circ(sm,f,v).T,s,stall=false;
  if(tl>tmax){stall=true;s=1}else if(tl<=0.001){s=0.0005}else{var lo=1e-4,hi=sm;for(var k=0;k<60;k++){var mid=(lo+hi)/2;if(circ(mid,f,v).T<tl)lo=mid;else hi=mid}s=(lo+hi)/2}
  var c=cur(Math.max(s,1e-4),f,v);st={f:f,v:v,p:p,ns:ns,s:s,sm:sm,tl:tl,tmax:tmax,stall:stall,n:ns*(1-s),I:c.I/Irated,pf:c.pf};
  out.ns.textContent=ns.toFixed(0)+' rpm';out.n.textContent=st.n.toFixed(0)+' rpm';out.s.textContent=(s*100).toFixed(2)+' %';out.fr.textContent=(s*f).toFixed(2)+' Hz';out.tm.textContent=tmax.toFixed(2)+' x rated';out.i.textContent=st.I.toFixed(2)+' x rated';out.pf.textContent=c.pf.toFixed(2);
  out.st.textContent=stall?'Stalled: load is above the maximum torque':(tl<=0.001?'Running at no load':(st.I>1.15?'Overloaded: current above rated':'Running normally'));out.st.style.color=stall?'#ef4444':(st.I>1.15?'#fb923c':'#34d399');
  curve();lp.once()}
 function curve(){var g=ct.getContext('2d'),W=300,H=170,ns=st.ns,ym=Math.max(st.tmax,st.tl)*1.15;g.clearRect(0,0,W,H);g.strokeStyle='#64748b';g.lineWidth=1;g.beginPath();g.moveTo(30,10);g.lineTo(30,H-24);g.lineTo(W-8,H-24);g.stroke();
  g.fillStyle='#9db0c9';g.font='10px sans-serif';g.fillText('Torque',2,12);g.fillText('Speed (rpm)',W-150,H-8);g.fillText('0',24,H-10);g.fillText(ns.toFixed(0),W-34,H-10);
  function X(n){return 30+(W-40)*n/ns}function Y(t){return H-24-(H-40)*t/ym}
  g.strokeStyle='#38bdf8';g.lineWidth=2;g.beginPath();for(var i=0;i<=100;i++){var s=1-i/100*0.999,T=circ(s,st.f,st.v).T,x=X(ns*(1-s)),y=Y(T);if(i)g.lineTo(x,y);else g.moveTo(x,y)}g.stroke();
  g.strokeStyle='#fb923c';g.setLineDash([5,4]);g.beginPath();g.moveTo(30,Y(st.tl));g.lineTo(W-8,Y(st.tl));g.stroke();g.setLineDash([]);
  g.fillStyle=st.stall?'#ef4444':'#34d399';g.beginPath();g.arc(X(st.n),Y(st.stall?0:st.tl),6,0,7);g.fill();g.fillStyle='#fb923c';g.fillText('Load',W-40,Y(st.tl)-4)}
 var th=0,tr=0,ph=0;
 function anim(dt){var sl=1/K.get(),w=2*Math.PI;th+=w*(st.ns/60)*sl*dt;tr+=w*(st.n/60)*sl*dt;ph=(th*st.p/2)%w;
  var g=cv.getContext('2d'),cx=150,cy=150;g.clearRect(0,0,300,300);g.fillStyle='#1e2a3d';g.strokeStyle='#64748b';g.beginPath();g.arc(cx,cy,140,0,7);g.fill();g.stroke();g.fillStyle='#0f172a';g.beginPath();g.arc(cx,cy,104,0,7);g.fill();
  var cs=['#ef4444','#eab308','#3b82f6'],ic=[Math.cos(ph),Math.cos(ph-2*Math.PI/3),Math.cos(ph-4*Math.PI/3)];
  for(var k=0;k<12;k++){var a=k*Math.PI/6,pi=[0,2,1,0,2,1,0,2,1,0,2,1][k%6===0?0:0];}
  var order=[0,2,1,0,2,1],sign=[1,-1,1,-1,1,-1];
  for(var k=0;k<6;k++){var a=-k*Math.PI/3-Math.PI/2+Math.PI/6,pi=order[k],cur_=ic[pi]*sign[k],al=.25+.75*Math.abs(cur_);g.save();g.translate(cx+122*Math.cos(a),cy+122*Math.sin(a));g.rotate(a);g.globalAlpha=al;g.fillStyle=cs[pi];g.fillRect(-9,-14,18,28);g.restore()}
  g.globalAlpha=1;var P=st.p;for(var i=0;i<P;i++){var a0=th+i*2*Math.PI/P-Math.PI/P*.6,a1=a0+2*Math.PI/P*.6;g.strokeStyle=i%2?'#3b82f6':'#ef4444';g.lineWidth=10;g.beginPath();g.arc(cx,cy,97,a0,a1);g.stroke()}
  g.fillStyle='#475569';g.strokeStyle='#cbd5e1';g.lineWidth=2;g.beginPath();g.arc(cx,cy,86,0,7);g.fill();g.stroke();
  for(var b=0;b<16;b++){var a=tr+b*Math.PI/8;g.fillStyle=b===0?'#fb923c':'#d9a441';g.beginPath();g.arc(cx+72*Math.cos(a),cy+72*Math.sin(a),b===0?7:4,0,7);g.fill()}
  g.fillStyle='#94a3b8';g.beginPath();g.arc(cx,cy,18,0,7);g.fill();g.strokeStyle='#ef4444';g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+70*Math.cos(th),cy+70*Math.sin(th));g.stroke();g.strokeStyle='#fb923c';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+50*Math.cos(tr),cy+50*Math.sin(tr));g.stroke();
  var w2=cw.getContext('2d');w2.clearRect(0,0,300,90);w2.lineWidth=2;for(var q=0;q<3;q++){w2.strokeStyle=cs[q];w2.beginPath();for(var x=0;x<=280;x++){var y=45-34*Math.cos(x/280*2*Math.PI-q*2*Math.PI/3);if(x)w2.lineTo(10+x,y);else w2.moveTo(10+x,y)}w2.stroke()}
  var cxp=10+280*(ph/(2*Math.PI));w2.strokeStyle='#e8eef8';w2.lineWidth=1;w2.beginPath();w2.moveTo(cxp,4);w2.lineTo(cxp,86);w2.stroke()}
 calc();
};
/* ================= TRANSFORMER ================= */
S['transformer']=function(root){
 var ps=tabs(root,['Parts and assembly','Run the transformer']);
 var rect=function(x,y,w,h,f,s,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" stroke="'+(s||'none')+'"/>'};
 var fins=function(x){var s='';for(var i=0;i<6;i++)s+=rect(x,232+i*19,20,13,'#334155','#64748b',2);return s};
 var hvb='',lvb='';[190,260,330].forEach(function(x){hvb+=rect(x,146,18,50,'#cbd5e1','#64748b',3)+'<path d="M'+(x-3)+' 160h24M'+(x-3)+' 172h24M'+(x-3)+' 184h24" stroke="#94a3b8" stroke-width="3"/>'});
 [225,295,365].forEach(function(x){lvb+=rect(x,164,14,32,'#94a3b8','#64748b',3)});
 var P=[
 {id:'tank',name:'Tank, oil and radiators',ts:0,te:0,dx:0,dy:0,draw:rect(160,210,240,150,'#1e293b','#64748b',4)+rect(164,222,232,134,'#a16207','none',3).replace('fill="#a16207"','fill="#a16207" opacity=".28"')+fins(140)+fins(400),does:'A steel tank filled with insulating oil. The oil insulates and carries heat from the windings to the fins, which add cooling surface.',fault:'Oil leaks, low oil level, blocked radiators and contaminated oil (checked by oil tests).'},
 {id:'hvb',name:'HV bushings',ts:0,te:.18,dx:0,dy:-110,draw:hvb,does:'Insulated terminals that bring the high-voltage supply through the lid into the tank.',fault:'Cracked porcelain, oil leaks, dirt tracking and loose clamps.'},
 {id:'lvb',name:'LV bushings',ts:0,te:.18,dx:0,dy:-110,draw:lvb,does:'Insulated terminals for the low-voltage side.',fault:'Overheated connections and loose lugs.'},
 {id:'cons',name:'Conservator and breather',ts:.1,te:.28,dx:40,dy:-60,draw:rect(420,150,110,30,'#475569','#94a3b8',15)+'<path d="M440 180L410 203" stroke="#94a3b8" stroke-width="4"/>'+rect(500,180,14,28,'#38bdf8','#0ea5e9',3).replace('fill="#38bdf8"','fill="#38bdf8" opacity=".6"'),does:'A small tank that lets the oil expand and contract as it heats and cools. The breather dries the air that enters.',fault:'Silica gel turning from blue to pink shows it is wet. Low oil level in the conservator.'},
 {id:'lid',name:'Tank lid',ts:.28,te:.5,dx:-230,dy:-170,draw:rect(150,196,260,14,'#64748b','#cbd5e1',2),does:'Seals the tank and carries the bushings and fittings.',fault:'Leaking gaskets let in moisture and air.'},
 {id:'core',name:'Laminated core',ts:.5,te:.75,dx:0,dy:-130,draw:rect(205,225,150,18,'#94a3b8','#cbd5e1')+rect(205,327,150,18,'#94a3b8','#cbd5e1')+rect(205,225,22,120,'#94a3b8','#cbd5e1')+rect(333,225,22,120,'#94a3b8','#cbd5e1')+'<path d="M210 232h140M210 336h140" stroke="#64748b" stroke-width="1"/>',does:'Thin insulated steel sheets that guide the magnetic flux with low loss. The core and windings together are called the active part.',fault:'Shorted laminations or two earth points in the core cause overheating and extra loss.'},
 {id:'hv',parent:'core',name:'HV winding',ts:.85,te:1,dx:170,dy:0,draw:rect(186,242,60,88,'#3b82f6','#93c5fd',8).replace('fill="#3b82f6"','fill="#3b82f6" opacity=".7"')+'<path d="M190 256h52M190 270h52M190 284h52M190 298h52M190 312h52" stroke="#bfdbfe" stroke-width="1.5"/>',does:'The outer winding. It has more turns and is insulated for the high voltage.',fault:'Insulation ageing, moisture and inter-turn faults.'},
 {id:'lv',parent:'core',name:'LV winding',ts:.75,te:.9,dx:-110,dy:0,draw:rect(196,250,40,72,'#f59e0b','#fde68a',6)+'<path d="M200 262h32M200 274h32M200 286h32M200 298h32M200 310h32" stroke="#92400e" stroke-width="1.5"/>',does:'The winding next to the core. It has fewer turns for the lower voltage and carries a larger current.',fault:'Inter-turn short circuits, loose connections and overheating.'}];
 assembly(ps[0],{w:760,h:380,ox:100,label:'Exploded view of an oil-filled transformer',base:'',parts:P,start:'Fully assembled. Drag the slider or press Disassemble. Tap a part to learn about it.',stages:[{to:.18,text:'Step 1: isolate, earth and lock out, then remove the bushings.'},{to:.28,text:'Step 2: remove the conservator pipework and breather.'},{to:.5,text:'Step 3: lift off the lid.'},{to:.75,text:'Step 4: lift the active part (core and windings) out of the tank.'},{to:1,text:'Step 5: the windings are shown separated from the core. In practice the coils are not slid off like this: this is a conceptual view.'}],note:'Conceptual exploded view of a simplified transformer. Real transformers are drained, lifted and handled only by trained people following the manufacturer procedure.'});
 var run=ps[1],left=el('div','sm-vis'),ctl=el('div','sm-ctl');run.appendChild(left);run.appendChild(ctl);
 var cv=canvas(left,300,260,'Transformer core with primary and secondary coils and flux'),cb=canvas(left,300,130,'Power and losses');
 legend(left,[['#38bdf8','Magnetic flux'],['#fb923c','Current']]);
 var Vp=slider(ctl,'Primary voltage',100,260,1,230,'V',calc),N2=slider(ctl,'Secondary turns (N1 = 1000)',40,600,1,100,'turns',calc),F=slider(ctl,'Frequency',40,60,1,50,'Hz',calc),Ld=slider(ctl,'Load current',0,150,1,100,'% of rated',calc),K=slider(ctl,'Slow motion',5,100,1,50,'x slower',function(){});
 var out=readouts(ctl,[['ratio','Turns ratio N1:N2'],['voc','Secondary no-load voltage'],['v2','Secondary on-load voltage'],['reg','Voltage drop'],['i2','Secondary current'],['i1','Primary current (approx.)'],['p2','Output power'],['loss','Losses (copper + core)'],['eff','Efficiency'],['flux','Core flux (rated = 100 %)']]);
 var warn=el('div','box warn');warn.hidden=true;ctl.appendChild(warn);
 var lp=loop(ctl,anim);ctl.appendChild(lp.btn);var rb=el('button','btn s g','Rated conditions');rb.type='button';rb.onclick=function(){Vp.set(230);N2.set(100);F.set(50);Ld.set(100)};ctl.appendChild(rb);
 ctl.appendChild(el('p','note','Simplified model of a 1 kVA single-phase transformer with N1 = 1000 turns: 4 % impedance (1.5 % resistive), 10 W core loss at 230 V, unity-power-factor load. The drop is subtracted in simple arithmetic, so values are approximate and for learning.'));
 var S0=1000,st={};
 function calc(){var vp=Vp.get(),n2=N2.get(),f=F.get(),l=Ld.get()/100,voc=vp*n2/1000,v2n=230*n2/1000,i2=l*S0/v2n,zq=0.04*v2n*v2n/S0,rq=0.015*v2n*v2n/S0,v2=Math.max(voc-i2*zq,0),p2=v2*i2,pcu=i2*i2*rq,pfe=10*Math.pow(vp/230,2),p1=p2+pcu+pfe,i1=p1/vp,fl=(vp/230)/(f/50)*100;
  st={vp:vp,n2:n2,f:f,voc:voc,v2:v2,i2:i2,i1:i1,p2:p2,pcu:pcu,pfe:pfe,p1:p1,fl:fl,l:l};
  out.ratio.textContent='1000 : '+n2+' ('+(1000/n2).toFixed(2)+' : 1)';out.voc.textContent=voc.toFixed(2)+' V';out.v2.textContent=v2.toFixed(2)+' V';out.reg.textContent=(voc>0?(voc-v2)/voc*100:0).toFixed(2)+' %';out.i2.textContent=i2.toFixed(2)+' A';out.i1.textContent=i1.toFixed(2)+' A';out.p2.textContent=p2.toFixed(0)+' W';out.loss.textContent=(pcu+pfe).toFixed(1)+' W';out.eff.textContent=(p1>0?p2/p1*100:0).toFixed(2)+' %';out.flux.textContent=fl.toFixed(0)+' %';
  warn.hidden=!(fl>110||l>1.05);warn.textContent=fl>110?'Over-fluxed: the voltage-to-frequency ratio is above rated, so the core saturates, magnetising current rises sharply and the transformer overheats.':'Overloaded: current above rated, so copper loss and temperature rise.';
  bars();lp.once()}
 function bars(){var g=cb.getContext('2d'),W=300,H=130,items=[['Input',st.p1,'#38bdf8'],['Output',st.p2,'#34d399'],['Cu loss',st.pcu,'#fb923c'],['Core loss',st.pfe,'#a78bfa']],mx=Math.max(st.p1,1200);g.clearRect(0,0,W,H);g.font='11px sans-serif';
  items.forEach(function(it,i){var y=8+i*30,w=(W-130)*it[1]/mx;g.fillStyle='#9db0c9';g.fillText(it[0],4,y+15);g.fillStyle=it[2];g.fillRect(70,y,Math.max(w,1),20);g.fillStyle='#e8eef8';g.fillText(it[1].toFixed(it[1]<100?1:0)+' W',74+w,y+15)})}
 var t0=0;
 function anim(dt){t0+=2*Math.PI*st.f/ K.get()*dt;var g=cv.getContext('2d'),W=300,H=260,s=Math.sin(t0),fl=clamp(st.fl/100,0,1.6);g.clearRect(0,0,W,H);
  g.fillStyle='#64748b';g.fillRect(70,30,170,200);g.fillStyle='#0b1220';g.fillRect(106,66,98,128);
  var glow=Math.abs(s)*Math.min(fl,1.3);g.fillStyle='rgba(56,189,248,'+(0.12+0.5*glow).toFixed(2)+')';g.fillRect(70,30,170,200);g.fillStyle='#0b1220';g.fillRect(106,66,98,128);
  var n1=10,n2=clamp(Math.round(st.n2/100),1,10);
  function coil(x,n,col,amp){for(var i=0;i<n;i++){var y=56+i*(140/Math.max(n,1))+(140/n)/2-6;g.fillStyle=col;g.fillRect(x,y,34,8)}}
  coil(53,n1,'#3b82f6');coil(213,n2,'#f59e0b');
  g.strokeStyle='#38bdf8';g.lineWidth=3+3*Math.min(fl,1.5);g.globalAlpha=0.35+0.65*Math.abs(s);var d=s>=0?1:-1;
  [[88,48,222,48],[222,48,222,212],[222,212,88,212],[88,212,88,48]].forEach(function(l){});
  g.setLineDash([10,8]);g.lineDashOffset=-(t0*14)*(s>=0?1:-1);g.beginPath();g.rect(88,48,134,164);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  var ia=Math.sin(t0),np=10;function dots(x,amp,col){var sp=amp;g.fillStyle=col;for(var k=0;k<7;k++){var pos=((k/7)+(t0*0.35*(amp>0?1:0))*(ia>=0?1:-1))%1;if(pos<0)pos+=1;var y=60+pos*136;g.beginPath();g.arc(x,y,2+Math.min(amp/20,3),0,7);g.fill()}}
  var a1=clamp(st.i1*2,0,60),a2=clamp(st.i2*0.6,0,60);dots(70,a1,'#fb923c');dots(240,a2,'#fb923c');
  g.fillStyle='#e8eef8';g.font='bold 13px sans-serif';g.fillText('Primary',8,18);g.fillText(st.vp.toFixed(0)+' V',8,250);g.fillText('Secondary',226,18);g.fillText(st.v2.toFixed(1)+' V',232,250);
  g.font='11px sans-serif';g.fillStyle='#9db0c9';g.fillText('N1 = 1000',8,34);g.fillText('N2 = '+st.n2,246,34);g.fillText('Flux '+st.fl.toFixed(0)+' %',118,132)}
 calc();
};
})();
