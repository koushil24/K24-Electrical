(function(){
var S=window.K24Sims,R3=window.K24R3;if(!S||!R3||!R3.Scene)return;var old=S['induction-motor'];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function slider(box,label,min,max,step,val,unit,fn,dec){var w=el('label','sm-row'),o=el('output','sm-val'),r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;function sh(){o.textContent=(+r.value).toFixed(dec||0)+(unit?' '+unit:'')}r.addEventListener('input',function(){sh();fn(+r.value)});w.appendChild(el('span','sm-lab',label));w.appendChild(r);w.appendChild(o);box.appendChild(w);sh();return{get:function(){return +r.value},set:function(v){r.value=v;sh();fn(+r.value)}}}
function tabs(box,names){var bar=el('div','chips sm-tabs'),ps=[];names.forEach(function(n,i){var b=el('button','chip'+(i?'':' on'),n);b.type='button';var p=el('div','sm-panel');if(i)p.hidden=true;b.onclick=function(){[].forEach.call(bar.children,function(x,j){x.className='chip'+(j===i?' on':'');ps[j].hidden=j!==i});if(window.__m3tab)window.__m3tab(i)};bar.appendChild(b);ps.push(p)});box.appendChild(bar);ps.forEach(function(p){box.appendChild(p)});return ps}
function btn(box,t,fn,cls){var b=el('button','btn s '+(cls||'g'),t);b.type='button';b.onclick=fn;box.appendChild(b);return b}
var PAINT=[38,92,160],PAINT2=[30,74,132],STEEL=[176,184,198],ROT=[132,142,156],COP=[205,118,48],DARK=[14,18,26],SIL=[214,220,230],GREY=[170,180,196],LAM1=[150,158,170],LAM2=[120,128,142];
function build(P){var M=R3.Mesh,parts=[];
 var st=M().tube(10,8.6,-9,9,72,PAINT,{m:.45,s:30,ic:[60,66,80],ax:6});
 for(var k=0;k<24;k++){var fn=M();for(var u=0;u<6;u++)fn.box(-8.6+u*2.8667,-8.6+(u+1)*2.8667,10,11.9,-.17,.17,PAINT,{m:.45,s:30});st.add(fn.rotX(2*Math.PI*k/24))}
 st.box(-8.4,8.4,-11.7,-10,-8.4,8.4,PAINT2,{m:.35,s:25});st.box(-4.2,4.2,10.4,15,-4.2,4.2,GREY,{m:.4,s:25});st.box(-1.3,1.3,11,13.4,4,6.6,[44,48,58],{m:.3});
 for(var x=-6.5;x<6.5;x+=1)st.cyl(5.5,x,x+1,44,((x*2|0)%2)?LAM1:LAM2,{cap:false,inv:true,m:.55,s:30});
 st.ring(6.5,5.5,8.6,48,1,LAM1,{m:.5});st.ring(-6.5,5.5,8.6,48,-1,LAM1,{m:.5});
 for(var e=0;e<2;e++)for(var s=0;s<6;s++)st.torus(e?7.5:-7.5,6.9,1.05,s*Math.PI/3+.06,(s+1)*Math.PI/3-.06,8,8,COP,{m:.6,s:35,g:[0,2,1,0,2,1][s]});
 parts.push({id:'stator',mesh:st,cut:true,ts:0,te:0,off:[0,0,0],d:[0,0,0]});
 var ro=M().cyl(1.35,-13,16,36,STEEL,{m:.9,s:50,ax:8}).cyl(4.95,-6.2,6.2,72,ROT,{m:.8,s:35,ax:4});
 for(var b=0;b<28;b++){var bm=M();for(var w=0;w<3;w++)bm.box(-6.2+w*4.1333,-6.2+(w+1)*4.1333,4.88,5.14,-.24,.24,COP,{m:.7,s:35,g:b});ro.add(bm.rotX(2*Math.PI*b/28))}
 ro.tube(5.14,3.6,6.2,7.1,48,COP,{m:.7,s:35});ro.tube(5.14,3.6,-7.1,-6.2,48,COP,{m:.7,s:35});ro.box(10.5,15,1.2,1.7,-.4,.4,SIL,{m:.8});
 parts.push({id:'rotor',mesh:ro,spin:true,ts:.72,te:1,d:[26,0,0],off:[0,0,0]});
 var fa=M().cyl(1.9,-12.9,-11.6,28,[70,82,100],{m:.4}).cyl(6.7,-11.75,-11.5,48,[84,98,120],{m:.4});for(var q=0;q<10;q++)fa.add(M().box(-12.7,-11.8,1.9,6.5,-1,1,[96,112,138],{m:.45,s:30}).rotX(2*Math.PI*q/10));
 parts.push({id:'fan',mesh:fa,spin:true,ts:.27,te:.42,d:[-8,0,0],off:[0,0,0]});
 var fc=M().tube(9.4,9.05,-17,-11.1,56,PAINT2,{m:.4,s:25,ax:3}).cyl(9.4,-17.3,-17,56,PAINT2,{m:.4,s:25});for(var v=0;v<14;v++)fc.add(M().box(-17.45,-17.3,2.5,8.4,-.38,.38,DARK,{m:.1}).rotX(2*Math.PI*v/14));
 parts.push({id:'fancover',mesh:fc,ts:.12,te:.27,d:[-11,0,0],off:[0,0,0]});
 var nd=M().cyl(10,-9.8,-9,72,PAINT,{m:.45,s:30}).tube(3.2,1.45,-11.4,-9.8,40,PAINT2,{m:.45,s:30}).tube(2.7,1.38,-10.9,-9.9,36,SIL,{m:.9,s:50});
 parts.push({id:'nde',mesh:nd,cut:true,ts:.42,te:.57,d:[-6,0,0],off:[0,0,0]});
 var de=M().cyl(10,9,9.8,72,PAINT,{m:.45,s:30}).tube(3.2,1.45,9.8,11.4,40,PAINT2,{m:.45,s:30}).tube(2.7,1.38,9.9,10.9,36,SIL,{m:.9,s:50});
 parts.push({id:'de',mesh:de,cut:true,ts:.57,te:.72,d:[6,0,0],off:[0,0,0]});
 var lid=M().box(-4.4,4.4,15,15.9,-4.4,4.4,[198,206,220],{m:.4,s:30});[[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5],[3.5,3.5]].forEach(function(p){lid.box(p[0]-.45,p[0]+.45,15.9,16.3,p[1]-.45,p[1]+.45,SIL,{m:.8})});
 parts.push({id:'cover',mesh:lid,ts:0,te:.12,d:[0,10,0],off:[0,0,0]});
 return parts}
function fieldMesh(P){var m=R3.Mesh();for(var i=0;i<P;i++){var a0=2*Math.PI*i/P-Math.PI/P*.55,a1=a0+2*Math.PI/P*.55;for(var s=0;s<8;s++){var b0=a0+(a1-a0)*s/8,b1=a0+(a1-a0)*(s+1)/8;function pt(x,a){return[x,5.3*Math.cos(a),5.3*Math.sin(a)]}for(var k=0;k<10;k++){var xa=-6+k*1.2,xb=xa+1.2;m.face([pt(xa,b0),pt(xb,b0),pt(xb,b1),pt(xa,b1)],[0,-Math.cos((b0+b1)/2),-Math.sin((b0+b1)/2)],i%2?[60,120,255]:[255,70,70],{m:0,s:5,g:100+i})}}}return m}
var INFO={cover:['Terminal box cover','Closes the terminal box, which holds the terminals where the supply cables connect. Links here set star or delta.','Loose or overheated terminals, burnt lugs, moisture entering the box.'],fancover:['Fan cover','Guards people from the fan and guides cooling air along the frame fins.','A blocked or damaged cover reduces cooling and the motor overheats.'],fan:['Cooling fan','Fitted on the shaft. It blows air over the finned frame to carry the heat away.','Broken blades or a loose fan cause vibration and overheating.'],nde:['Non-drive-end shield and bearing','Holds the rear bearing and keeps the rotor centred inside the stator.','Worn bearings cause noise, heat and vibration. Too little or too much grease also damages them.'],de:['Drive-end shield and bearing','Holds the front bearing, which carries the load from the shaft (coupling, belt or gear).','Overload, misalignment or excess belt tension wear this bearing out first.'],rotor:['Rotor and shaft (squirrel cage)','A laminated core with copper or aluminium bars joined by end rings. The rotating field induces current in the bars, and the current makes torque.','Broken rotor bars give low torque, speed swings and high current. A bent shaft or worn bearings make the rotor rub the stator.'],stator:['Stator frame, core and winding','A finned frame holding a laminated core with a three-phase copper winding. The winding carries the supply and creates the rotating magnetic field. The three phases are colour-coded here.','Insulation failure, inter-turn and earth faults, a burnt winding and overheating from overload or poor cooling.'],field:['Rotating magnetic field','The three-phase winding makes a field that rotates at synchronous speed. Red and blue arcs show the north and south poles.','If the field is not balanced (a lost phase), the motor runs hot, makes noise and loses torque.']};
var STAGES=[[.12,'Step 1: isolate and lock out the supply, prove it dead, then open the terminal box and disconnect and label the leads.'],[.27,'Step 2: remove the fan cover.'],[.42,'Step 3: remove the cooling fan from the shaft (use a puller if it is tight).'],[.57,'Step 4: remove the non-drive-end shield with its bearing.'],[.72,'Step 5: remove the drive-end shield with its bearing.'],[1,'Step 6: withdraw the rotor and shaft carefully, supporting its weight so it does not drag on the stator winding. The stator frame and winding stay behind.']];
function makeScene(canvas,P){var sc=R3.Scene(canvas);sc.parts=build(P);sc.cam.dist=60;return sc}
function viewBtns(box,sc){var d=el('div','sm-btns');btn(d,'Isometric',function(){sc.cam.yaw=-.7;sc.cam.pitch=.38;sc.dirty=1});btn(d,'Side view',function(){sc.cam.yaw=0;sc.cam.pitch=.08;sc.dirty=1});btn(d,'End view',function(){sc.cam.yaw=Math.PI/2;sc.cam.pitch=.05;sc.dirty=1});box.appendChild(d)}
S['induction-motor']=function(root){
 var ps=tabs(root,['3D model and assembly','Run the motor']);
 /* ---- assembly tab ---- */
 var a=ps[0];a.appendChild(el('p','note','Drag to rotate the model. Pinch or scroll to zoom. Tap a part to see what it does.'));
 var cv=document.createElement('canvas');cv.width=640;cv.height=420;cv.className='sm-cv3';cv.setAttribute('role','img');cv.setAttribute('aria-label','3D model of a three-phase induction motor');a.appendChild(cv);
 var sc=makeScene(cv,4),t=0,anim=0;viewBtns(a,sc);
 var cap=el('div','box sm-cap');cap.setAttribute('aria-live','polite');var info=el('div','box sm-info');info.appendChild(el('p','note','Tap any part to see what it does and how it fails.'));
 function apply(){sc.parts.forEach(function(p){var k=clamp((t-p.ts)/((p.te-p.ts)||1),0,1);if(p.ts===p.te)k=0;k=k*k*(3-2*k);p.off=[p.d[0]*k,p.d[1]*k,p.d[2]*k]});var s=STAGES.filter(function(x){return t<=x[0]})[0]||STAGES[5];cap.textContent=t===0?'Fully assembled. Drag the slider or press Disassemble.':s[1];sc.dirty=1}
 var sl=slider(a,'Disassembly',0,100,1,0,'%',function(v){t=v/100;apply()});
 var bt=el('div','sm-btns');function go(to){cancelAnimationFrame(anim);var from=t*100,t0=null,d=Math.abs(to-from)*55;if(reduced()||d<1){sl.set(to);return}(function f(ts){if(t0===null)t0=ts;var k=clamp((ts-t0)/d,0,1);sl.set(from+(to-from)*k);if(k<1)anim=requestAnimationFrame(f)})(performance.now())}
 btn(bt,'Disassemble',function(){go(100)});btn(bt,'Assemble',function(){go(0)});var cb=btn(bt,'Cutaway: off',function(){sc.cut=sc.cut===null?0:null;cb.textContent='Cutaway: '+(sc.cut===null?'off':'on');sc.dirty=1});a.appendChild(bt);a.appendChild(cap);a.appendChild(info);
 a.appendChild(el('p','note','Typical order only. Always follow the manufacturer manual and your company procedure, and lock out the supply first.'));
 function show(id){var f=INFO[id];if(!f){return}sc.sel=id;info.textContent='';info.appendChild(el('h4','',f[0]));info.appendChild(el('p','',f[1]));var p=el('p');p.appendChild(el('b','','Common faults: '));p.appendChild(document.createTextNode(f[2]));info.appendChild(p);sc.dirty=1}
 sc.onPick=function(id){if(id)show(id);else{sc.sel=null;sc.dirty=1}};apply();
 /* ---- run tab ---- */
 var run=ps[1],left=el('div','sm-vis'),ctl=el('div','sm-ctl');run.appendChild(left);run.appendChild(ctl);
 var cv2=document.createElement('canvas');cv2.width=640;cv2.height=420;cv2.className='sm-cv3';cv2.setAttribute('role','img');cv2.setAttribute('aria-label','Live 3D view of the running motor');left.appendChild(cv2);
 var sc2=R3.Scene(cv2),P=4;sc2.parts=build(P).filter(function(p){return p.id!=='fancover'});sc2.parts.forEach(function(p){p.d=[0,0,0]});sc2.cam.dist=52;sc2.cam.yaw=-.55;sc2.cam.pitch=.62;sc2.cut=0;var fld={id:'field',mesh:fieldMesh(P),spin:true,ang:0,off:[0,0,0],d:[0,0,0]};sc2.parts.push(fld);viewBtns(left,sc2);
 var vb=el('div','sm-btns');var cb2=btn(vb,'Cutaway: on',function(){sc2.cut=sc2.cut===null?0:null;cb2.textContent='Cutaway: '+(sc2.cut===null?'off':'on');sc2.dirty=1});var fb=btn(vb,'Field: on',function(){fld.hidden=!fld.hidden;fb.textContent='Field: '+(fld.hidden?'off':'on');sc2.dirty=1});left.appendChild(vb);
 var cw=document.createElement('canvas');cw.width=300;cw.height=90;cw.className='sm-cv';cw.setAttribute('role','img');cw.setAttribute('aria-label','Three-phase currents');left.appendChild(cw);
 var ct=document.createElement('canvas');ct.width=300;ct.height=170;ct.className='sm-cv';ct.setAttribute('role','img');ct.setAttribute('aria-label','Torque against speed');left.appendChild(ct);
 var lg=el('div','sm-leg');[['#ef4444','Field north pole'],['#3b82f6','Field south pole'],['#fb923c','Rotor bars (current)']].forEach(function(i){var s=el('span'),k=el('i');k.style.background=i[0];s.appendChild(k);s.appendChild(document.createTextNode(i[1]));lg.appendChild(s)});left.appendChild(lg);
 var F=slider(ctl,'Supply frequency',30,60,1,50,'Hz',calc),V=slider(ctl,'Supply voltage',60,110,1,100,'% of rated',calc),L=slider(ctl,'Load torque',0,160,1,100,'% of rated',calc),K=slider(ctl,'Slow motion',5,100,1,50,'x slower',function(){});
 var pw=el('label','sm-row');pw.appendChild(el('span','sm-lab','Poles'));var sel=document.createElement('select');[2,4,6,8].forEach(function(n){var o=el('option','',n+' poles');o.value=n;sel.appendChild(o)});sel.value=4;sel.onchange=function(){P=+sel.value;fld.mesh=fieldMesh(P);calc()};pw.appendChild(sel);ctl.appendChild(pw);
 var out={},grid=el('div','sm-out');[['ns','Synchronous speed'],['n','Rotor speed'],['s','Slip'],['fr','Rotor frequency'],['tm','Max torque'],['i','Stator current'],['pf','Power factor'],['st','Status']].forEach(function(k){var c=el('div','sm-cell');c.appendChild(el('span','sm-k',k[1]));var v=el('b','sm-v','-');c.appendChild(v);grid.appendChild(c);out[k[0]]=v});ctl.appendChild(grid);
 var run_=!reduced(),pb=btn(ctl,run_?'Pause':'Play',function(){run_=!run_;pb.textContent=run_?'Pause':'Play'});btn(ctl,'Rated conditions',function(){sel.value=4;P=4;fld.mesh=fieldMesh(4);F.set(50);V.set(100);L.set(100)});
 ctl.appendChild(el('p','note','Simplified per-unit model (equivalent circuit with fixed constants): values are approximate and for learning. The animation is slowed down. Copper bars glow with the current induced in them; the winding colours show the three phases and heat up when the current is above rated.'));
 var R_=0.2221*0.1916,X0=0.2221,Kn=1/((R_/0.04)/((R_/0.04)*(R_/0.04)+X0*X0)),st={};
 function circ(s,f,v){var X=X0*f/50,a=R_/s,z=Math.sqrt(a*a+X*X);return{T:Kn*v*v*(a/(a*a+X*X))*(50/f),I2:v/z,c:a/z,sn:X/z}}
 function cur(s,f,v){var c=circ(s,f,v),im=0.35*v/(f/50),re=c.I2*c.c,i2=c.I2*c.sn+im;return{I:Math.sqrt(re*re+i2*i2),pf:re/Math.sqrt(re*re+i2*i2)}}
 var Ir=cur(0.04,50,1).I;
 function calc(){var f=F.get(),v=V.get()/100,tl=L.get()/100,ns=120*f/P,sm=R_/(X0*f/50),tmax=circ(sm,f,v).T,s,stall=false;
  if(tl>tmax){stall=true;s=1}else if(tl<=.001){s=.0005}else{var lo=1e-4,hi=sm;for(var k=0;k<60;k++){var mid=(lo+hi)/2;if(circ(mid,f,v).T<tl)lo=mid;else hi=mid}s=(lo+hi)/2}
  var c=cur(Math.max(s,1e-4),f,v);st={f:f,v:v,p:P,ns:ns,s:s,sm:sm,tl:tl,tmax:tmax,stall:stall,n:ns*(1-s),I:c.I/Ir,pf:c.pf};
  out.ns.textContent=ns.toFixed(0)+' rpm';out.n.textContent=st.n.toFixed(0)+' rpm';out.s.textContent=(s*100).toFixed(2)+' %';out.fr.textContent=(s*f).toFixed(2)+' Hz';out.tm.textContent=tmax.toFixed(2)+' x rated';out.i.textContent=st.I.toFixed(2)+' x rated';out.pf.textContent=c.pf.toFixed(2);
  out.st.textContent=stall?'Stalled: load is above the maximum torque':(tl<=.001?'Running at no load':(st.I>1.15?'Overloaded: current above rated':'Running normally'));out.st.style.color=stall?'#ef4444':(st.I>1.15?'#fb923c':'#34d399');
  var g=ct.getContext('2d'),W=300,H=170,ym=Math.max(tmax,tl)*1.15;g.clearRect(0,0,W,H);g.strokeStyle='#64748b';g.beginPath();g.moveTo(30,10);g.lineTo(30,H-24);g.lineTo(W-8,H-24);g.stroke();g.fillStyle='#9db0c9';g.font='10px sans-serif';g.fillText('Torque',2,12);g.fillText('Speed (rpm)',W-150,H-8);g.fillText('0',24,H-10);g.fillText(ns.toFixed(0),W-34,H-10);
  function X(n){return 30+(W-40)*n/ns}function Y(t){return H-24-(H-40)*t/ym}g.strokeStyle='#38bdf8';g.lineWidth=2;g.beginPath();for(var i=0;i<=100;i++){var ss=1-i/100*.999,T=circ(ss,f,v).T,x=X(ns*(1-ss)),y=Y(T);if(i)g.lineTo(x,y);else g.moveTo(x,y)}g.stroke();g.strokeStyle='#fb923c';g.setLineDash([5,4]);g.beginPath();g.moveTo(30,Y(tl));g.lineTo(W-8,Y(tl));g.stroke();g.setLineDash([]);g.fillStyle=stall?'#ef4444':'#34d399';g.beginPath();g.arc(X(st.n),Y(stall?0:tl),6,0,7);g.fill();g.fillStyle='#fb923c';g.fillText('Load',W-40,Y(tl)-4);sc2.dirty=1}
 var th=0,tr=0,ph=0;var pc=[[235,70,70],[238,195,55],[72,132,238]];
 fld.glow=null;var rotor=sc2.parts.filter(function(p){return p.id==='rotor'})[0],stator=sc2.parts.filter(function(p){return p.id==='stator'})[0],fan=sc2.parts.filter(function(p){return p.id==='fan'})[0];
 var ia=[0,0,0],heat=0,slipv=0;
 stator.glow=function(g){var c=mix(COP,pc[g],.55),b=.62+.38*Math.abs(ia[g]);c=[c[0]*b,c[1]*b,c[2]*b];return mix(c,[255,80,30],heat)};
 btn(vb,'Rotor: shown',function(){rotor.hidden=!rotor.hidden;this.textContent='Rotor: '+(rotor.hidden?'hidden':'shown');sc2.dirty=1});rotor.glow=function(b){var k=slipv*(.35+.65*Math.abs(Math.sin(ph*0+b*Math.PI*2/28*(P/2)-th*(P/2)+tr*(P/2))));return mix(COP,[255,205,120],k)};
 function frame(dt){if(run_&&dt){var sl_=1/K.get(),w=2*Math.PI;th+=w*(st.ns/60)*sl_*dt;tr+=w*(st.n/60)*sl_*dt;ph=(th*P/2)%w;ia=[Math.cos(ph),Math.cos(ph-2*Math.PI/3),Math.cos(ph-4*Math.PI/3)];heat=clamp((st.I-1)/1.2,0,1);slipv=clamp(st.s*9+.1,0,1);if(st.stall){slipv=1}rotor.ang=tr;fan.ang=tr;fld.ang=th;sc2.dirty=1;
   var w2=cw.getContext('2d');w2.clearRect(0,0,300,90);w2.lineWidth=2;var cs=['#ef4444','#eab308','#3b82f6'];for(var q=0;q<3;q++){w2.strokeStyle=cs[q];w2.beginPath();for(var x=0;x<=280;x++){var y=45-34*Math.cos(x/280*2*Math.PI-q*2*Math.PI/3);if(x)w2.lineTo(10+x,y);else w2.moveTo(10+x,y)}w2.stroke()}w2.strokeStyle='#e8eef8';w2.lineWidth=1;var cx=10+280*(ph/(2*Math.PI));w2.beginPath();w2.moveTo(cx,4);w2.lineTo(cx,86);w2.stroke()}
  if(sc.dirty)sc.render();if(sc2.dirty&&!run.hidden)sc2.render()}
 var last=0;(function loop(ts){if(!root.isConnected)return;if(ts-last>=30||!last){var dt=last?Math.min((ts-last)/1000,.1):0;last=ts;frame(dt)}requestAnimationFrame(loop)})(0);
 window.__m3tab=function(i){sc.dirty=1;sc2.dirty=1};calc();sc.render();window.__m3=function(){return{sc:sc,sc2:sc2,st:function(){return st}}}};
})();
