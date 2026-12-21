(function(){
var R3={};
function norm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function Mesh(){this.f=[]}
Mesh.prototype.face=function(v,n,c,o){o=o||{};if(!n){n=norm(cross([v[1][0]-v[0][0],v[1][1]-v[0][1],v[1][2]-v[0][2]],[v[2][0]-v[0][0],v[2][1]-v[0][1],v[2][2]-v[0][2]]))}this.f.push({v:v,n:n,c:c,m:o.m||0,s:o.s||20,g:o.g===undefined?-1:o.g,k:o.k||0});return this};
function P(x,r,a){return[x,r*Math.cos(a),r*Math.sin(a)]}
Mesh.prototype.cyl=function(r,x0,x1,seg,c,o){o=o||{};for(var i=0;i<seg;i++){var a0=2*Math.PI*i/seg,a1=2*Math.PI*(i+1)/seg,am=(a0+a1)/2,s=o.inv?-1:1,cc=o.alt&&i%2?o.alt:c;for(var k=0,ax=o.ax||1;k<ax;k++){var xa=x0+(x1-x0)*k/ax,xb=x0+(x1-x0)*(k+1)/ax;this.face([P(xa,r,a0),P(xb,r,a0),P(xb,r,a1),P(xa,r,a1)],[0,s*Math.cos(am),s*Math.sin(am)],cc,o)}
 if(o.cap!==false){this.face([[x1,0,0],P(x1,r,a0),P(x1,r,a1)],[1,0,0],c,o);this.face([[x0,0,0],P(x0,r,a1),P(x0,r,a0)],[-1,0,0],c,o)}}return this};
Mesh.prototype.tube=function(ro,ri,x0,x1,seg,c,o){o=o||{};this.cyl(ro,x0,x1,seg,c,{m:o.m,s:o.s,g:o.g,cap:false,alt:o.alt,ax:o.ax});this.cyl(ri,x0,x1,seg,o.ic||c,{m:o.m,s:o.s,g:o.g,cap:false,inv:true,ax:o.ax});for(var i=0;i<seg;i++){var a0=2*Math.PI*i/seg,a1=2*Math.PI*(i+1)/seg;this.face([P(x1,ri,a0),P(x1,ro,a0),P(x1,ro,a1),P(x1,ri,a1)],[1,0,0],c,o);this.face([P(x0,ri,a1),P(x0,ro,a1),P(x0,ro,a0),P(x0,ri,a0)],[-1,0,0],c,o)}return this};
Mesh.prototype.ring=function(x,ri,ro,seg,nx,c,o){for(var i=0;i<seg;i++){var a0=2*Math.PI*i/seg,a1=2*Math.PI*(i+1)/seg;this.face(nx>0?[P(x,ri,a0),P(x,ro,a0),P(x,ro,a1),P(x,ri,a1)]:[P(x,ri,a1),P(x,ro,a1),P(x,ro,a0),P(x,ri,a0)],[nx,0,0],c,o)}return this};
Mesh.prototype.box=function(x0,x1,y0,y1,z0,z1,c,o){var q=function(a,b,cc,d,n){return[[a,b,cc,d],n]};var V=function(x,y,z){return[x,y,z]},F=[[[V(x1,y0,z0),V(x1,y1,z0),V(x1,y1,z1),V(x1,y0,z1)],[1,0,0]],[[V(x0,y0,z1),V(x0,y1,z1),V(x0,y1,z0),V(x0,y0,z0)],[-1,0,0]],[[V(x0,y1,z0),V(x0,y1,z1),V(x1,y1,z1),V(x1,y1,z0)],[0,1,0]],[[V(x0,y0,z1),V(x0,y0,z0),V(x1,y0,z0),V(x1,y0,z1)],[0,-1,0]],[[V(x0,y0,z1),V(x1,y0,z1),V(x1,y1,z1),V(x0,y1,z1)],[0,0,1]],[[V(x1,y0,z0),V(x0,y0,z0),V(x0,y1,z0),V(x1,y1,z0)],[0,0,-1]]];for(var i=0;i<6;i++)this.face(F[i][0],F[i][1],c,o);return this};
Mesh.prototype.torus=function(xc,R,r,t0,t1,ns,nr,c,o){for(var i=0;i<ns;i++){var a0=t0+(t1-t0)*i/ns,a1=t0+(t1-t0)*(i+1)/ns;for(var j=0;j<nr;j++){var p0=2*Math.PI*j/nr,p1=2*Math.PI*(j+1)/nr;function pt(a,p){var rad=R+r*Math.cos(p);return[xc+r*Math.sin(p),rad*Math.cos(a),rad*Math.sin(a)]}var pm=(p0+p1)/2,am=(a0+a1)/2;this.face([pt(a0,p0),pt(a1,p0),pt(a1,p1),pt(a0,p1)],[Math.sin(pm),Math.cos(pm)*Math.cos(am),Math.cos(pm)*Math.sin(am)],c,o)}}return this};
Mesh.prototype.rotX=function(a){var ca=Math.cos(a),sa=Math.sin(a);function r(p){return[p[0],p[1]*ca-p[2]*sa,p[1]*sa+p[2]*ca]}this.f.forEach(function(f){f.v=f.v.map(r);f.n=r(f.n)});return this};
Mesh.prototype.add=function(m){this.f=this.f.concat(m.f);return this};

Mesh.prototype.cylY=function(cx,cz,r,y0,y1,seg,c,o){o=o||{};var ax=o.ax||1,s=o.inv?-1:1;function Q(a,y){return[cx+r*Math.cos(a),y,cz+r*Math.sin(a)]}for(var i=0;i<seg;i++){var a0=2*Math.PI*i/seg,a1=2*Math.PI*(i+1)/seg,am=(a0+a1)/2;for(var k=0;k<ax;k++){var ya=y0+(y1-y0)*k/ax,yb=y0+(y1-y0)*(k+1)/ax;this.face([Q(a0,ya),Q(a0,yb),Q(a1,yb),Q(a1,ya)],[s*Math.cos(am),0,s*Math.sin(am)],c,o)}if(o.cap!==false){this.face([[cx,y1,cz],Q(a1,y1),Q(a0,y1)],[0,1,0],c,o);this.face([[cx,y0,cz],Q(a0,y0),Q(a1,y0)],[0,-1,0],c,o)}}return this};
Mesh.prototype.tubeY=function(cx,cz,ro,ri,y0,y1,seg,c,o){o=o||{};this.cylY(cx,cz,ro,y0,y1,seg,c,{m:o.m,s:o.s,g:o.g,cap:false,ax:o.ax});this.cylY(cx,cz,ri,y0,y1,seg,o.ic||c,{m:o.m,s:o.s,g:o.g,cap:false,inv:true,ax:o.ax});for(var i=0;i<seg;i++){var a0=2*Math.PI*i/seg,a1=2*Math.PI*(i+1)/seg;function Q(r,a,y){return[cx+r*Math.cos(a),y,cz+r*Math.sin(a)]}this.face([Q(ri,a0,y1),Q(ro,a0,y1),Q(ro,a1,y1),Q(ri,a1,y1)],[0,1,0],c,o);this.face([Q(ri,a1,y0),Q(ro,a1,y0),Q(ro,a0,y0),Q(ri,a0,y0)],[0,-1,0],c,o)}return this};
Mesh.prototype.panel=function(a,b,c,d,n,col,o,nu,nv){function L(p,q,t){return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]}function pt(u,v){var l=L(a,b,u),m=L(d,c,u);return L(l,m,v)}for(var i=0;i<nu;i++)for(var j=0;j<nv;j++)this.face([pt(i/nu,j/nv),pt((i+1)/nu,j/nv),pt((i+1)/nu,(j+1)/nv),pt(i/nu,(j+1)/nv)],n,col,o);return this};
Mesh.prototype.boxG=function(x0,x1,y0,y1,z0,z1,c,o,div,skipTop,inv){o=o||{};var s=inv?-1:1,V=function(x,y,z){return[x,y,z]};var F=[[V(x1,y0,z0),V(x1,y1,z0),V(x1,y1,z1),V(x1,y0,z1),[s,0,0]],[V(x0,y0,z1),V(x0,y1,z1),V(x0,y1,z0),V(x0,y0,z0),[-s,0,0]],[V(x0,y0,z1),V(x0,y0,z0),V(x1,y0,z0),V(x1,y0,z1),[0,-s,0]],[V(x0,y0,z1),V(x1,y0,z1),V(x1,y1,z1),V(x0,y1,z1),[0,0,s]],[V(x1,y0,z0),V(x0,y0,z0),V(x0,y1,z0),V(x1,y1,z0),[0,0,-s]]];if(!skipTop)F.push([V(x0,y1,z0),V(x0,y1,z1),V(x1,y1,z1),V(x1,y1,z0),[0,s,0]]);for(var i=0;i<F.length;i++){var f=F[i];this.panel(f[0],f[1],f[2],f[3],f[4],c,o,div,div)}return this};
R3.Mesh=function(){return new Mesh()};
function Scene(cv){this.cv=cv;this.g=cv.getContext('2d');this.parts=[];this.cam={yaw:-.7,pitch:.38,dist:70};this.cut=null;this.cutAxis='y';this.cutSign=1;this.sel=null;this.hit=[];this.fov=520;this.light=norm([-.4,.62,-.7]);this.ground=-12.5;var s=this,d=null;
 cv.style.touchAction='none';
 cv.addEventListener('pointerdown',function(e){d={x:e.clientX,y:e.clientY,mv:0};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-d.x,dy=e.clientY-d.y;d.mv+=Math.abs(dx)+Math.abs(dy);d.x=e.clientX;d.y=e.clientY;s.cam.yaw+=dx*.008;s.cam.pitch=Math.max(-1.2,Math.min(1.35,s.cam.pitch+dy*.008));s.dirty=1});
 cv.addEventListener('pointerup',function(e){if(d&&d.mv<6&&s.onPick){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;s.onPick(s.pick(x,y))}d=null});
 cv.addEventListener('wheel',function(e){e.preventDefault();s.cam.dist=Math.max(35,Math.min(140,s.cam.dist*(e.deltaY>0?1.08:.92)));s.dirty=1},{passive:false});this.dirty=1}
Scene.prototype.pick=function(x,y){for(var i=this.hit.length-1;i>=0;i--){var h=this.hit[i],p=h.p,ins=false;for(var a=0,b=p.length-1;a<p.length;b=a++){if(((p[a][1]>y)!==(p[b][1]>y))&&(x<(p[b][0]-p[a][0])*(y-p[a][1])/(p[b][1]-p[a][1])+p[a][0]))ins=!ins}if(ins)return h.part}return null};
Scene.prototype.render=function(){var g=this.g,W=this.cv.width,H=this.cv.height,cam=this.cam,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),fov=this.fov,L=this.light,list=[],self=this;
 var bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b1424');bg.addColorStop(1,'#16233a');g.fillStyle=bg;g.fillRect(0,0,W,H);
 function cam3(p){var x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1]-(cam.ty||0),y2=y*cp+z*sp,z2=-y*sp+z*cp;return[x,y2,z2+cam.dist]}
 function camN(n){var x=n[0]*cy+n[2]*sy,z=-n[0]*sy+n[2]*cy,y=n[1],y2=y*cp+z*sp,z2=-y*sp+z*cp;return[x,y2,z2]}
 function proj(q){return[W/2+fov*q[0]/q[2]*(W/640),H/2-fov*q[1]/q[2]*(W/640)]}
 // floor grid + shadow
 var gy=this.ground;for(var k=-3;k<=3;k++){var a=proj(cam3([-30,gy,k*10])),b=proj(cam3([30,gy,k*10])),c=proj(cam3([k*10,gy,-30])),d=proj(cam3([k*10,gy,30]));g.strokeStyle='rgba(120,160,210,.12)';g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke()}
 for(var s=5;s>=1;s--){g.fillStyle='rgba(0,0,0,'+(0.07)+')';g.beginPath();for(var t=0;t<=32;t++){var an=2*Math.PI*t/32,pp=proj(cam3([Math.cos(an)*(14+s*3),gy,Math.sin(an)*(9+s*2.4)]));if(t)g.lineTo(pp[0],pp[1]);else g.moveTo(pp[0],pp[1])}g.fill()}
 this.parts.forEach(function(pt){if(pt.hidden)return;var off=pt.off||[0,0,0],ang=pt.spin?pt.ang||0:0,ca=Math.cos(ang),sa=Math.sin(ang);
  for(var i=0;i<pt.mesh.f.length;i++){var f=pt.mesh.f[i],v=f.v,vs=[],cx=0,cyy=0,cz=0,n=f.n;
   if(ang){n=[n[0],n[1]*ca-n[2]*sa,n[1]*sa+n[2]*ca]}
   for(var j=0;j<v.length;j++){var p=v[j],w=ang?[p[0],p[1]*ca-p[2]*sa,p[1]*sa+p[2]*ca]:p;w=[w[0]+off[0],w[1]+off[1],w[2]+off[2]];vs.push(w);cx+=w[0];cyy+=w[1];cz+=w[2]}
   cx/=v.length;cyy/=v.length;cz/=v.length;var cvv=self.cutAxis==='z'?cz:(self.cutAxis==='x'?cx:cyy);if(pt.cut&&self.cut!==null&&(cvv-self.cut)*self.cutSign>0)continue;
   var q=vs.map(cam3),nc=camN(n),mx=(q[0][0]+q[1][0]+q[2][0])/3,my=(q[0][1]+q[1][1]+q[2][1])/3,mz=(q[0][2]+q[1][2]+q[2][2])/3;
   if(nc[0]*(-mx)+nc[1]*(-my)+nc[2]*(-mz)<=0)continue;
   var dep=0;for(var z=0;z<q.length;z++)dep+=q[z][2];dep/=q.length;if(dep<5)continue;
   var dif=Math.max(0,nc[0]*L[0]+nc[1]*L[1]+nc[2]*L[2]),hx=L[0],hy=L[1],hz=L[2]-1,hl=Math.hypot(hx,hy,hz)||1,sp2=Math.max(0,(nc[0]*hx+nc[1]*hy+nc[2]*hz)/hl),spec=Math.pow(sp2,f.s)*(f.m*.85+.1),env=.5+.5*nc[1],base=f.c;
   if(pt.glow&&f.g>=0){var gl=pt.glow(f.g);if(gl)base=gl}
   var lum=.24+.78*dif+f.m*.42*(env-.35),fog=Math.max(.55,1-(dep-45)*.004);
   var r=Math.min(255,base[0]*lum*fog+255*spec),gg=Math.min(255,base[1]*lum*fog+255*spec),b=Math.min(255,base[2]*lum*fog+255*spec*.95);
   list.push({d:dep,p:q.map(proj),c:'rgb('+(r|0)+','+(gg|0)+','+(b|0)+')',part:pt.id});
  }});
 list.sort(function(a,b){return b.d-a.d});this.hit=list;
 list.forEach(function(l){g.fillStyle=l.c;g.strokeStyle=l.c;g.lineWidth=.7;g.beginPath();for(var i=0;i<l.p.length;i++){if(i)g.lineTo(l.p[i][0],l.p[i][1]);else g.moveTo(l.p[i][0],l.p[i][1])}g.closePath();g.fill();g.stroke()});
 if(this.sel){g.strokeStyle='#fb923c';g.lineWidth=1.4;var sel=this.sel;list.forEach(function(l){if(l.part!==sel)return;g.beginPath();for(var i=0;i<l.p.length;i++){if(i)g.lineTo(l.p[i][0],l.p[i][1]);else g.moveTo(l.p[i][0],l.p[i][1])}g.closePath();g.stroke()})}
 this.dirty=0;this.count=list.length};
R3.Scene=function(cv){return new Scene(cv)};
window.K24R3=R3})();
