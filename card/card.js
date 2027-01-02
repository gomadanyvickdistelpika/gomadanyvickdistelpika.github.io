{
const $=i=>document.getElementById(i),stage=$('stage'),SITE='https://gomadanyvickdistelpika.github.io/';
const T={
en:{job:'IT Engineer: VMware, AI, Web',place:'Dublin, Ireland',say:'Français / English',see:'See my projects',slog:'Fix. Automate. Build.',s:[['Systems and VMware support','1,020 enterprise cases','at VMware by Broadcom'],['Local AI and automation','Creator of AEGIS and LogLens,','open on GitHub'],['Websites and documents','Charity website, Congo village','proposal, forum poster']],li:'LinkedIn:',other:'Français',flip:'Turn the card',stop:'Pause',go:'Play',save:'Save my contact',call:'Call',mail:'Email',work:'Portfolio',aria:'Business card in 3D. Press Enter to turn it.'},
fr:{job:'Ingénieur IT\u00a0: VMware, IA, Web',place:'Dublin, Irlande',say:'Français / Anglais',see:'Voir mes projets',slog:'Réparer. Automatiser. Créer.',s:[['Support systèmes et VMware','1\u202f020 dossiers d’entreprises','chez VMware by Broadcom'],['IA locale et automatisation','Créateur d’AEGIS et de LogLens,','publics sur GitHub'],['Sites web et documents','Site d’association, projet de','villages au Congo, affiche']],li:'LinkedIn\u00a0:',other:'English',flip:'Tourner la carte',stop:'Pause',go:'Lecture',save:'Enregistrer le contact',call:'Appeler',mail:'E-mail',work:'Portfolio',aria:'Carte de visite en 3D. Appuyez sur Entrée pour la tourner.'}};
const ask=(location.search.match(/[?&]lang=(en|fr)/)||[])[1];
let L=ask||(/^fr/i.test(navigator.language||'')?'fr':'en'),redraw=()=>{};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let play=!calm;
function words(){const t=T[L];document.documentElement.lang=L;$('job').textContent=t.job;$('lang').textContent=t.other;$('lang').lang=L==='en'?'fr':'en';$('flip').textContent=t.flip;$('move').textContent=play?t.stop:t.go;$('save').textContent=t.save;$('call').textContent=t.call;$('mail').textContent=t.mail;$('work').textContent=t.work;$('work').href=SITE+(L==='fr'?'?lang=fr':'');stage.setAttribute('aria-label',t.aria);
$('txt').textContent=[t.job,'therealdan2015@gmail.com','+353 89 979 1220',t.place,t.say,t.slog,...t.s.map(x=>x.join(' '))].join('. ')}
words();
const flat=()=>{stage.innerHTML='';const i=new Image();i.alt=$('txt').textContent;const p=()=>i.src=(self.FLAT||{})[L]||`flat-${L}.webp`;p();redraw=p;stage.append(i);document.querySelector('.turn').hidden=true;document.querySelector('.turn').style.display='none'};
$('lang').onclick=()=>{L=L==='en'?'fr':'en';words();redraw()};

const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pic=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
async function start(){
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));stage.append(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,1,120);
scene.add(new THREE.AmbientLight(0xffffff,1.5));const sun=new THREE.DirectionalLight(0xfff0d8,2.4);sun.position.set(-5,6,9);scene.add(sun);
const[iw,im,id]=await Promise.all([PIC.w.t,PIC.m.t,PIC.d.t].map(pic));
await Promise.all([400,600,700].map(async w=>{const f=new FontFace('Card',bytes(PIC.f[w]).buffer,{weight:w});document.fonts.add(await f.load())}));
const tx=i=>{const t=new THREE.Texture(i);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
const skin=(i,e=.55)=>{const m=tx(i);return new THREE.MeshLambertMaterial({map:m,emissive:0xffffff,emissiveMap:m,emissiveIntensity:e,color:0x9a9a9a,alphaTest:.45,alphaToCoverage:true,side:THREE.DoubleSide})};
// card body, 1 unit = 1 cm
const W=8.5,H=5.5,Z=.05,r=.22,sh=new THREE.Shape();sh.moveTo(-W/2+r,-H/2);sh.lineTo(W/2-r,-H/2);sh.quadraticCurveTo(W/2,-H/2,W/2,-H/2+r);sh.lineTo(W/2,H/2-r);sh.quadraticCurveTo(W/2,H/2,W/2-r,H/2);sh.lineTo(-W/2+r,H/2);sh.quadraticCurveTo(-W/2,H/2,-W/2,H/2-r);sh.lineTo(-W/2,-H/2+r);sh.quadraticCurveTo(-W/2,-H/2,-W/2+r,-H/2);
const card=new THREE.Group();scene.add(card);
const body=new THREE.ExtrudeGeometry(sh,{depth:Z*2,bevelEnabled:false,curveSegments:10});body.translate(0,0,-Z);card.add(new THREE.Mesh(body,new THREE.MeshLambertMaterial({color:0xc8a77f})));
const face=()=>{const c=document.createElement('canvas');c.width=2040;c.height=1320;const g=new THREE.ShapeGeometry(sh,10),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/W+.5,p.getY(i)/H+.5);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return{c,t,m:new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t}))}};
const A=face(),B=face();A.m.position.z=Z+.004;B.m.position.z=-Z-.004;B.m.rotation.y=Math.PI;card.add(A.m,B.m);
function draw(){const t=T[L],k=24,N='#1c1411',I='#f7f3ed',G='#e3c49a',S='#c8a77f';
const pen=c=>{const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.fillStyle=N;x.fillRect(0,0,85,55);x.textBaseline='alphabetic';return{x,w:(s,l,y,z,c,b=400,max=0)=>{x.fillStyle=c;x.font=`${b} ${z}px Card`;let q=z;while(max&&x.measureText(s).width>max){q-=.05;x.font=`${b} ${q}px Card`}x.fillText(s,l,y);return x.measureText(s).width},box:(l,y,w,h,c)=>{x.fillStyle=c;x.fillRect(l,y,w,h)}}};
let p=pen(A.c),x=p.x;p.box(0,0,26,55,'#2a2019');p.box(0,0,1.4,55,S);p.box(26,0,.35,55,S);
const glow=(cx,cy,rad,c)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,rad);g.addColorStop(0,c);g.addColorStop(1,'rgba(200,167,127,0)');x.fillStyle=g;x.fillRect(1.4,cy-rad,24.6,rad*2)};glow(13.7,40,13,'rgba(200,167,127,.42)');
x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(13.7,50.2,6.5,1.3,0,0,7);x.fill();
p.w('Goma Dany Pika',30,10.6,6.2,I,700,50);p.w(t.job,30,15.8,3,G,600,50);p.box(30,18.2,50,.2,'#6b5846');p.box(30,18,12,.55,S);
p.w('therealdan2015@gmail.com',30,23.2,2.85,I);const a=p.w(t.li,30,27.2,2.55,G,700);p.w('dany-vick-distel-pika-8b905b17',30+a+.8,27.2,2.55,I,400,80-31-a);p.w('+353 89 979 1220',30,31.8,2.85,I);p.w(t.place,30,38.2,2.75,'#d9c3a5');p.w(t.say,30,42.6,2.75,'#d9c3a5');p.w(t.see,30,49,2.85,G,700,26);
x.fillStyle='#f7f3ed';x.beginPath();x.roundRect(58,28.6,22,22,.8);x.fill();const q=PIC.q[L],n=q.length,u=18/n;x.fillStyle=N;q.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')x.fillRect(60+i*u,30.6+j*u,u+.015,u+.015)}));
p=pen(B.c);x=p.x;const g=x.createLinearGradient(52,0,85,55);g.addColorStop(0,'#8b7159');g.addColorStop(.55,'#b3977a');g.addColorStop(1,'#7d644e');x.fillStyle=g;x.fillRect(52,0,33,55);
x.strokeStyle='rgba(60,42,30,.4)';x.lineWidth=.16;const leaf=(lx,ly,a,s)=>{x.save();x.translate(lx,ly);x.rotate(a);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(3,-3.4,9,0);x.quadraticCurveTo(3,3.4,0,0);x.moveTo(0,0);x.lineTo(9,0);for(let i=2;i<8;i+=1.2){const h=1.55*Math.sin(i/9*Math.PI);x.moveTo(i,0);x.lineTo(i+.9,-h);x.moveTo(i,0);x.lineTo(i+.9,h)}x.stroke();x.restore()};
x.save();x.beginPath();x.rect(52,0,33,55);x.clip();[[84,2,2.7,1],[84,14,3.4,1.1],[80,25,2.2,.8],[53,52,-.9,1.1],[54,42,-1.3,.9],[56,48,-.3,1]].forEach(v=>leaf(...v));x.restore();
x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(69,51.6,11,1.3,0,0,7);x.fill();p.box(51.6,0,.45,55,G);
p.w(t.slog,5.4,9.6,4.1,G,700,43);t.s.forEach((s,i)=>{const y=14.2+i*11.4;p.box(5.4,y,.6,9.6,S);p.w(s[0],8,y+2.7,2.9,I,700,42);p.w(s[1],8,y+6.1,2.5,'#e9ddcd');p.w(s[2],8,y+9.2,2.5,'#e9ddcd')});p.w('github.com/gomadanyvickdistelpika',5.4,50.6,2.55,G,600,43);
A.t.needsUpdate=B.t.needsUpdate=true}
// picture with real relief: a grid pushed out by its depth map
const relief=(o,img,w,h,depth,e)=>{const g=new THREE.PlaneGeometry(w,h,o.gx,o.gy),p=g.attributes.position,d=bytes(o.d);for(let i=0;i<p.count;i++)p.setZ(i,d[i]/255*depth);g.computeVertexNormals();return new THREE.Mesh(g,skin(img,e))};
const gold=new THREE.MeshPhongMaterial({color:0xd9b27c,specular:0xfff1d0,shininess:70,emissive:0x3a2816});
// portrait medallion
const med=new THREE.Group(),big=1.96/.904;med.position.set(-W/2+1.37,H/2-1.5,Z+.42);
const disc=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.12,64),new THREE.MeshLambertMaterial({color:0xf4efe6}));disc.rotation.x=Math.PI/2;med.add(disc,new THREE.Mesh(new THREE.TorusGeometry(1.01,.075,18,80),gold));
const me=relief(PIC.m,im,big,big,.42,.6);me.position.z=.075;med.add(me);card.add(med);
// drum: turned from its own outline, with the leopard raised
const dm=PIC.d,rows=dm.l.length,cols=44,hh=2.12,sc=hh/(dm.y1-dm.y0),mid=dm.l.reduce((a,b,i)=>a+b+dm.r[i],0)/rows/2,rel=bytes(dm.b);
const half=()=>{const g=new THREE.PlaneGeometry(1,1,cols,rows-1),p=g.attributes.position,u=g.attributes.uv;for(let j=0;j<rows;j++)for(let i=0;i<=cols;i++){const n=j*(cols+1)+i,an=(i/cols-.5)*Math.PI,w=(dm.r[j]-dm.l[j])/2,c=(dm.r[j]+dm.l[j])/2,px=c+w*.965*Math.sin(an),py=dm.y0+(dm.y1-dm.y0)*j/(rows-1);
const bx=Math.min(dm.bw-1,px/dm.W*dm.bw|0),by=Math.min(dm.bh-1,py/dm.H*dm.bh|0),b=rel[by*dm.bw+bx]/255*.3*Math.cos(an);p.setXYZ(n,w*sc*Math.sin(an),hh/2-hh*j/(rows-1),w*sc*Math.cos(an)*.98+b);u.setXY(n,px/dm.W,1-py/dm.H)}g.computeVertexNormals();return g};
const drum=new THREE.Group(),ds=skin(id,.5);ds.alphaTest=0;ds.alphaToCoverage=false;const h1=new THREE.Mesh(half(),ds),h2=new THREE.Mesh(h1.geometry,ds);h2.rotation.y=Math.PI;drum.add(h1,h2);
const lid=(j,y,c)=>{const m=new THREE.Mesh(new THREE.CircleGeometry((dm.r[j]-dm.l[j])/2*sc*.98,40),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=y;drum.add(m)};lid(0,hh/2,0xa98a62);lid(rows-1,-hh/2,0x1a0f0a);
drum.position.set(-W/2+1.37,-H/2+1.53,Z+.95);card.add(drum);
// warrior, taller than the card
const wh=6.35,ww=wh*PIC.w.a,hero=new THREE.Group(),man=relief(PIC.w,iw,ww,wh,.62,.55);man.position.y=wh/2;hero.add(man);hero.position.set(-W/2+1.62,-H/2+.24,-Z-.62);card.add(hero);
// soft shadow under the card
const sc2=document.createElement('canvas');sc2.width=sc2.height=128;const s2=sc2.getContext('2d'),sg=s2.createRadialGradient(64,64,0,64,64,64);sg.addColorStop(0,'rgba(0,0,0,.6)');sg.addColorStop(1,'rgba(0,0,0,0)');s2.fillStyle=sg;s2.fillRect(0,0,128,128);const shade=new THREE.Mesh(new THREE.PlaneGeometry(10,1.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc2),transparent:true,depthWrite:false}));shade.position.set(0,-H/2-.62,-1);scene.add(shade);
draw();redraw=()=>{draw();dirty=1};
let ry=0,rx=0,ty=0,tx2=0,side=0,held=null,moved=0,time=0,dirty=1,last=0,intro=play?0:1,spin=0;
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const f=Math.tan(cam.fov*Math.PI/360);cam.position.z=Math.max(7.9/2/f,9.35/2/f/cam.aspect)+1.1;cam.position.y=.3;cam.lookAt(0,.3,0);cam.updateProjectionMatrix();dirty=1};
const box=new ResizeObserver(fit);box.observe(stage);fit();
const turn=()=>{side++;ty=side*Math.PI;tx2=0;spin=1;dirty=1};$('flip').onclick=turn;
$('move').onclick=()=>{play=!play;intro=1;words();dirty=1};
stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();turn()}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ty+=e.key==='ArrowRight'?.35:-.35;side=Math.round(ty/Math.PI);dirty=1}};
stage.onpointerdown=e=>{if(e.button)return;held={x:e.clientX,y:e.clientY,ty,tx:tx2};moved=0;stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(!held)return;const dx=e.clientX-held.x,dy=e.clientY-held.y;moved=Math.max(moved,Math.hypot(dx,dy));ty=held.ty+dx*.0095;tx2=Math.max(-.6,Math.min(.6,held.tx+dy*.006));dirty=1};
const drop=e=>{if(!held)return;const go=ty-held.ty;held=null;if(e.type==='pointerup'&&moved<7){turn();return}side=Math.round((ty+Math.sign(go)*.55*(Math.abs(go)>.25))/Math.PI);ty=side*Math.PI;tx2=0;dirty=1};stage.onpointerup=stage.onpointercancel=drop;
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(document.hidden)return;if(play){time+=dt;intro=Math.min(1,intro+dt/1.9)}
const f=calm?1:1-Math.exp(-dt*(held?16:4.6)),oy=ry;ry+=(ty-ry)*f;rx+=(tx2-rx)*f;spin*=Math.exp(-dt*1.6);const busy=play||held||Math.abs(ty-ry)>.0005||Math.abs(tx2-rx)>.0005||dirty>0;if(!busy)return;dirty=Math.max(0,dirty-.2);
const e=ease(intro),sw=held?0:1;card.rotation.y=ry+Math.sin(time*.75)*.26*sw-(1-e)*Math.PI*1.5;card.rotation.x=rx+.05+Math.sin(time*.55)*.05*sw;card.position.y=Math.sin(time*.9)*.07-(1-e)*1.4;card.scale.setScalar(.45+.55*e);
const c=Math.cos(card.rotation.y),front=ease((c+.12)*1.5),back=ease((-c+.12)*1.5);
med.scale.set(1,1,.15+.85*front);med.rotation.y=Math.sin(time*1.05+1)*.26;med.rotation.x=Math.sin(time*.8)*.08;
drum.rotation.y=time*.85+(1-e)*8;drum.scale.setScalar(.02+.98*front);drum.position.y=-H/2+1.53+Math.abs(Math.sin(time*1.7))*.05;
hero.visible=back>.02;hero.scale.set(back,.2+.8*back,back);hero.rotation.y=Math.PI+Math.sin(time*.9)*.2;hero.position.y=-H/2+.24;man.rotation.z=Math.sin(time*.7)*.012;
shade.material.opacity=e*(.55+.45*Math.abs(c));shade.scale.x=.25+.75*Math.abs(c);R.render(scene,cam)}
requestAnimationFrame(frame);
self.__card={set:(a,t)=>{play=false;intro=1;time=t||0;ry=ty=a;side=Math.round(a/Math.PI);dirty=2}};
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();flat()});
}
if(!self.THREE||!self.PIC)flat();else start().catch(e=>{console.error(e);flat()});
}
