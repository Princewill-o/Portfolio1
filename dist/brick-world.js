/* Toy-brick building site wallpaper. An original brick world with a brick-built Princewill at work.
   Still images show first (and on phones / reduced motion); this live scene fades in over them. */
import * as T from './play/boost-circuit/vendor/three.module.js';

const H=1.2, SKIN='#6b4128';
function rng(s){return()=>{s=s*1664525+1013904223>>>0;return s/4294967296}}
function brickGeo(w,h,d,b=.035){
 const s=new T.Shape(),x=w/2-b-.015,y=h/2-b-.01;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:d-2*b-.03,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,steps:1});g.translate(0,0,-(d-2*b-.03)/2);return g;
}
export function createWorld(canvas,{night=false,preserve=false}={}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:preserve,powerPreference:'low-power'});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1.6,1,160);
 const hemi=new T.HemisphereLight('#ffffff','#6f9a62',1),sun=new T.DirectionalLight('#fff',3);
 sun.position.set(-14,24,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:26,bottom:-16,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=3;
 const lamp=new T.PointLight('#ffc36b',0,26,1.4);lamp.position.set(12.5,9,9.5);
 const rim=new T.PointLight('#ff9a4d',0,24,1.5);rim.position.set(-9,6,6);
 const kick=new T.DirectionalLight('#ff8a3c',0);kick.position.set(20,9,-14);const cool=new T.DirectionalLight('#3f8cff',0);cool.position.set(-22,8,-6);scene.add(hemi,sun,lamp,rim,kick,cool);
 // Studio reflections: soft boxes the shiny plastic can mirror.
 const room=new T.Scene();room.background=new T.Color('#54616d');for(const [x,y,z,w,h,d,i] of [[0,14,4,16,.3,10,9],[-15,5,6,.3,9,12,6],[15,6,2,.3,7,8,3.5],[0,4,17,12,5,.3,2]]){const p=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(i,i,i)}));p.position.set(x,y,z);room.add(p)}
 const pmrem=new T.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(room,.03).texture;pmrem.dispose();

 // ---- brick collector -----------------------------------------------------
 const bricks=[],filled=new Set(),rand=rng(77);
 const plastic=new T.MeshPhysicalMaterial({roughness:.2,clearcoat:1,clearcoatRoughness:.06});
 const glow=new T.MeshStandardMaterial({color:'#fff',roughness:.3,emissive:'#ff9a2b',emissiveIntensity:0});
 // x,z = left/back stud; y = layer number (may be fractional for floating things)
 function add(x,y,z,w,d,color,o={}){bricks.push({x,y,z,w,d,color,h:o.h||H,glow:o.glow,studs:o.studs!==false});for(let i=0;i<w;i++)for(let k=0;k<d;k++)filled.add(`${x+i},${y},${z+k}`)}
 function row(x,y,z,len,d,colors,shift){let p=x,left=len;if(shift&&left>2){add(p,y,z,1,d,colors[0]);p++;left--}while(left>0){const w=left>=6?(rand()<.4?2:4):left>=4?(rand()<.5?4:2):left>=2?2:1;add(p,y,z,w,d,colors[(rand()*colors.length)|0]);p+=w;left-=w}}
 function building(x,z,w,d,h,colors,trim){
  for(let y=0;y<h;y++){
   const win=y%3!==0&&y<h-1;
   if(win){for(let i=0;i<w;i++){const pane=i%3!==0&&i<w-1;add(x+i,y,z+d-1,1,1,pane?'#7fb4d8':colors[0],{glow:pane&&((i/3|0)*7+(y/3|0)*5+x+99)%4!==0})}}
   else row(x,y,z+d-1,w,1,colors,y%2);
   for(const sx of [x,x+w-1])for(let k=0;k<d-1;k+=2)add(sx,y,z+k,1,Math.min(2,d-1-k),colors[(rand()*colors.length)|0]);
  }
  for(let i=0;i<w;i+=2)for(let k=0;k<d;k+=2)add(x+i,h,z+k,Math.min(2,w-i),Math.min(2,d-k),trim);
  if(w>5){add(x+1,h+1,z+1,2,2,colors[0]);add(x+1,h+2,z+1,2,2,trim)}
 }
 const C={red:'#c9281f',yellow:'#f4b81c',blue:'#1f62b4',white:'#f1efe8',tan:'#dcc38f',green:'#3b9a48',lime:'#9bc63b',orange:'#ee7a20',teal:'#1f9a93',grey:'#8f979c',dark:'#4d565c',brown:'#6d3f22',pink:'#ea94ad',sky:'#6db7e2'};
 building(-37,-24,8,5,5,[C.tan,'#d3b67d'],C.brown);
 building(-27,-26,7,5,9,[C.red,'#b7231b'],C.white);
 building(-18,-24,8,5,4,[C.sky,'#62abd6'],C.white);
 building(-8,-27,7,5,6,[C.yellow,'#eaae15'],C.red);
 building(1,-24,7,5,3,[C.white,'#e6e3d9'],C.teal);
 building(10,-27,8,5,8,[C.teal,'#1a8c86'],C.yellow);
 building(20,-24,7,5,5,[C.orange,'#e27119'],C.white);
 building(29,-26,8,5,7,[C.pink,'#e288a2'],C.blue);
 // unfinished wall beside the city, with stepped edge
 for(let y=0;y<5;y++)row(-13,y,-6,12-y*2,1,[C.red,C.orange,C.yellow],y%2);
 // trees
 for(const [x,z] of [[-20,-8],[-26,-5],[4,-9],[15,-8],[22,-6],[-16,1]]){add(x,0,z,1,1,C.brown);add(x,1,z,1,1,C.brown);for(const [y,r] of [[2,2],[3,1],[4,0]])for(let i=-r;i<=r;i++)add(x+i,y,z-r,1,2*r+1,(i+y)%2?C.green:'#469f50')}
 // crane
 for(let y=0;y<16;y++){for(const [i,k] of [[0,0],[1,1]])if((y+i)%2===0||y%4===0)add(-29+i*1,y,-10+k,1,1,C.yellow);add(-29+(y%2),y,-10+((y+1)%2),1,1,'#e2a610')}
 for(let i=0;i<13;i++)add(-33+i*2,16,-10,2,1,i<2?C.dark:i%2?C.yellow:'#e2a610');
 // road
 for(let x=-40;x<40;x+=4)add(x,0,-3,4,2,(x/4)%2?'#59626a':'#535c63',{h:.42,studs:false});
 for(let x=-38;x<40;x+=8)add(x,.35,-2.4,2,1,C.white,{h:.1,studs:false});
 // loose bricks and supplies on the site
 for(const [x,y,z,w,d,c] of [[9,0,2,6,4,C.dark],[13,0,7,2,4,C.yellow],[-12,0,12,4,2,C.teal],[8,0,-2,4,4,C.blue],[8,1,-2,4,4,C.sky],[8,2,-2,4,4,C.blue],[-4,0,0,4,2,C.pink],[2,0,3,2,2,C.sky],[4,0,3,2,2,C.red],[3,1,3,2,2,C.yellow],[-2,0,10,4,2,C.orange],[-10,0,9,4,2,C.yellow],[-10,1,9,2,2,C.red],[-15,0,8,2,4,C.blue],[-13,0,4,4,2,C.green],[-13,1,4,4,2,C.lime]])add(x,y,z,w,d,c);
 // work lamp
 for(let y=0;y<6;y++)add(15,y,1,1,1,C.dark);add(14,6,1,2,1,'#ffe3a1',{glow:true});

 const m=new T.Matrix4(),col=new T.Color();
 function instance(list,material){
  const groups={};for(const b of list)(groups[[b.w,b.h,b.d]]??=[]).push(b);
  for(const g of Object.values(groups)){const b0=g[0],mesh=new T.InstancedMesh(brickGeo(b0.w,b0.h,b0.d),material,g.length);g.forEach((b,i)=>{m.makeTranslation(b.x+b.w/2,b.y*H+b.h/2,b.z+b.d/2);mesh.setMatrixAt(i,m);mesh.setColorAt(i,col.set(b.color))});mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)}
 }
 instance(bricks.filter(b=>!b.glow),plastic);instance(bricks.filter(b=>b.glow),glow);
 const studGeo=(()=>{const g=new T.LatheGeometry([[0,.1],[.26,.1],[.285,.092],[.3,.07],[.3,-.1]].map(([x,y])=>new T.Vector2(x,y)).reverse(),20);return g})(),studs=[];
 for(const b of bricks)if(b.studs)for(let i=0;i<b.w;i++)for(let k=0;k<b.d;k++)if(!filled.has(`${b.x+i},${b.y+1},${b.z+k}`))studs.push([b.x+i+.5,b.y*H+b.h+.1,b.z+k+.5,b.color]);
 for(let x=-30;x<30;x++)for(let z=-1;z<18;z++)if(!filled.has(`${x},0,${z}`))studs.push([x+.5,.1,z+.5,'#58ab4d']);
 for(let x=-34;x<34;x++)for(let z=-15;z<-3;z++)if(!filled.has(`${x},0,${z}`)&&(x+z)%1===0)studs.push([x+.5,.1,z+.5,'#58ab4d']);
 const studMesh=new T.InstancedMesh(studGeo,plastic,studs.length);studs.forEach((s,i)=>{m.makeTranslation(s[0],s[1],s[2]);studMesh.setMatrixAt(i,m);studMesh.setColorAt(i,col.set(s[3]))});studMesh.receiveShadow=true;scene.add(studMesh);
 const base=new T.Mesh(new T.BoxGeometry(200,1,120),new T.MeshStandardMaterial({color:'#58ab4d',roughness:.5}));base.position.set(0,-.5,-30);base.receiveShadow=true;scene.add(base);

 // ---- things that move or change ------------------------------------------
 const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.2,clearcoat:1,clearcoatRoughness:.07,...o});
 function looseBrick(w,d,c){const g=new T.Group(),mt=mat(c),b=new T.Mesh(brickGeo(w,H,d),mt);b.castShadow=b.receiveShadow=true;g.add(b);for(let i=0;i<w;i++)for(let k=0;k<d;k++){const s=new T.Mesh(studGeo,mt);s.position.set(i-w/2+.5,H/2+.1,k-d/2+.5);s.castShadow=true;g.add(s)}return g}
 const clouds=[];
 for(const [x,y,z,s] of [[-23,13.5,-36,1],[-3,16.5,-40,.85],[21,15,-36,1]]){const g=new T.Group();for(const [cx,cy,w] of [[-2,0,4],[2,0,4],[-1,1,4],[0,2,2]]){const b=looseBrick(w,2,'#ffffff');b.position.set(cx,cy*H,0);b.traverse(o=>o.castShadow=false);g.add(b)}g.position.set(x,y,z);g.scale.setScalar(s);clouds.push(g);scene.add(g)}
 const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:130},()=>[rand()*130-65,rand()*26+2,-60]).flat(),3)),new T.PointsMaterial({color:'#dfe9ff',size:.42,fog:false}));scene.add(stars);
 const moon=new T.Group();[[-1,0,2],[1,0,2],[-2,1,4],[2,1,2],[-1,2,2],[1,2,2]].forEach(([x,y,w])=>{const b=looseBrick(w,1,'#fff0c4');b.traverse(o=>{if(o.isMesh){o.castShadow=false;o.material=new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffd87a',emissiveIntensity:.7,fog:false})}});b.position.set(x,y*H,0);moon.add(b)});moon.position.set(8.5,14.5,-37);scene.add(moon);
 // hook + swinging brick under the crane
 const hook=new T.Group();hook.position.set(-11.5,16*H,-9.5);const rope=new T.Mesh(new T.CylinderGeometry(.06,.06,7),mat(C.dark));rope.position.y=-3.5;const load=looseBrick(4,2,C.blue);load.position.y=-7.6;hook.add(rope,load);scene.add(hook);

 // ---- the crew: figures built out of bricks ---------------------------------
 const box=(w,h,d,mt,x,y,z,p,b=.05)=>{const o=new T.Mesh(brickGeo(w,h,d,b),mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const studOn=(mt,x,y,z,p,s=1)=>{const o=new T.Mesh(studGeo,mt);o.position.set(x,y,z);o.scale.setScalar(s);o.castShadow=true;p.add(o)};
 const black=mat('#0d0c0c'),white=mat('#f6f4ef'),frame=mat('#d5dee2');
 function figure({skin='#6b4128',top='#1b1d22',legs='#2c3b58',shoes='#f4f4f2',hair='#0d0c0c',me=false,hat=null,vest=null,long=false,x=0,y=0,z=0,turn=0,s=1}){
  const root=new T.Group(),body=new T.Group();root.add(body);root.position.set(x,y,z);root.rotation.y=turn;root.scale.setScalar(s);scene.add(root);
  const J=mat(top),L=mat(legs),S=mat(skin),HR=mat(hair),SH=mat(shoes);
  const feet=[-1,1].map(k=>{const g=new T.Group();g.position.set(k*.5,1.78,0);body.add(g);box(.97,.5,1.02,L,0,-.32,0,g);box(.97,.5,1.02,L,0,-.83,0,g);box(.97,.42,1.5,SH,0,-1.56+.0,.2,g);box(.97,.27,1.02,L,0,-1.22,0,g);studOn(SH,0,-1.3,.72,g,.7);return g});
  box(2,.34,1.06,mat('#23262c'),0,1.95,0,body);
  // torso in three brick courses
  for(let i=0;i<3;i++)box(2.12,.6,1.16,J,0,2.42+i*.6,0,body);
  for(const k of [-1,1])studOn(J,k*.8,4.0,0,body,.8);
  if(me){box(.72,1.15,.08,white,0,3.28,.59,body,.02);for(const k of [-.24,-.08,.08,.24])box(.05,1.1,.05,mat('#6c7480'),k,3.28,.63,body,.01);for(const k of [-1,1]){const l=box(.34,1.3,.12,J,k*.37,3.28,.62,body,.03);l.rotation.z=k*-.24}box(.05,.7,.05,frame,0,2.45,.6,body,.01)}
  if(vest){const V=mat(vest);for(const k of [-1,1])box(.62,1.72,.1,V,k*.72,3.02,.6,body,.02);box(2.14,.2,.06,mat('#e9edf0'),0,2.75,.66,body,.02)}
  const head=new T.Group();head.position.set(0,3.95,0);body.add(head);
  box(.72,.24,.72,S,0,.06,0,head);for(let i=0;i<3;i++)box(1.56,.5,1.42,S,0,.43+i*.5,0,head);
  if(hat){const HT=mat(hat);box(1.72,.42,1.58,HT,0,1.78,0,head,.08);box(1.3,.32,1.2,HT,0,2.13,0,head,.08);box(1.72,.12,.55,HT,0,1.63,.95,head,.03);for(const a of [-.3,.3])for(const c of [-.28,.28])studOn(HT,a,2.38,c,head,.75);box(1.6,.5,.3,HR,0,1.2,-.66,head)}
  else{box(1.62,.32,1.48,HR,0,1.74,-.02,head);box(1.62,.32,1.48,HR,0,2.05,-.02,head);for(const a of [-.4,.4])for(const c of [-.36,.36])studOn(HR,a,2.3,c,head,.9);
   if(me){const F=mat('#2c1c15');box(1.6,.42,1.0,F,0,1.36,-.24,head);box(1.34,.9,.12,F,0,1.15,-.7,head)}else if(long){for(const k of [-1,1])box(.26,1.7,1.1,HR,k*.86,1.05,-.2,head);box(1.7,1.9,.3,HR,0,.95,-.75,head)}else box(1.6,.7,.2,HR,0,1.25,-.68,head)}
  for(const k of [-1,1]){
   if(!long)box(.14,.34,.3,S,k*.82,.95,0,head);
   const w=new T.Mesh(new T.SphereGeometry(.15,18,12),white);w.scale.set(1,.9,.4);w.position.set(k*.35,1.02,.7);head.add(w);
   const q=new T.Mesh(new T.SphereGeometry(.09,14,10),black);q.scale.z=.5;q.position.set(k*.35,1.02,.755);head.add(q);
   box(.4,.075,.07,me||!long?black:HR,k*.36,1.38,.72,head,.015);
   if(me){for(const [bw,bh,bx,by] of [[.6,.07,0,.23],[.6,.07,0,-.23],[.07,.5,-.28,0],[.07,.5,.28,0]])box(bw,bh,.08,frame,k*.37+bx,1.02+by,.83,head,.015);box(.05,.07,.75,frame,k*.81,1.1,.46,head,.01)}
  }
  box(.18,.2,.14,S,0,.8,.74,head,.03);
  if(me){box(.18,.07,.08,frame,0,1.08,.83,head,.015);box(.56,.07,.06,black,0,.63,.72,head,.015);for(const k of [-1,1])box(.07,.3,.06,black,k*.27,.48,.72,head,.015);box(.5,.2,.12,black,0,.31,.72,head,.03)}
  const lids=head.children.filter(o=>o.geometry.type==='SphereGeometry').map(o=>[o,o.scale.y]);
  const mouth=new T.Mesh(new T.TorusGeometry(.17,.032,8,16,Math.PI),me?white:mat('#4a1d18'));mouth.rotation.z=Math.PI;mouth.position.set(0,.57,.73);head.add(mouth);
  const arms=[-1,1].map(k=>{const a=new T.Group();a.position.set(k*1.33,3.62,0);body.add(a);for(let i=0;i<3;i++)box(.54,.5,.64,J,0,-.1-i*.5,0,a);box(.48,.42,.54,S,0,-1.56,0,a);return a});
  return{root,body,head,arms,feet,lids};
 }
 const palette0=[C.red,C.yellow,C.blue,C.lime,C.orange,C.white,C.pink,C.teal];
 const M=figure({me:true,x:7.5,z:8.2,s:1.16,turn:-.1}),{body,head,arms}=M;
 const P={
  stacker:figure({skin:'#e2aa7f',top:C.blue,legs:C.dark,hair:'#8a4a22',long:true,x:-4.6,z:6.2,turn:.35,shoes:C.red}),
  waller:figure({skin:'#8d5a37',top:'#6b3fa0',vest:C.white,legs:'#3a4048',hat:C.sky,x:-7.6,z:-3.4,turn:Math.PI-.55,shoes:C.brown}),
  carrier:figure({skin:'#c98d5f',top:C.green,legs:C.tan,hat:C.white,z:-1.9,shoes:C.dark}),
  roofer:figure({skin:'#f0c49b',top:C.red,vest:C.lime,legs:C.blue,hat:C.red,x:5.5,y:4*H,z:-20.4,turn:-.25,shoes:C.dark}),
  banksman:figure({skin:'#5b3723',top:C.yellow,legs:'#26364f',hair:'#15100d',long:true,x:4.4,y:2*H,z:2.6,turn:.1,s:.96,shoes:C.white}),
  lamper:figure({skin:'#d7a173',top:C.teal,legs:C.dark,hat:C.pink,x:11.7,y:H,z:3.4,turn:-.45,shoes:C.brown}),
 };
 P.chef=figure({skin:'#a86b42',top:'#fbfaf6',legs:'#58616b',shoes:C.dark,hat:'#ffffff',x:-2,y:H,z:1,turn:.15});
 P.bot=figure({skin:'#aeb8c0',top:'#8593a0',legs:'#66727e',shoes:C.orange,hair:'#dfe5ea',x:10,y:3*H,z:-.2,turn:-.2});
 for(const k of [-.5,.5]){box(.1,.7,.1,mat('#66727e'),k,2.6,0,P.bot.head,.02);const o=new T.Mesh(new T.SphereGeometry(.17,16,12),mat(C.red,{emissive:'#ff3a1a',emissiveIntensity:.8}));o.position.set(k,3.02,0);P.bot.head.add(o)}
 const held={stacker:looseBrick(2,2,C.yellow),waller:looseBrick(2,1,C.red),carrier:looseBrick(4,2,C.red),roofer:looseBrick(2,2,C.white),lamper:looseBrick(2,2,C.pink)};
 for(const b of Object.values(held))scene.add(b);
 const stackA=looseBrick(4,2,C.teal),stackB=looseBrick(2,2,C.pink);stackA.position.set(-1.8,H/2,7.2);stackB.position.set(-2.6,H*1.5,7.2);scene.add(stackA,stackB);
 const v=(x,y,z)=>new T.Vector3(x,y,z);
 // ---- visitors from a pixel world: original cube characters with hand-made pixel skins ----
 function pix(rows,key){const n=rows[0].length,c=document.createElement('canvas');c.width=n;c.height=rows.length;const g=c.getContext('2d');rows.forEach((l,y)=>[...l].forEach((ch,x)=>{const q=new T.Color(key[ch]).offsetHSL(0,0,(rand()-.5)*.045);g.fillStyle='#'+q.getHexString();g.fillRect(x,y,1,1)}));const tx=new T.CanvasTexture(c);tx.magFilter=tx.minFilter=T.NearestFilter;tx.generateMipmaps=false;tx.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:tx,roughness:.85})}
 const noise=(c,n=8)=>pix(Array(n).fill('a'.repeat(n)),{a:c});
 const cube=(w,h,d,side,x,y,z,p,front)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),front?[side,side,side,side,front,side]:side);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 function pixelPerson({skin,hood,cloth,trouser,face,x,z,turn,s=1,y=0}){
  const root=new T.Group(),body=new T.Group();root.add(body);root.position.set(x,y,z);root.rotation.y=turn;root.scale.setScalar(s);scene.add(root);
  const S=noise(skin),A=noise(cloth),B=noise(trouser),HD=noise(hood);
  const feet=[-1,1].map(k=>{const g=new T.Group();g.position.set(k*.45,1.9,0);body.add(g);cube(.88,1.9,.9,B,0,-.95,0,g);return g});
  cube(1.8,2,.95,A,0,2.9,0,body);cube(1.3,1.4,.6,HD,0,3,-.75,body);
  const head=new T.Group();head.position.set(0,3.9,0);body.add(head);cube(1.75,1.75,1.75,HD,0,.88,0,head,face);cube(1.95,.45,1.95,HD,0,1.8,0,head);
  const arms=[-1,1].map(k=>{const a=new T.Group();a.position.set(k*1.32,3.7,0);body.add(a);cube(.8,1.2,.85,A,0,-.4,0,a);cube(.78,.7,.83,S,0,-1.35,0,a);return a});
  return{root,body,head,arms,feet,lids:[]};
 }
 const K={h:'#e8a13a',s:'#f0c39a',e:'#24408c',w:'#ffffff',m:'#9a4a3a',f:'#f7d9bd',g:'#5de0c5',d:'#2c2350',p:'#8f7be8'};
 P.scout=pixelPerson({skin:K.s,hood:'#e8a13a',cloth:'#d4576b',trouser:'#4a5a86',x:-7.4,z:8.3,turn:.45,s:.92,face:pix(['hhhhhhhh','hhffffhh','hffffffh','hwefffwe','hwefffwe','hffffffh','hffmmffh','hhffffhh'],K)});
 P.miner=pixelPerson({skin:K.p,hood:'#4b3a94',cloth:'#2f9e8c',trouser:'#33294f',x:.9,z:2.4,turn:-.1,face:pix(['dddddddd','dppppppd','dppppppd','dggppggd','dggppggd','dppppppd','dpgggppd','dddddddd'],K)});
 // cube fox
 const fox=new T.Group(),FX=noise('#e9772c'),FW=noise('#fff3e2'),FD=noise('#4a2a1c');cube(1.1,1,2,FX,0,1.05,0,fox);const fh=new T.Group();fh.position.set(0,1.6,1.2);fox.add(fh);cube(1.3,1.1,1,FX,0,0,0,fh,pix(['ooooooo','okoooko','okoooko','wwoooww','wwwnwww','wwwwwww'],{o:'#e9772c',k:'#1b1410',w:'#fff3e2',n:'#1b1410'}));for(const k of [-1,1])cube(.35,.45,.3,FD,k*.42,.75,0,fh);const tail=new T.Group();tail.position.set(0,1.3,-1);fox.add(tail);cube(.6,.6,1.3,FX,0,0,-.6,tail);cube(.6,.6,.5,FW,0,0,-1.5,tail);for(const a of [-.35,.35])for(const c of [-.7,.7])cube(.32,.6,.32,FD,a,.3,c,fox);fox.position.set(4.6,0,11);fox.rotation.y=-.5;scene.add(fox);
 // pixel blocks mixed in with the bricks
 const stone=noise('#8b8fa0'),gem=pix(['aaaaaaaa','aaabaaaa','aabcbaaa','aaabaaba','abaaabcb','bcbaaaba','abaaaaaa','aaaaaaaa'],{a:'#6d7187',b:'#ff8a5c',c:'#ffd9a0'}),wood=pix(['abababab','abababab','abbbabab','ababbbab','abababab','abababab','abababbb','bbababab'],{a:'#a8763f',b:'#8a5c2d'});
 for(const [x,y,z,mt] of [[-9.6,0,6,stone],[-9.6,1,6,gem],[-11.6,0,6,wood],[-9.6,0,4,gem],[14.2,0,10,wood],[16.2,0,10,gem],[14.2,1,10,stone],[-20,0,5,gem],[-22,0,5,stone],[-22,1,5,wood]])cube(2,2,2,mt,x,y*2+1,z,scene);
 const pixBlock=cube(1.6,1.6,1.6,gem,0,0,0,scene),pixTool=cube(1.3,1.3,1.3,wood,0,0,0,scene);
 // celebration bricks
 const bits=Array.from({length:34},(_,i)=>{const b=looseBrick(1,i%3?1:2,palette0[i%palette0.length]);b.scale.setScalar(.45);b.visible=false;scene.add(b);return{b,a:rand()*6.283,s:.5+rand(),u:rand(),r:rand()*6}});
 const towerX=2.7,towerZ=7.6,palette=[C.red,C.yellow,C.blue,C.lime,C.orange,C.white],LAYERS=palette.length;
 const tower=palette.map((c,i)=>{const b=looseBrick(i%2?3:4,2,c);scene.add(b);return b});
 const pile=new T.Vector3(10.6,H/2+.05,10.4),tmp=new T.Vector3();
 const ease=x=>x*x*(3-2*x),clamp=x=>Math.max(0,Math.min(1,x));
 const STEP=2.7,HOLD=4.2,TOTAL=LAYERS*STEP+HOLD;
 function aim(arm,s,p,k,who=body){tmp.copy(p);who.worldToLocal(tmp);tmp.sub(arm.position);const yaw=Math.atan2(tmp.x,tmp.z),flat=Math.hypot(tmp.x,tmp.z),pitch=Math.atan2(tmp.y,flat);arm.rotation.order='YXZ';arm.rotation.y=yaw*k*.8;arm.rotation.x=-(Math.PI/2+pitch)*k;arm.rotation.z=s*.1*(1-k)}
 function pose(t){
  t=((t%TOTAL)+TOTAL)%TOTAL;const i=Math.min(LAYERS,Math.floor(t/STEP)),u=(t-i*STEP)/STEP;
  let turn=-.12,look=0,bob=0,active=null,grip=0,cheer=0;
  tower.forEach((b,n)=>{b.visible=n<i;b.scale.setScalar(1);b.rotation.set(0,0,0);b.position.set(towerX+(n%2?.5:0),H/2+n*H,towerZ)});
  if(i<LAYERS){
   const b=tower[i];b.visible=true;const ty=H/2+i*H,lift=ease(clamp((u-.24)/.24)),move=ease(clamp((u-.42)/.3)),drop=ease(clamp((u-.72)/.1));
   b.scale.setScalar(ease(clamp(u/.12)));
   const holdY=Math.max(2.9,ty+.9);
   b.position.set(T.MathUtils.lerp(pile.x,towerX+(i%2?.5:0),move),T.MathUtils.lerp(T.MathUtils.lerp(pile.y,holdY,lift),ty,drop),T.MathUtils.lerp(pile.z,towerZ,move)+Math.sin(move*Math.PI)*1.6);
   b.rotation.y=Math.sin(move*Math.PI)*.35;
   turn=T.MathUtils.lerp(.75*ease(clamp(u/.18)),-.95,move)*(1-ease(clamp((u-.86)/.14)))-.12*ease(clamp((u-.86)/.14));
   grip=ease(clamp((u-.06)/.16))*(1-ease(clamp((u-.84)/.14)));active=b.position;look=(b.position.y-4.5)*-.07*grip;bob=drop*(1-clamp((u-.82)/.12))*-.1;
  }else{
   const v=(t-LAYERS*STEP)/HOLD;cheer=ease(clamp(v/.1))*(1-ease(clamp((v-.52)/.12)));bob=Math.abs(Math.sin(v*24))*.32*cheer;
   tower.forEach((b,n)=>{const k=ease(clamp((v-.64-(LAYERS-1-n)*.04)/.14));b.scale.setScalar(Math.max(.001,1-k));b.position.y+=k*1.4;b.rotation.y=k*2});
  }
  body.rotation.y=turn;body.position.y=Math.max(0,bob);body.scale.y=1+Math.min(0,bob);body.rotation.x=0;
  head.rotation.x=look;head.rotation.y=-turn*.35+Math.sin(t*.9)*.05;
  scene.updateMatrixWorld(true);
  arms.forEach((a,n)=>{const s=n?1:-1;if(active)aim(a,s,active,grip);else a.rotation.set(-2.75*cheer,0,s*(.1+.3*cheer))});
  hook.rotation.z=Math.sin(t*2*Math.PI/TOTAL*4)*.05;
  crew(t);
  clouds.forEach((c,n)=>c.position.x=[-23,-3,21][n]+Math.sin(t*2*Math.PI/TOTAL+n*2)*1.1);
 }
 // Everyone else repeats a pick up, swing over, press down routine, offset so the site feels busy.
 function place(f,b,from,to,u,top){
  const go=ease(clamp((u-.2)/.35)),down=ease(clamp((u-.58)/.1)),off=ease(clamp((u-.76)/.12));
  b.scale.setScalar(Math.max(.001,ease(clamp(u/.1))*(1-ease(clamp((u-.93)/.07)))));
  b.position.lerpVectors(from,to,go);b.position.y+=Math.sin(go*Math.PI)*.8+(1-down)*top*ease(clamp((u-.08)/.14));
  f.head.rotation.x=.16*(1-off);f.body.position.y=-Math.abs(Math.sin(down*Math.PI))*.06;
  f.root.updateMatrixWorld(true);f.arms.forEach((a,n)=>aim(a,n?1:-1,b.position,ease(clamp(u/.1))*(1-off),f.body));
 }
 const at={scout:[v(-9,.9,9.7),v(-9.6,4.9,6.2)],miner:[v(2.9,.7,4.2),v(-1.2,.7,4.2)],stacker:[v(-6.4,.6,8.4),v(-2.6,H*2.5,7.2)],waller:[v(-9.6,.6,-4.2),v(-8,H*4.5,-5.5)],roofer:[v(7.4,4*H+.6,-19.3),v(3.4,4*H+.6,-19.3)],lamper:[v(14.2,H+.6,4.8),v(9.2,H*1.5,5.4)]};
 function crew(t){
  const c=(n,o)=>((t*n/TOTAL+o)%1+1)%1;
  place(P.stacker,held.stacker,...at.stacker,c(6,.35),1);place(P.waller,held.waller,...at.waller,c(5,.6),.9);place(P.roofer,held.roofer,...at.roofer,c(5,.1),1);place(P.lamper,held.lamper,...at.lamper,c(6,.8),1);
  place(P.scout,pixBlock,...at.scout,c(5,.75),1);place(P.miner,pixTool,...at.miner,c(6,.15),1);
  const wave=Math.sin(t*2*Math.PI/TOTAL*14);P.bot.arms[0].rotation.set(0,0,-.12);P.bot.arms[1].rotation.set(-2.7,0,.25+wave*.3);P.bot.head.rotation.y=Math.sin(t*2*Math.PI/TOTAL*3)*.35;
  const stir=t*2*Math.PI/TOTAL*18;P.chef.arms[0].rotation.set(-1.25+Math.sin(stir)*.18,0,.25+Math.cos(stir)*.15);P.chef.arms[1].rotation.set(-1.3,0,-.3);P.chef.head.rotation.z=Math.sin(stir/6)*.09;
  tail.rotation.y=Math.sin(t*2*Math.PI/TOTAL*20)*.5;fh.rotation.z=Math.sin(t*2*Math.PI/TOTAL*5)*.14;fox.position.y=Math.max(0,Math.sin(t*2*Math.PI/TOTAL*9))**8*.7;
  [M,...Object.values(P)].forEach((f,n)=>{const b=((t+n*1.37)%3.4)<.13?.12:1;f.lids.forEach(([o,y])=>o.scale.y=y*b)});
  const T0=(((t%TOTAL)+TOTAL)%TOTAL-LAYERS*STEP)/2.6;
  for(const {b,a,s,u,r} of bits){b.visible=T0>0&&T0<1;if(!b.visible)continue;const d=T0*2.6;b.position.set(towerX+Math.cos(a)*s*4.2*d,LAYERS*H+(7+u*5)*d-8.5*d*d,towerZ+Math.sin(a)*s*2.2*d);b.rotation.set(d*r,d*(r+2),d*3)}
  const w=c(1,.4),step=Math.sin(t*2*Math.PI/TOTAL*26);P.carrier.root.position.x=-34+68*w;P.carrier.root.position.y=.5+Math.abs(step)*.1;P.carrier.root.rotation.y=Math.PI/2-.5;
  P.carrier.feet.forEach((f,n)=>f.rotation.x=(n?1:-1)*step*.5);P.carrier.arms.forEach((a,n)=>a.rotation.set(-2.95,0,(n?-1:1)*.12));
  held.carrier.position.set(P.carrier.root.position.x,P.carrier.root.position.y+7.15,-1.9);held.carrier.rotation.set(0,.0,step*.02);
  const g=Math.sin(t*2*Math.PI/TOTAL*12);P.banksman.arms[0].rotation.set(-2.6,0,-.35+g*.3);P.banksman.arms[1].rotation.set(-2.6,0,.35-g*.3);P.banksman.head.rotation.x=-.25;
 }
 function setNight(on){
  scene.background=new T.Color(on?'#0b1440':'#79bdf0');scene.fog=new T.Fog(on?'#1a1c5c':'#a8d2f2',30,on?84:96);
  hemi.color.set(on?'#4d6cff':'#cfe6ff');hemi.groundColor.set(on?'#3a1d4a':'#8aa86a');hemi.intensity=on?.5:.6;scene.environmentIntensity=on?.3:.38;
  sun.color.set(on?'#ffb27a':'#ffe2b0');sun.intensity=on?1.15:3.1;kick.color.set(on?'#ff5a2a':'#ffb066');kick.intensity=on?3.2:1.6;cool.color.set(on?'#2f6dff':'#7fc0ff');cool.intensity=on?4:1.2;
  lamp.intensity=on?150:0;rim.color.set(on?'#c44dff':'#fff');rim.intensity=on?90:0;glow.emissiveIntensity=on?1.8:0;post.uniforms.night.value=on?1:0;
  stars.visible=moon.visible=on;clouds.forEach(c=>c.visible=!on||c===clouds[0]);renderer.toneMappingExposure=on?1.12:.92;
 }
 const eye=new T.Vector3(),look=new T.Vector3();let live=0;
 function size(w,h,dpr=1){
  renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);target.setSize(Math.round(w*dpr),Math.round(h*dpr));post.uniforms.px.value.set(h/900/w,1/900);const a=w/h;camera.aspect=a;
  if(a<1){camera.fov=40;eye.set(6.4,8,34);look.set(6.4,5.8,0)}
  else{camera.fov=30;eye.set(0,6.9,35);look.set(0,6.4,0)}
  camera.updateProjectionMatrix();
 }

 // Macro-lens finish: soft focus away from the crew, gentle halation and vignette.
 const target=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});target.depthTexture=new T.DepthTexture(4,4);
 const post=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{img:{value:target.texture},dep:{value:target.depthTexture},px:{value:new T.Vector2()},near:{value:1},far:{value:160},focus:{value:27},night:{value:0}},
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D img,dep;uniform vec2 px;uniform float near,far,focus,night;
  float Z(vec2 p){float d=texture2D(dep,p).x;return near*far/(far-d*(far-near));}
  float coc(float z){return z>84.?0.: clamp((abs(z-focus)-4.5)/z*1.5,0.,1.);}
  void main(){float z=Z(u),c=coc(z);vec3 sum=texture2D(img,u).rgb;float w=1.;
   for(int i=1;i<34;i++){float f=float(i),rr=sqrt(f/33.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*rr;vec2 p=u+o*px*13.;float sz=Z(p),sc=coc(sz);float k=sz>z+1.5?min(sc,c):sc;float m=smoothstep(rr-.12,rr+.12,k*1.02);vec3 s=min(texture2D(img,p).rgb,vec3(6.));sum+=s*m;w+=m;}
   vec3 col=sum/w;vec2 q=u-.5;col*=1.-dot(q,q)*(.55+.45*night);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   float l=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(vec3(l),gl_FragColor.rgb,1.14);}`});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),post),flat=new T.Scene(),ortho=new T.Camera();quad.frustumCulled=false;flat.add(quad);
 setNight(night);
 return{renderer,setNight,set motion(k){live=k},size,draw(t,mx=0,my=0,push=0){pose(t);const a=t*2*Math.PI/TOTAL;camera.position.copy(eye);camera.position.x+=Math.sin(a)*.9*live+mx*2.2;camera.position.y+=Math.sin(a*2)*.25*live-my*1.1;camera.position.z-=push;camera.lookAt(look);renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(flat,ortho)},dispose(){renderer.dispose()}};
}

// ---- live wallpaper ----------------------------------------------------------
function start(){
 const holder=document.querySelector('.alpine-wallpaper');if(!holder)return;
 const still=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width: 1100px) and (pointer: coarse), (max-width: 700px)');
 if(still.matches||small.matches||navigator.connection?.saveData)return;
 const canvas=document.createElement('canvas');canvas.className='brick-live';holder.append(canvas);
 let world;try{world=createWorld(canvas,{night:document.documentElement.dataset.theme==='dark'})}catch{canvas.remove();return}
 const fit=()=>world.size(innerWidth,innerHeight,Math.min(devicePixelRatio||1,1.5));fit();addEventListener('resize',fit);
 new MutationObserver(()=>world.setNight(document.documentElement.dataset.theme==='dark')).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 let mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
 let t=10.4,t0=10.4,last=0,slow=0,frames=0,stopped=false;
 function stop(){stopped=true;canvas.remove();world.dispose()}
 canvas.addEventListener('webglcontextlost',stop);
 function frame(now){
  if(stopped)return;requestAnimationFrame(frame);
  if(document.hidden||still.matches||small.matches||document.body.classList.contains('reduce-motion')){last=now;return}
  const gap=now-last;if(gap<31)return;last=now;t+=Math.min(gap,60)/1000;mx+=(tx-mx)*.05;my+=(ty-my)*.05;const s=Math.min(1,(t-t0)/5),e=s*s*(3-2*s);world.motion=e;world.draw(t,mx*e,my*e,e*1.6);
  if(++frames===2)canvas.classList.add('is-live');
  // Slow graphics? Fall back to the still picture rather than drag the page down.
  if(frames>20&&frames<200&&gap>95&&gap<1000&&++slow>40)stop();
 }
 requestAnimationFrame(frame);
}
if(!window.__brickStill){const go=()=>('requestIdleCallback'in window?requestIdleCallback(start,{timeout:2500}):setTimeout(start,400));document.readyState==='complete'?go():addEventListener('load',go)}
