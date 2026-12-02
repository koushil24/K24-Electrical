(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function $(i){return document.getElementById(i)}
function f4(v,u){var p=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m']];for(var i=0;i<p.length;i++){if(v>=p[i][0]*0.9999999||i===p.length-1){var x=v/p[i][0],d=x>=100?1:x>=10?2:3;return x.toFixed(d)+' '+p[i][1]+u}}}
var DIAL=[['OFF','OFF'],['V~','AC volts'],['V=','DC volts'],['mV','mV'],['Ω','Resistance'],['Diode','Diode test'],['Temp','Temperature'],['µA','µA current'],['mA','mA current'],['A','A current']];
var NOSIM={'Temp':'Temperature (type-K thermocouple) is not simulated in this lab.','µA':'Current measurement is not simulated in this lab. To measure current, break the circuit and connect the meter in series, with the red lead in the correct current terminal.','mA':'Current measurement is not simulated in this lab. To measure current, break the circuit and connect the meter in series, with the red lead in the correct current terminal.','A':'Current measurement is not simulated in this lab. To measure current, break the circuit and connect the meter in series, with the red lead in the correct current terminal.'};
var S={dial:'OFF',term:'V',fn:'',sc:'A',dev:0,red:'',blk:''};
var SC={
A:{t:'A. Resistor',goal:'Measure the resistance of a resistor out of circuit. Set the dial to Ω and put the probes across the two leads.',pts:['Lead A','Lead B'],dev:[
 {n:'100 Ω resistor (±5 %)',k:'res',r:101.3,why:'The reading is within the 5 % tolerance of the marked value (95 to 105 Ω).'},
 {n:'4.7 kΩ resistor (±5 %)',k:'res',r:4640,why:'4.640 kΩ is within 5 % of 4.7 kΩ (4.465 to 4.935 kΩ).'},
 {n:'1 MΩ resistor (±5 %)',k:'res',r:1.03e6,why:'High-value resistors are sensitive to your fingers: touching both probe tips adds a parallel path and lowers the reading.'},
 {n:'Burnt resistor (open)',k:'open',why:'OL means an open circuit (over range). The resistor has burnt open.'},
 {n:'10 kΩ resistor measured in circuit',k:'res',r:6200,why:'This resistor is marked 10 kΩ but reads 6.2 kΩ in circuit. Other parts in parallel lower the reading. Lift one lead and measure again before blaming the resistor.'}]},
B:{t:'B. Diode',goal:'Test a diode. Set the dial to the diode position, then try the probes both ways round.',pts:['Anode','Cathode'],dev:[
 {n:'Silicon diode (for example 1N4007)',k:'dio',vf:0.563,why:'Forward biased (red on the anode): the meter shows the forward drop, about 0.5 to 0.7 V for silicon. Reversed it shows OL.'},
 {n:'Red LED',k:'dio',vf:1.78,why:'A red LED has a higher forward drop (about 1.7 to 2 V). Some meters light it faintly in diode mode.'},
 {n:'Blue LED',k:'dio',vf:2.9,why:'A blue or white LED has a forward drop near 3 V. Above the meter\'s 2 V diode-test range it shows OL both ways even though it is good. Test it with a supply and series resistor instead.'},
 {n:'Shorted diode',k:'dioS',why:'A reading near 0 V in both directions means the diode is shorted.'},
 {n:'Open diode',k:'open',why:'OL in both directions means the diode is open.'}]},
C:{t:'C. Capacitor',goal:'Measure capacitance out of circuit. Set the dial to Ω, then press the Capacitance button. Discharge a charged capacitor first.',pts:['Lead A (+ on an electrolytic)','Lead B (− on an electrolytic)'],dev:[
 {n:'100 nF ceramic capacitor',k:'cap',c:98.6e-9,why:'98.6 nF is within the usual tolerance of 100 nF. Ceramic capacitors have no polarity.'},
 {n:'1000 µF electrolytic (charged to 12 V)',k:'cap',c:962e-6,ch:true,why:'Electrolytic capacitors are polarised: red on the + lead. Wide tolerance is normal (±20 %). Always discharge before measuring.'},
 {n:'Open ceramic capacitor',k:'cap',c:0,why:'A reading near zero means the capacitor is open (or far too small). A shorted capacitor would read near 0 Ω on the resistance range.'}]},
D:{t:'D. Continuity',goal:'Check for a complete path. Set the dial to Ω and press the Continuity button.',pts:['End A','End B'],dev:[
 {n:'Good wire',k:'cont',r:0.3,why:'A complete path: very low resistance, so the beeper sounds.'},
 {n:'Broken wire (open)',k:'open',why:'OL and no beep: the path is open.'},
 {n:'Good fuse',k:'cont',r:0.2,why:'A good fuse shows continuity.'},
 {n:'Blown fuse',k:'open',why:'OL: the fuse element is open. Find the cause before fitting a new one.'},
 {n:'Switch (open position)',k:'open',why:'An open switch has no continuity.'},
 {n:'Switch (closed position)',k:'cont',r:0.4,why:'A closed switch should show continuity.'}]},
E:{t:'E. Voltage',goal:'Measure voltage safely. Use DC volts for batteries and rails, and AC volts for the simulated mains outlet. The meter goes across (in parallel with) the source, with the red lead in the V input.',pts:['Positive or Live','Negative or Neutral'],dev:[
 {n:'9 V battery',k:'dc',v:9.34,why:'DC volts, red on +, black on −. Reversing the probes gives a negative reading.'},
 {n:'12 V supply rail',k:'dc',v:12.02,why:'A DC rail measured with the circuit powered: keep the probes away from other pins to avoid shorts.'},
 {n:'5 V logic rail',k:'dc',v:4.98,why:'Within a typical 5 V rail tolerance. The acceptable limits come from the circuit datasheet.'},
 {n:'230 V AC outlet (simulated)',k:'ac',v:231.4,why:'AC volts. This is a dangerous voltage: in real life only trained and authorised people measure mains, with rated leads and a CAT-rated meter.'}]}};
var M=$('fm');
function dialSvg(){var s='<rect x="20" y="10" width="260" height="450" rx="22" style="fill:#f2c200;stroke:#333;stroke-width:3"/><rect x="40" y="30" width="220" height="80" rx="6" style="fill:#c8d4c0;stroke:#333;stroke-width:2"/><text id="fdis" x="250" y="82" text-anchor="end" style="font:700 36px monospace;fill:#1a2a1a"></text><text id="fun" x="48" y="48" style="font:700 12px sans-serif;fill:#1a2a1a"></text><text id="fbp" x="250" y="100" text-anchor="end" style="font:700 12px sans-serif;fill:#1a2a1a"></text><circle cx="150" cy="235" r="62" style="fill:#2a2a2a;stroke:#111;stroke-width:3"/><line id="fpt" x1="150" y1="235" x2="150" y2="187" style="stroke:#f2c200;stroke-width:6;stroke-linecap:round"/>';
 DIAL.forEach(function(d,i){var a=(-150+i*(300/9))*Math.PI/180,x=150+88*Math.sin(a),y=235-88*Math.cos(a);s+='<g class="fdl" data-d="'+d[0]+'" role="button" tabindex="0" aria-label="'+d[1]+'"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="18" style="fill:#222;opacity:.01"/><text x="'+x.toFixed(1)+'" y="'+(y+4).toFixed(1)+'" text-anchor="middle" style="font:700 12px sans-serif;fill:#222">'+d[0]+'</text></g>'});
 [['A',70],['mA µA',150],['V Ω',230]].forEach(function(t,i){var id=['A','mA','V'][i];s+='<g class="ftm" data-t="'+id+'" role="button" tabindex="0" aria-label="Red lead terminal '+t[0]+'"><circle cx="'+t[1]+'" cy="395" r="17" id="ft'+id+'" style="fill:#333;stroke:#111;stroke-width:3"/><text x="'+t[1]+'" y="432" text-anchor="middle" style="font:700 11px sans-serif;fill:#222">'+t[0]+'</text></g>'});
 s+='<g><circle cx="270" cy="395" r="0"/></g><text x="150" y="365" text-anchor="middle" style="font:700 11px sans-serif;fill:#222">Tap a terminal to plug the red lead. COM is the black lead.</text><circle cx="230" cy="448" r="0"/>';
 M.innerHTML=s}
function angle(d){var i=DIAL.findIndex(function(x){return x[0]===d});return -150+i*(300/9)}
function reading(){
 var sc=SC[S.sc],dv=sc.dev[S.dev],d=S.dial,w='',txt='',un='',beep=false,note='';
 var both=S.red&&S.blk,same=both&&S.red===S.blk,rev=both&&S.red===(sc.pts[1]);
 if(d==='OFF')return{t:'',w:'The meter is off. Turn the dial to a measurement position.'};
 if(NOSIM[d])return{t:'----',w:NOSIM[d]};
 var vfn=(d==='V~'||d==='V='||d==='mV');
 if(S.term!=='V'){
  if(vfn||d==='Ω'||d==='Diode')return{t:'ERR',w:'WRONG TERMINAL: the red lead is in a current terminal. For voltage, resistance, continuity, diode and capacitance, the red lead must be in the V Ω input. A voltmeter in a current terminal acts like a short circuit and can blow the fuse or cause a hazard.',bad:true}}
 if(!both)return openRead(d,vfn);
 if(same)return shortRead(d,vfn);
 return devRead(dv,d,rev,vfn)}
function openRead(d,v){
 if(v)return{t:(d==='mV'?'0.0':'0.000'),u:d==='V~'?'V~':d==='mV'?'mV':'V',w:'Probes not connected across anything: the meter shows about zero.'};
 if(d==='Ω'&&S.fn==='cap')return{t:'0.00 nF',w:'No capacitor connected, so the capacitance is about zero.'};
 return{t:'OL',w:'Probes not connected to a complete path: OL (over range) means an open circuit.'}}
function shortRead(d,v){
 if(v)return{t:'0.000',u:'V',w:'Both probes on the same point: no voltage between them.'};
 if(d==='Diode')return{t:'0.000',u:'V',w:'Both probes touching the same point: a short, so about 0 V.'};
 if(d==='Ω'&&S.fn==='cont')return{t:'0.2',u:'Ω',beep:true,w:'Probes touching: a complete path, so the beeper sounds.'};
 if(d==='Ω'&&S.fn==='cap')return{t:'0.00 nF',w:'No capacitor: about zero.'};
 return{t:'0.2',u:'Ω',w:'Probes touching: the meter shows only the lead resistance (a small value). Use this to check your leads.'}}
function devRead(dv,d,rev,vfn){
 var k=dv.k,r={t:'',w:''},fn=S.fn;
 if(vfn){
  if(k==='ac'){if(d==='V~')return{t:dv.v.toFixed(1),u:'V~',w:dv.why+' Simulated value.',danger:true};if(d==='mV')return{t:'OL',w:'231 V is far above the 400 mV range: OL. Never select mV on a high-voltage source.'};return{t:'0.000',u:'V',w:'DC volts mode ignores the AC voltage of the outlet, so the reading is near zero. Choose AC volts for AC.'}}
  if(k==='dc'){if(d==='V=')return{t:(rev?'-':'')+dv.v.toFixed(3),u:'V',w:dv.why+(rev?' The probes are reversed, so the reading is negative.':'')};if(d==='V~')return{t:'0.000',u:'V~',w:'AC volts mode ignores DC, so a battery reads near zero. Choose DC volts for DC.'};return{t:'OL',w:'The voltage is above the 400 mV range: OL. Choose DC volts.'}}
  return{t:'0.000',u:'V',w:'There is no voltage source in this component, so the reading is about zero. Voltage is measured on a powered source.'}}
 if(d==='Diode'){
  if(k==='dio'){if(dv.vf>2)return{t:'OL',w:dv.why};if(!rev)return{t:dv.vf.toFixed(3),u:'V',w:dv.why};return{t:'OL',w:'Reversed (red on the cathode): OL. The diode blocks in this direction.'}}
  if(k==='dioS')return{t:'0.000',u:'V',w:dv.why};if(k==='open')return{t:'OL',w:dv.why};
  if(k==='cont')return{t:'0.000',u:'V',w:'A near-zero reading shows a very low resistance path.'};
  return{t:'OL',w:'Diode mode on this component: the meter shows OL (no diode junction conducting).'}}
 if(d==='Ω'){
  if(fn==='cap'){
   if(k==='cap'){if(dv.ch&&!S.dis)return{t:'DISCHARGE',w:'The capacitor is charged to 12 V. Discharge it first (press Discharge): never measure a charged capacitor, and never short a large one with a screwdriver.',bad:true};var c=dv.c,u=c*1e6;return{t:c===0?'0.00 nF':(c<4e-7?(c*1e9).toFixed(1)+' nF':u<4?u.toFixed(3)+' µF':u<40?u.toFixed(2)+' µF':u<400?u.toFixed(1)+' µF':u.toFixed(0)+' µF'),w:dv.why+' Simulated value; the reading can take a few seconds to settle on a real meter.'}}
   return{t:'0.00 nF',w:'This component is not a capacitor, so the capacitance reading is about zero.'}}
  if(fn==='cont'){
   if(k==='cont')return{t:dv.r.toFixed(1),u:'Ω',beep:true,w:dv.why};
   if(k==='open')return{t:'OL',w:dv.why};
   if(k==='res')return{t:f4(dv.r,'Ω'),w:'The resistor is a real resistance, not a short, so the beeper stays quiet unless the value is very low. '+(dv.r>1000?'Here it is high, so no beep.':'')};
   return{t:'OL',w:'No continuity path.'}}
  if(k==='res')return{t:f4(dv.r,'Ω'),w:dv.why};
  if(k==='open')return{t:'OL',w:dv.why};
  if(k==='cont')return{t:dv.r.toFixed(1),u:'Ω',w:dv.why};
  if(k==='dio')return{t:rev?'OL':'OL',w:'A diode is not measured on the resistance range: use the diode position.'};
  if(k==='dioS')return{t:'0.5',u:'Ω',w:'A shorted junction reads a very low resistance.'};
  if(k==='cap')return{t:dv.c===0?'OL':'OL',w:'A capacitor charges slowly and a resistance reading is not meaningful. For capacitance, press the Capacitance button.'};
  return{t:'OL',w:'No reading.'}}
 return{t:'OL',w:'Select a measurement position that suits this component.'}}
function paint(){
 var r=reading(),sc=SC[S.sc];$('fdis').textContent=r.t||'';
 $('fun').textContent=S.dial==='Ω'?(S.fn==='cap'?'CAPACITANCE':S.fn==='cont'?'CONTINUITY':'RESISTANCE'):S.dial==='Diode'?'DIODE TEST':S.dial==='V='?'DC':S.dial==='V~'?'AC':'';
 $('fbp').textContent=(r.beep?'BEEP ':'')+(r.u||'');
 $('fpt').setAttribute('transform','rotate('+(S.dial==='OFF'?-150:angle(S.dial))+' 150 235)');
 ['A','mA','V'].forEach(function(i){$('ft'+i).style.fill=S.term===i?'#d33':'#333'});
 var w=$('fw');w.textContent=r.w||'';w.className='box'+(r.bad||r.danger?' warn':'');
 $('fx').textContent=S.dial==='Ω'&&S.fn===''?'Resistance mode.':S.dial==='Ω'?'':'';
 var fb=$('fb');[].forEach.call(fb.querySelectorAll('button'),function(b){var on=(b.dataset.f&&S.fn===b.dataset.f);b.className='btn s '+(on?'':'g')})}
function build(){
 var tabs=$('ft');Object.keys(SC).forEach(function(k){var b=el('button','chip'+(k===S.sc?' on':''),SC[k].t);b.type='button';b.onclick=function(){S.sc=k;S.dev=0;S.red='';S.blk='';S.dis=false;S.dial='OFF';S.fn='';S.term='V';fill();[].forEach.call(tabs.children,function(x){x.className='chip'+(x.textContent===SC[k].t?' on':'')})};tabs.appendChild(b)});
 var fb=$('fb');[['Continuity','cont'],['Capacitance (yellow)','cap'],['Clear button',''],['Discharge capacitor','dis']].forEach(function(x){var b=el('button','btn s g',x[0]);b.type='button';if(x[1]!=='dis')b.dataset.f=x[1];b.onclick=function(){if(x[1]==='dis'){S.dis=true}else S.fn=x[1];paint()};fb.appendChild(b)});
 $('fd').onchange=function(){S.dev=+this.value;S.red='';S.blk='';S.dis=false;fillProbes();paint()};
 $('fr').onchange=function(){S.red=this.value;paint()};$('fk').onchange=function(){S.blk=this.value;paint()};
 dialSvg();
 M.addEventListener('click',function(e){var g=e.target.closest('.fdl'),t=e.target.closest('.ftm');if(g){S.dial=g.dataset.d;if(S.dial!=='Ω')S.fn='';paint()}if(t){S.term=t.dataset.t;paint()}});
 M.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var g=e.target.closest&&(e.target.closest('.fdl')||e.target.closest('.ftm'));if(g){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}});
 fill()}
function fill(){var sc=SC[S.sc];$('fg').textContent='';$('fg').appendChild(el('h2','',sc.t));$('fg').appendChild(el('p','',sc.goal));
 var d=$('fd');d.textContent='';sc.dev.forEach(function(x,i){var o=el('option','',x.n);o.value=i;d.appendChild(o)});d.value=S.dev;fillProbes();paint()}
function fillProbes(){var sc=SC[S.sc];['fr','fk'].forEach(function(id){var s=$(id);s.textContent='';var o=el('option','','Not connected');o.value='';s.appendChild(o);sc.pts.forEach(function(p){var q=el('option','',p);q.value=p;s.appendChild(q)});s.value=''})}
build();
})();
