(function(){
var S=window.K24Sims,R3=window.K24R3;if(!S||!R3||!R3.Scene)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function slider(box,label,min,max,step,val,unit,fn,dec){var w=el('label','sm-row'),o=el('output','sm-val'),r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;function sh(){o.textContent=(+r.value).toFixed(dec||0)+(unit?' '+unit:'')}r.addEventListener('input',function(){sh();fn(+r.value)});w.appendChild(el('span','sm-lab',label));w.appendChild(r);w.appendChild(o);box.appendChild(w);sh();return{get:function(){return +r.value},set:function(v){r.value=v;sh();fn(+r.value)}}}
function tabs(box,names){var bar=el('div','chips sm-tabs'),ps=[];names.forEach(function(n,i){var b=el('button','chip'+(i?'':' on'),n);b.type='button';var p=el('div','sm-panel');if(i)p.hidden=true;b.onclick=function(){[].forEach.call(bar.children,function(x,j){x.className='chip'+(j===i?' on':'');ps[j].hidden=j!==i});if(window.__cttab)window.__cttab(i)};bar.appendChild(b);ps.push(p)});box.appendChild(bar);ps.forEach(function(p){box.appendChild(p)});return ps}
function btn(box,t,fn,cls){var b=el('button','btn s '+(cls||'g'),t);b.type='button';b.onclick=fn;box.appendChild(b);return b}
var BODY=[146,158,180],BLK=[44,48,58],COP=[212,128,56],STEEL=[172,180,194],LAM=[132,142,156],BRASS=[206,164,62],GRN=[60,170,100];
var XS=[-12,0,12],GAP=4;
function build(){var M=R3.Mesh,P=[];
 var base=M().boxG(-24,24,-16,-12,-9,9,BODY,{m:.3,s:25},6);
 var co=M().box(-10,10,-12,-10,-6,6,LAM,{m:.8,s:35}).box(-10,-8,-10,-3,-6,6,LAM,{m:.8,s:35}).box(8,10,-10,-3,-6,6,LAM,{m:.8,s:35}).cylY(0,0,3,-10,-3,28,LAM,{m:.8,s:35,g:200});
 var coil=M().tubeY(0,0,6.3,3.1,-9.6,-3.6,36,COP,{m:.65,s:35,g:1,ax:3,ic:[110,60,24]}).cylY(0,0,6.8,-9.8,-9.5,36,BLK,{m:.2}).cylY(0,0,6.8,-3.7,-3.4,36,BLK,{m:.2});
 P.push({id:'base',mesh:base.add(co),ts:0,te:0,d:[0,0,0]});P.push({id:'coil',mesh:coil,ts:0,te:0,d:[0,0,0]});
 var ft=M();XS.forEach(function(x){[-1,1].forEach(function(s){ft.box(x-2.4,x+2.4,8,10,s*4-1.2,s*4+1.2,COP,{m:.8,s:45,g:10});ft.box(x-2,x+2,5,8,s*4-1,s*4+1,COP,{m:.7,s:40,g:10});ft.box(x-2.2,x+2.2,6,8.6,Math.min(s*4,s*10),Math.max(s*4,s*10),BRASS,{m:.7,s:40});ft.box(x-3,x+3,5.5,10,Math.min(s*10,s*13.5),Math.max(s*10,s*13.5),BLK,{m:.2});ft.cylY(x,s*11.8,1.1,10,10.5,14,STEEL,{m:.85,s:45})})});
 P.push({id:'terms',mesh:ft,ts:.8,te:1,d:[0,10,0]});
 var mv=M();mv.box(-10,10,-3,-.5,-6,6,LAM,{m:.8,s:35,g:201});mv.box(-17.5,-15.5,-.5,10,-3,3,BLK,{m:.2});mv.box(15.5,17.5,-.5,10,-3,3,BLK,{m:.2});mv.box(-18,18,6,10,-3,3,BLK,{m:.2,s:10});
 XS.forEach(function(x){mv.box(x-3,x+3,10,11.2,-5,5,COP,{m:.8,s:45,g:20});mv.box(x-1.5,x+1.5,9.6,10.2,-1.3,1.3,STEEL,{m:.6})});
 [-14,14].forEach(function(x){for(var k=0;k<6;k++)mv.cylY(x,0,1.6,-.5+k*1.2,-.2+k*1.2,14,STEEL,{m:.8,s:40})});
 P.push({id:'mv',mesh:mv,ts:.5,te:.8,d:[0,24,0]});
 var ch=M();XS.forEach(function(x){for(var k=0;k<6;k++){ch.box(x-3.8,x+3.8,17+k*1.5,17.4+k*1.5,-6.4,6.4,STEEL,{m:.85,s:45})}ch.box(x-4,x-3.5,16,26.5,-6.6,6.6,BLK,{m:.2});ch.box(x+3.5,x+4,16,26.5,-6.6,6.6,BLK,{m:.2})});
 P.push({id:'chutes',mesh:ch,ts:.25,te:.5,d:[0,20,0]});
 var cv=M().boxG(-24,24,-12,27,-9,9,BODY,{m:.3,s:25},5,false,false);cv.f=cv.f.filter(function(f){return Math.abs(f.n[1])>.5||Math.abs(f.n[0])>.5||f.n[2]<-.5});
 cv.box(-8,8,27,27.8,-9,9,[176,188,208],{m:.3});cv.box(24,30,-2,14,-6,6,BLK,{m:.2,s:10});cv.box(-6,6,27.8,28.6,-1.6,1.6,[230,232,238],{m:.2});
 P.push({id:'cover',mesh:cv,cut:true,ts:0,te:.25,d:[0,28,0]});
 P.push({id:'arc',mesh:M(),off:[0,0,0],d:[0,0,0]});
 return P}
var INFO={cover:['Housing and cover','An insulating housing holds the parts, keeps people away from live contacts and carries the terminals, the coil terminals A1 and A2 and the auxiliary contact block on the side.','Cracks, burn marks, heat discolouration and loose terminal screws.'],chutes:['Arc chutes','Stacks of steel plates above the contacts. When the contacts open under load, the arc is drawn up into the plates, split into many short arcs and cooled until it goes out.','Broken or missing plates, soot and metal deposits. A missing arc chute lets the arc burn the contacts and housing.'],mv:['Armature, contact carrier and bridge contacts','The movable half of the magnet (armature) is joined to the carrier, which holds one bridge contact per pole. When the coil pulls the armature down, the bridges close on the fixed contacts. Springs push it open again when the coil is released.','Worn or welded contacts, a weak return spring, a sticking carrier, and a dirty or damaged armature face (loud hum).'],terms:['Fixed contacts and power terminals','Each pole has a pair of fixed contacts with a power terminal on each side: line side (L1, L2, L3) and load side (T1, T2, T3).','Loose terminal screws, overheated lugs and pitted or eroded contacts.'],coil:['Operating coil','A copper coil on the magnet. Current in the coil makes the magnetic field that pulls the armature in. The coil draws a large inrush current while the armature is open and a much smaller holding current once it is sealed.','An open or burnt coil. A coil that stays on without the armature sealing (low voltage, a stuck armature or a dirty pole face) overheats and burns out.'],base:['Magnet core and base','A laminated steel core completes the magnetic circuit with the armature. The pole faces are ground flat so the armature seals tightly.','Dirt, rust or a worn pole face, which cause chatter and noise.']};
var STAGES=[[.25,'Step 1: isolate the power and control supplies, prove dead and lock out. Then remove the housing cover.'],[.5,'Step 2: lift out the arc chutes.'],[.8,'Step 3: lift out the armature, carrier and bridge contacts.'],[1,'Step 4: the fixed contacts and terminals can now be inspected. The coil and magnet core stay fixed to the base.']];
function viewBtns(box,sc){var d=el('div','sm-btns');btn(d,'Isometric',function(){sc.cam.yaw=-.62;sc.cam.pitch=.3;sc.dirty=1});btn(d,'Front view',function(){sc.cam.yaw=0;sc.cam.pitch=.06;sc.dirty=1});btn(d,'Side view',function(){sc.cam.yaw=Math.PI/2;sc.cam.pitch=.06;sc.dirty=1});box.appendChild(d)}
S['contactor']=function(root){
 var ps=tabs(root,['3D model and assembly','Operation simulation']),a=ps[0];a.appendChild(el('p','note','Drag to rotate the model. Pinch or scroll to zoom. Tap a part to see what it does.'));
 var cv=document.createElement('canvas');cv.width=640;cv.height=460;cv.className='sm-cv3';cv.setAttribute('role','img');cv.setAttribute('aria-label','3D model of a three-pole contactor');a.appendChild(cv);
 var sc=R3.Scene(cv);sc.parts=build().filter(function(p){return p.id!=='arc'});sc.cam.dist=118;sc.cam.ty=10;sc.cam.yaw=-.62;sc.cam.pitch=.3;sc.cutAxis='z';sc.cutSign=-1;viewBtns(a,sc);
 var t=0,anim=0,cap=el('div','box sm-cap'),info=el('div','box sm-info');cap.setAttribute('aria-live','polite');info.appendChild(el('p','note','Tap any part to see what it does and how it fails.'));
 function apply(){sc.parts.forEach(function(p){var k=clamp((t-p.ts)/((p.te-p.ts)||1),0,1);if(p.ts===p.te)k=0;k=k*k*(3-2*k);p.off=[p.d[0]*k,p.d[1]*k,p.d[2]*k]});var s=STAGES.filter(function(x){return t<=x[0]})[0]||STAGES[3];cap.textContent=t===0?'Fully assembled. Drag the slider or press Disassemble.':s[1];sc.dirty=1}
 var sl=slider(a,'Disassembly',0,100,1,0,'%',function(v){t=v/100;apply()});
 var bt=el('div','sm-btns');function go(to){cancelAnimationFrame(anim);var from=t*100,t0=null,d=Math.abs(to-from)*55;if(reduced()||d<1){sl.set(to);return}(function f(ts){if(t0===null)t0=ts;var k=clamp((ts-t0)/d,0,1);sl.set(from+(to-from)*k);if(k<1)anim=requestAnimationFrame(f)})(performance.now())}
 btn(bt,'Disassemble',function(){go(100)});btn(bt,'Assemble',function(){go(0)});var cb=btn(bt,'Cutaway: off',function(){sc.cut=sc.cut===null?0:null;cb.textContent='Cutaway: '+(sc.cut===null?'off':'on');sc.dirty=1});a.appendChild(bt);a.appendChild(cap);a.appendChild(info);
 a.appendChild(el('p','note','Simplified three-pole contactor with the contact travel exaggerated. Real contactors are isolated and locked out by trained people before any work.'));
 function show(id){var f=INFO[id];if(!f)return;sc.sel=id;info.textContent='';info.appendChild(el('h4','',f[0]));info.appendChild(el('p','',f[1]));var p=el('p');p.appendChild(el('b','','Common faults: '));p.appendChild(document.createTextNode(f[2]));info.appendChild(p);sc.dirty=1}
 sc.onPick=function(id){if(id)show(id);else{sc.sel=null;sc.dirty=1}};apply();
 /* ---- simulation ---- */
 var run=ps[1],left=el('div','sm-vis'),ctl=el('div','sm-ctl');run.appendChild(left);run.appendChild(ctl);
 var cv2=document.createElement('canvas');cv2.width=640;cv2.height=460;cv2.className='sm-cv3';cv2.setAttribute('role','img');cv2.setAttribute('aria-label','Live 3D view of the contactor operating');left.appendChild(cv2);
 var sc2=R3.Scene(cv2);sc2.parts=build();sc2.parts.forEach(function(p){p.d=[0,0,0];p.off=[0,0,0]});sc2.cam.dist=86;sc2.cam.ty=7;sc2.cam.yaw=-.42;sc2.cam.pitch=.22;sc2.cutAxis='z';sc2.cutSign=-1;sc2.cut=0;sc2.parts=sc2.parts.filter(function(p){return p.id!=='chutes'||true});
 var chp=sc2.parts.filter(function(p){return p.id==='chutes'})[0];chp.cut=true;viewBtns(left,sc2);
 var vb=el('div','sm-btns');var cb2=btn(vb,'Cutaway: on',function(){sc2.cut=sc2.cut===null?0:null;cb2.textContent='Cutaway: '+(sc2.cut===null?'off':'on');sc2.dirty=1});left.appendChild(vb);
 var cc=document.createElement('canvas');cc.width=320;cc.height=190;cc.className='sm-cv';cc.setAttribute('role','img');cc.setAttribute('aria-label','Coil current and armature position against time');left.appendChild(cc);
 var lg=el('div','sm-leg');[['#38bdf8','Coil current (x holding current)'],['#fb923c','Armature position (0 open, 1 closed)']].forEach(function(i){var s=el('span'),k=el('i');k.style.background=i[0];s.appendChild(k);s.appendChild(document.createTextNode(i[1]));lg.appendChild(s)});left.appendChild(lg);
 var V=slider(ctl,'Coil voltage',0,120,1,100,'% of rated',function(){sc2.dirty=1}),Ld=slider(ctl,'Load current through contacts',0,8,.5,1,'x rated Ie',function(){}),K=slider(ctl,'Slow motion',5,100,1,40,'x slower',function(){});
 var cmd=false,cmdb=el('div','sk-opt');btn(cmdb,'Energise coil',function(){cmd=true;hist=[];tAbs=0;});btn(cmdb,'De-energise coil',function(){cmd=false;hist=[];tAbs=0});btn(cmdb,'Pulse (close then open)',function(){hist=[];tAbs=0;cmd=true;pulse=.9});ctl.appendChild(cmdb);
 var out={},grid=el('div','sm-out');[['cs','Coil command'],['ar','Armature'],['ic','Coil current'],['co','Main contacts'],['bn','Contact bounce'],['wr','Welding risk'],['op','Operations'],['wi','Contact wear index']].forEach(function(k){var c=el('div','sm-cell');c.appendChild(el('span','sm-k',k[1]));var v=el('b','sm-v','-');c.appendChild(v);grid.appendChild(c);out[k[0]]=v});ctl.appendChild(grid);
 var warn=el('div','box warn');warn.hidden=true;ctl.appendChild(warn);
 btn(ctl,'Reset counters',function(){ops=0;wear=0});
 ctl.appendChild(el('p','note','Simplified model of an AC contactor: pull-in at 85 % of rated coil voltage or more, drop-out below about 50 %, closing time about 20 ms and opening time about 12 ms. The coil draws about 8 times its holding current while the armature is open. The arc chute splits the arc when the contacts open under load. Contact wear index rises with (load / rated current) squared for each operation. Values are illustrative.'));
 var c=0,coilOn=false,pulse=0,hist=[],tAbs=0,ops=0,wear=0,prevC=0,bounce=0,tick=0,opened=false,welded=0,Ie=25;
 var chute=sc2.parts.filter(function(p){return p.id==='chutes'})[0],mvp=sc2.parts.filter(function(p){return p.id==='mv'})[0],coilp=sc2.parts.filter(function(p){return p.id==='coil'})[0],basep=sc2.parts.filter(function(p){return p.id==='base'})[0],tp=sc2.parts.filter(function(p){return p.id==='terms'})[0],arcp=sc2.parts.filter(function(p){return p.id==='arc'})[0];
 var movers=['mv'];
 function step(dt){var v=V.get()/100,ld=Ld.get();coilOn=cmd&&v>0;var vpull=v>=.85;var prev=c;
  if(coilOn&&c<1){if(vpull)c=Math.min(1,c+dt/.02);else if(v>=.5){c=.1+.08*Math.sin(tick*600)}}
  if((!coilOn||v<.5)&&c>0){c=Math.max(0,c-dt/.012)}
  if(coilOn&&c>=1){c=1}
  bounce=0;if(prev<1&&c>=1&&v<.97&&v>=.85){bounce=(.97-v)/.12}
  if(prev>=1&&c<1){opened=true}if(prev<1&&c>=1){ops++;wear+=Math.pow(Math.max(ld,0.05),2)*(ld>0?1:0)*(1+bounce)}
  if(prev>0&&c<=0&&opened){opened=false;ops++;wear+=Math.pow(Math.max(ld,0.05),2)*(ld>0?1:0)}
  var irel=coilOn?v*(1+7*(1-c)):0;if(pulse>0&&c>=1){pulse-=dt;if(pulse<=0){cmd=false;pulse=0}}
  tAbs+=dt;if(hist.length<2000)hist.push([tAbs,irel,c]);return{c:c,v:v,ld:ld,irel:irel,bounce:bounce}}
 var st={c:0,v:1,ld:1,irel:0,bounce:0};
 function arcMesh(){var m=R3.Mesh(),gap=GAP*(1-c),opening=c<1&&c>0&&!coilOn||(c<1&&c>0&&v_<.5),act=st.ld>0&&((c<1&&c>0)&&(!coilOn||v_<.5)&&gap<(st.ld>1.2?3.6:2.4)&&c<.98);var making=(c<1&&c>.4&&coilOn&&st.bounce>0&&st.ld>0);
  if(act||making){var inten=.6+.4*Math.abs(Math.sin(tick*40)),r=.9+.8*inten,ext=act?(st.ld>1.2?Math.min(9,2.5+gap*4):Math.min(4,1+gap*2)):0;XS.forEach(function(x){[-1,1].forEach(function(s){var top=10+Math.max(gap,.5)+ext;m.cylY(x,s*4,r*1.9,10,top,12,st.ld>1.5?[255,120,60]:[120,150,255],{m:0,s:5});m.cylY(x,s*4,r,10,top,10,st.ld>1.5?[255,220,170]:[235,242,255],{m:0,s:5})})})}return m}
 var v_=1;
 mvp.glow=null;coilp.glow=function(g){var k=clamp(st.irel/8,0,1),h=clamp((st.irel-3)/6,0,1);return mix(mix(COP,[255,170,80],k*.5),[255,70,30],h*(coilOn&&c<.9?1:0))};
 basep.glow=function(g){if(g!==200)return null;var k=coilOn?clamp(st.v,0,1.2)*(.4+.6*c):0;return mix(LAM,[90,180,255],k*.7)};
 tp.glow=function(g){var k=(c>=1&&st.ld>0)?clamp(st.ld/4,.1,1):0;return mix(COP,[255,110,40],k)};
 mvp.glow=function(g){if(g!==20)return null;var k=(c>=1&&st.ld>0)?clamp(st.ld/4,.1,1):0;return mix(COP,[255,110,40],k)};
 function frame(dt){tick+=dt;if(dt){var rdt=dt/K.get();st=step(rdt);v_=st.v}var gap=GAP*(1-c)+(st.bounce>0?.6*Math.abs(Math.sin(tick*70))*st.bounce*(c>=.97?1:0):0);mvp.off=[0,gap,0];arcp.mesh=arcMesh();sc2.dirty=1;
  out.cs.textContent=coilOn?'Energised':'De-energised';out.ar.textContent=c>=1?'Sealed (closed)':c<=0?'Open':'Moving ('+(c*100).toFixed(0)+' %)';out.ic.textContent=st.irel.toFixed(1)+' x holding';out.co.textContent=c>=1?'Closed':'Open';out.bn.textContent=st.bounce>0?'Yes ('+(st.bounce*100).toFixed(0)+' %)':'None';
  var risk='Low';if(st.ld>=3&&(st.v<.95||st.bounce>0))risk='High';else if(st.ld>=1.5&&st.v<.95)risk='Medium';out.wr.textContent=risk;out.wr.style.color=risk==='High'?'#ef4444':risk==='Medium'?'#fb923c':'#34d399';out.op.textContent=String(ops);out.wi.textContent=wear.toFixed(1)+' (1.0 per operation at rated current)';
  var msg='';if(coilOn&&st.v<.85&&c<1&&c>=0&&st.v>=.5){msg='The coil voltage is below the pull-in level (85 %). The armature does not seat: it hums and chatters and the coil keeps drawing its large inrush current, so it overheats and can burn out.'}else if(coilOn&&st.v<.5){msg='The coil voltage is below about 50 %, so the contactor drops out or cannot close.'}else if(!coilOn&&c>0&&c<1&&st.ld>0){msg=''}if(c>=1&&st.v<.85&&st.v>=.5&&coilOn){msg='A sag to this voltage may let the contactor stay closed, but if it drops out and tries to re-close at this voltage it will chatter. Low voltage is a common cause of welded contacts.'}warn.hidden=!msg;warn.textContent=msg;
  var g=cc.getContext('2d'),W=320,H=190;g.clearRect(0,0,W,H);g.strokeStyle='#335a82';g.lineWidth=1;g.beginPath();g.moveTo(30,10);g.lineTo(30,H-22);g.lineTo(W-8,H-22);g.stroke();g.fillStyle='#9db0c9';g.font='10px sans-serif';g.fillText('Time (real, 0 to 80 ms)',W-120,H-6);g.fillText('0',24,H-8);
  function X(t){return 30+(W-40)*clamp(t/.08,0,1)}function YI(v){return H-22-(H-40)*clamp(v/9,0,1)}function YC(v){return H-22-(H-40)*v}
  g.strokeStyle='#38bdf8';g.lineWidth=2;g.beginPath();hist.forEach(function(h,i){if(h[0]>.08)return;if(i===0||hist[i-1][0]>.08)g.moveTo(X(h[0]),YI(h[1]));else g.lineTo(X(h[0]),YI(h[1]))});g.stroke();
  g.strokeStyle='#fb923c';g.beginPath();hist.forEach(function(h,i){if(h[0]>.08)return;if(i===0)g.moveTo(X(h[0]),YC(h[2]));else g.lineTo(X(h[0]),YC(h[2]))});g.stroke();g.fillStyle='#9db0c9';g.fillText('Press Energise coil to record',40,16);
  sc2.render()}
 var last=0;(function loop(ts){if(!root.isConnected)return;if(ts-last>=30||!last){var dt=last?Math.min((ts-last)/1000,.3):0;last=ts;if(!run.hidden||true)frame(run.hidden?0:dt);if(sc.dirty)sc.render()}requestAnimationFrame(loop)})(0);
 window.__cttab=function(){sc.dirty=1;sc2.dirty=1};sc.render();window.__ct=function(){return{sc:sc,sc2:sc2,st:function(){return{c:c,st:st,ops:ops,wear:wear}},cmd:function(v){cmd=v;hist=[];tAbs=0}}}};
})();
