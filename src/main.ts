import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import './style.css';

const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb6d2);
scene.fog = new THREE.Fog(0x9bb6d2, 100, 430);
const camera = new THREE.PerspectiveCamera(65, innerWidth/innerHeight, .1, 900);
const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = false;
const hemi = new THREE.HemisphereLight(0xddeaff,0x35452e,2.1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe2bd,2.0); sun.position.set(-70,120,30); scene.add(sun);

const mat=(color:number,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
function makeTexture(kind:'asphalt'|'facade'|'concrete'|'grass'){
 const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d')!;
 if(kind==='asphalt'){x.fillStyle='#343941';x.fillRect(0,0,512,512);for(let i=0;i<18000;i++){const v=45+Math.random()*35;x.fillStyle=`rgba(${v},${v},${v+3},.22)`;x.fillRect(Math.random()*512,Math.random()*512,1.5,1.5)}}
 if(kind==='facade'){x.fillStyle='#87959d';x.fillRect(0,0,512,512);for(let y=12;y<512;y+=48)for(let xx=12;xx<512;xx+=64){x.fillStyle='#273c50';x.fillRect(xx,y,43,29);x.fillStyle='#9bb6c5';x.fillRect(xx+3,y+3,17,23);x.fillStyle='#526b7a';x.fillRect(xx+23,y+3,17,23);x.fillStyle='#aeb8bc';x.fillRect(xx-4,y+31,51,5)}}
 if(kind==='concrete'){x.fillStyle='#a5aaa8';x.fillRect(0,0,512,512);for(let i=0;i<2400;i++){x.fillStyle=`rgba(35,45,45,${Math.random()*.12})`;x.fillRect(Math.random()*512,Math.random()*512,Math.random()*4+1,Math.random()*4+1)}}
 if(kind==='grass'){x.fillStyle='#55734b';x.fillRect(0,0,512,512);for(let i=0;i<7000;i++){x.strokeStyle=Math.random()>.5?'#668454':'#405f3b';x.beginPath();let xx=Math.random()*512,yy=Math.random()*512;x.moveTo(xx,yy);x.lineTo(xx+Math.random()*5-2,yy-2-Math.random()*5);x.stroke()}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
const asphalt= new THREE.MeshStandardMaterial({map:makeTexture('asphalt'),roughness:.98});
const concrete= new THREE.MeshStandardMaterial({map:makeTexture('concrete'),roughness:.9});
const facade= new THREE.MeshStandardMaterial({map:makeTexture('facade'),roughness:.75});
const grass= new THREE.MeshStandardMaterial({map:makeTexture('grass'),roughness:1});
const white=mat(0xf5f3e9), red=new THREE.MeshStandardMaterial({color:0xe92335,metalness:.28,roughness:.32}), dark=mat(0x101827), glass=new THREE.MeshPhysicalMaterial({color:0x426071,metalness:.25,roughness:.16,transparent:true,opacity:.82});
function box(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o}
function road(x:number,z:number,w:number,d:number){box(w,.12,d,asphalt,x,-.08,z); for(let zz=z-d/2+8;zz<z+d/2;zz+=18)box(.22,.025,5,white,x,.0,zz)}
// Brasília-inspired monumental axis
box(900,.2,900,grass,0,-.24,0);
road(0,0,24,760); road(-95,0,12,700); road(95,0,12,700);
for(let z=-320;z<340;z+=75){road(0,z,330,10);}
// buildings, ministry blocks and TV tower
for(let i=0;i<12;i++){let z=-285+i*52; for(let side of [-1,1]){let h=12+(i%4)*5;let b=box(22,h,26,facade,side*58,h/2,z);b.rotation.y=side*.05;box(22,.7,26,mat(0x5e6d78),side*58,h+.3,z);box(22,.5,26,mat(0x65747c),side*58,.4,z)}}
box(4,72,4,concrete,0,36,-105);box(34,2,34,mat(0x8ba1b0),0,70,-105);
for(let i=0;i<38;i++){let x=(Math.random()-.5)*650,z=(Math.random()-.5)*700;if(Math.abs(x)<135)continue;let h=8+Math.random()*30;box(12+Math.random()*14,h,14+Math.random()*18,facade,x,h/2,z)}
// Additional architectural details: ministry podiums, horizontal brise-soleil, glass towers and street furniture
for(let i=0;i<10;i++){
 const z=-255+i*55;
 for(const side of [-1,1]){
  const x=side*82;
  box(27,1.2,31,mat(0x727e82),x,.7,z);
  for(let floor=0;floor<3;floor++){
   box(24,.12,27,mat(0xc1c6c4),x,3+floor*4,z);
  }
 }
}
// Commercial blocks with repeated window grids and entrance canopies
for(let i=0;i<16;i++){
 const x=(i%2===0?-1:1)*(165+(i%4)*24), z=-300+Math.floor(i/2)*82;
 const h=10+(i%3)*4;
 box(25,h,23,facade,x,h/2,z);
 box(27,.35,25,mat(0x344a58),x,h+.2,z);
 box(14,3,.25,glass,x,h/2,z+11.65);
 box(18,.3,4,mat(0x5a6268),x,3,z+14);
}
// LED-style street lamps along the main axis
const lampPole=mat(0x252d35), lampGlow=new THREE.MeshStandardMaterial({color:0xffe6b0,emissive:0xffd27c,emissiveIntensity:1.6});
for(let z=-330;z<=330;z+=42){
 for(const x of [-17,17]){
  box(.16,5,.16,lampPole,x,2.5,z);
  box(1.5,.12,.3,lampPole,x+(x<0?.65:-.65),5,z);
  box(.9,.07,.22,lampGlow,x+(x<0?.65:-.65),4.91,z);
 }
}
// recognizable Brasília monument axis landscaping and a reflecting pool
box(13,.08,110,mat(0x467d91),0,.01,-120);
for(let i=0;i<22;i++){const x=(i%2?1:-1)*(22+Math.random()*8),z=-175+i*5;const tree=new THREE.Mesh(new THREE.SphereGeometry(1.5,7,5),mat(0x477448));tree.position.set(x,2.3,z);scene.add(tree)}
// roadside trees
for(let i=0;i<70;i++){let x=(Math.random()>.5?1:-1)*(145+Math.random()*210),z=(Math.random()-.5)*700;let trunk=mat(0x60462f),leaf=mat([0x32613d,0x477a43,0x66864a][i%3]);box(.9,5,.9,trunk,x,2.5,z);let crown=new THREE.Mesh(new THREE.SphereGeometry(3.4,7,5),leaf);crown.position.set(x,7,z);scene.add(crown)}
// player car, with separate body and wheels
const car=new THREE.Group();scene.add(car);
const trim=mat(0x151a22,.35), chrome=new THREE.MeshStandardMaterial({color:0xb9c4ca,metalness:.85,roughness:.22}), lamp=new THREE.MeshStandardMaterial({color:0xfff0c5,emissive:0xffd78b,emissiveIntensity:1.4});
// Gol G4-inspired compact hatch shell: beveled low-poly body, distinct hood and cabin
const shellShape=new THREE.Shape();shellShape.moveTo(-1.02,.48);shellShape.lineTo(1.02,.48);shellShape.lineTo(1.05,1.24);shellShape.lineTo(.82,1.48);shellShape.lineTo(-.82,1.48);shellShape.lineTo(-1.05,1.24);shellShape.close();
const shellGeo=new THREE.ExtrudeGeometry(shellShape,{depth:3.95,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.055,bevelThickness:.055});
shellGeo.translate(0,0,-1.975);
const shell=new THREE.Mesh(shellGeo,red);car.add(shell);
const body=box(2.08,.42,4.0,red,0,.68,0,car);body.visible=false;
// Cabin glazing, windshield and rear glass separated for a more believable hatchback silhouette
box(1.58,.62,1.72,glass,0,1.53,-.12,car);
box(1.62,.12,.12,trim,0,1.87,.82,car);
box(1.62,.12,.12,trim,0,1.87,-1.03,car);
box(1.62,.1,.12,red,0,1.86,-.1,car);
box(1.52,.43,.045,glass,0,1.55,1.0,car);
box(1.48,.4,.045,glass,0,1.53,-1.08,car);
for(const side of [-1,1]){
 box(.035,.46,.72,trim,side*.82,1.53,.1,car);
 box(.035,.46,.62,trim,side*.82,1.53,-.72,car);
 box(.24,.12,.28,red,side*1.08,1.35,.72,car);
 box(.18,.13,.2,glass,side*1.12,1.37,.72,car);
 // handles and side skirts
 box(.07,.07,.2,chrome,side*1.055,1.05,-.45,car);
 box(.12,.12,2.8,trim,side*1.03,.55,0,car);
}
box(1.2,.18,.08,trim,0,.68,2.08,car);box(.62,.2,.08,lamp,-.63,.94,2.08,car);box(.62,.2,.08,lamp,.63,.94,2.08,car);
box(1.05,.22,.08,mat(0x202832),0,.82,2.09,car);
for(let i=0;i<7;i++)box(.035,.13,.025,chrome,-.42+i*.14,.82,2.145,car);
const headL=new THREE.PointLight(0xffe4ad,1.1,22,2);headL.position.set(-.62,.95,2.18);car.add(headL);
const headR=new THREE.PointLight(0xffe4ad,1.1,22,2);headR.position.set(.62,.95,2.18);car.add(headR);

box(.8,.22,.08,trim,0,.77,-2.08,car);box(.5,.13,.08,red,-.58,.9,-2.08,car);box(.5,.13,.08,red,.58,.9,-2.08,car);
for(const x of [-1.12,1.12]){box(.22,.16,.38,red,x,1.25,.5,car);box(.18,.18,.28,glass,x*1.08,1.32,.48,car)}
for(const x of [-1.12,1.12])for(const z of [-1.25,1.25]){const rim=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.255,12),chrome);rim.rotation.z=Math.PI/2;rim.position.set(x*1.01,.48,z);car.add(rim)}
box(.08,.1,.55,chrome,-.55,.36,-2.12,car);box(.08,.1,.55,chrome,.55,.36,-2.12,car);
const wheelMeshes:THREE.Mesh[]=[];
for(const x of [-1.12,1.12])for(const z of [-1.25,1.25]){
 const w=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.27,16),dark);w.rotation.z=Math.PI/2;w.position.set(x,.48,z);car.add(w);wheelMeshes.push(w);
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.285,12),chrome);hub.rotation.z=Math.PI/2;hub.position.copy(w.position);car.add(hub);
 for(let spoke=0;spoke<5;spoke++){const sp=box(.035,.035,.26,chrome,x,.48,z,car);sp.rotation.x=spoke*Math.PI/5}
}
box(.35,.13,.1,white,0,1.02,2.08,car);
const shadow= new THREE.Mesh(new THREE.CircleGeometry(2.4,16),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.22}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.02;car.add(shadow);
car.position.set(0,0,260);

let world:any, bodyPhysics:any, ready=false;
await RAPIER.init();
world=new RAPIER.World({x:0,y:-9.81,z:0});
const rbDesc=RAPIER.RigidBodyDesc.dynamic().setTranslation(0,1,260).setLinearDamping(.7).setAngularDamping(4).lockRotations();
bodyPhysics=world.createRigidBody(rbDesc);
world.createCollider(RAPIER.ColliderDesc.cuboid(1.05,.5,2.05).setMass(1050),bodyPhysics);
ready=true;

let audioCtx:AudioContext|null=null, engineOsc:OscillatorNode|null=null, engineGain:GainNode|null=null, engineFilter:BiquadFilterNode|null=null, tyreGain:GainNode|null=null, audioReady=false;
function startAudio(){if(audioReady)return;const AC=window.AudioContext||((window as any).webkitAudioContext);if(!AC)return;audioCtx=new AC();engineOsc=audioCtx.createOscillator();engineOsc.type='sawtooth';engineFilter=audioCtx.createBiquadFilter();engineFilter.type='lowpass';engineFilter.frequency.value=420;engineGain=audioCtx.createGain();engineGain.gain.value=.0001;engineOsc.connect(engineFilter);engineFilter.connect(engineGain);engineGain.connect(audioCtx.destination);engineOsc.start();
 const buffer=audioCtx.createBuffer(1,audioCtx.sampleRate*2,audioCtx.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.35;
 const noise=audioCtx.createBufferSource();noise.buffer=buffer;noise.loop=true;const tyreFilter=audioCtx.createBiquadFilter();tyreFilter.type='bandpass';tyreFilter.frequency.value=1200;tyreGain=audioCtx.createGain();tyreGain.gain.value=.0001;noise.connect(tyreFilter);tyreFilter.connect(tyreGain);tyreGain.connect(audioCtx.destination);noise.start();
 audioReady=true;audioCtx.resume()}
function updateAudio(){if(!audioCtx||!engineOsc||!engineGain||!engineFilter)return;const rpm=700+Math.abs(velocity)*95;engineOsc.frequency.setTargetAtTime(rpm/13,audioCtx.currentTime,.06);engineFilter.frequency.setTargetAtTime(260+Math.abs(velocity)*20,audioCtx.currentTime,.08);engineGain.gain.setTargetAtTime(started ? .028 : .0001,audioCtx.currentTime,.08);if(tyreGain)tyreGain.gain.setTargetAtTime(Math.abs(steer)*Math.min(Math.abs(velocity)/45,1)*.012,audioCtx.currentTime,.12)}
let velocity=0, steer=0, heading=0, cameraMode=0, started=false, racing=false, raceTime=0, checkpoint=0, lastT=performance.now();
const keys=new Set<string>();
addEventListener('keydown',e=>{keys.add(e.code);if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyC')changeCamera();if(e.code==='Escape')toast('Pausa: pressione ESC novamente para continuar.')});
addEventListener('keyup',e=>keys.delete(e.code));
document.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(b=>{const k=b.dataset.key!;b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k)});for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>keys.delete(k))});
function toast(s:string){const el=document.querySelector('#toast')!;el.textContent=s;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}
function changeCamera(){cameraMode=(cameraMode+1)%3;document.querySelector('#cameraName')!.textContent=['CHASE','CAPÔ','COCKPIT'][cameraMode]}
document.querySelector('#cameraBtn')!.addEventListener('click',changeCamera);
document.querySelector('#startBtn')!.addEventListener('click',()=>{startAudio();started=true;document.querySelector('#start')!.classList.add('hidden');document.querySelector('#hud')!.classList.remove('hidden');document.querySelector('#controls')!.classList.remove('hidden');toast('Bem-vindo a Brasília. Dirija até o ponto de largada!');save()});
document.querySelector('#raceBtn')!.addEventListener('click',()=>{if(!racing){racing=true;raceTime=0;checkpoint=0;document.querySelector('#raceBtn')!.textContent='ABORTAR CORRIDA';document.querySelector('#raceTitle')!.textContent='SPRINT DO EIXO';document.querySelector('#raceSub')!.textContent='Atravesse os 3 checkpoints';banner('CORRIDA INICIADA');}else{racing=false;document.querySelector('#raceBtn')!.textContent='INICIAR CORRIDA';banner('CORRIDA ABORTADA')}});

const gates=[new THREE.Vector3(0,0,120),new THREE.Vector3(0,0,-30),new THREE.Vector3(0,0,-190)];
const gateMeshes:THREE.Group[]=[];
for(let i=0;i<gates.length;i++){const g=new THREE.Group();g.position.copy(gates[i]);box(13,.5,.5,red,0,5,0,g);box(.5,5,.5,white,-6.2,2.5,0,g);box(.5,5,.5,white,6.2,2.5,0,g);scene.add(g);gateMeshes.push(g)}
function banner(t:string){const el=document.querySelector('#raceBanner')!;el.textContent=t;el.classList.remove('hidden');setTimeout(()=>el.classList.add('hidden'),1900)}
function save(){const data={money:2500,car:'Volkswagen Gol G4',position:{x:car.position.x,z:car.position.z},cameraMode};try{localStorage.setItem('srb-save-v1',JSON.stringify(data))}catch{}}
try{const s=JSON.parse(localStorage.getItem('srb-save-v1')||'null');if(s?.position){car.position.set(s.position.x,0,s.position.z)}}catch{}
function update(dt:number){
 if(!started)return;
 const gas=keys.has('ArrowUp')||keys.has('KeyW'),brake=keys.has('ArrowDown')||keys.has('KeyS')||keys.has('Space');
 const left=keys.has('ArrowLeft')||keys.has('KeyA'),right=keys.has('ArrowRight')||keys.has('KeyD');
 if(gas)velocity=Math.min(velocity+26*dt,58);else velocity*=Math.pow(.985,dt*60);
 if(brake)velocity=Math.max(velocity-48*dt,-8);
 const turn=(right?1:0)-(left?1:0);
 steer=THREE.MathUtils.damp(steer,turn,7,dt);
 heading-=steer*velocity*.012*dt;
 car.rotation.y=heading;
 for(let i=0;i<wheelMeshes.length;i++){wheelMeshes[i].rotation.x+=velocity*dt/.39}
 const forward=new THREE.Vector3(Math.sin(heading),0,Math.cos(heading));
 car.position.addScaledVector(forward,velocity*dt);
 car.position.x=THREE.MathUtils.clamp(car.position.x,-155,155);
 car.position.z=THREE.MathUtils.clamp(car.position.z,-370,370);
 bodyPhysics.setTranslation({x:car.position.x,y:1,z:car.position.z},true);
 bodyPhysics.setLinvel({x:forward.x*velocity,y:0,z:forward.z*velocity},true);
 if(racing){raceTime+=dt;const target=gates[checkpoint];if(car.position.distanceTo(target)<13){checkpoint++;if(checkpoint>=gates.length){racing=false;velocity=0;document.querySelector('#raceBtn')!.textContent='INICIAR CORRIDA';document.querySelector('#raceTitle')!.textContent='CORRIDA CONCLUÍDA';document.querySelector('#raceSub')!.textContent='Prêmio: R$ 1.200 • XP +250';document.querySelector('#money')!.textContent='R$ 3.700';banner('VITÓRIA  + R$ 1.200');save()}else banner(`CHECKPOINT ${checkpoint+1}/3`)}}
 const targetPos=car.position.clone(), camPos=new THREE.Vector3();
 if(cameraMode===0){camPos.copy(targetPos).add(new THREE.Vector3(0,6,-12).applyAxisAngle(new THREE.Vector3(0,1,0),heading));}
 else if(cameraMode===1){camPos.copy(targetPos).add(new THREE.Vector3(0,2.5,1.1).applyAxisAngle(new THREE.Vector3(0,1,0),heading))}
 else{camPos.copy(targetPos).add(new THREE.Vector3(0,1.5,-.15).applyAxisAngle(new THREE.Vector3(0,1,0),heading))}
 camera.position.lerp(camPos,cameraMode===0?.09:.22);
 const look=targetPos.clone().add(new THREE.Vector3(0,cameraMode===0?1.2:1.3,0)).addScaledVector(forward, cameraMode===0?5:8);camera.lookAt(look);
 document.querySelector('#speed')!.textContent=String(Math.round(Math.abs(velocity)*3.6)).padStart(3,'0');updateAudio();
 if(racing)document.querySelector('#raceSub')!.textContent=`CHECKPOINT ${Math.min(checkpoint+1,3)}/3 • ${raceTime.toFixed(1)}s`;
}
function loop(now:number){requestAnimationFrame(loop);const dt=Math.min((now-lastT)/1000,.04);lastT=now;if(ready){world.timestep=dt;world.step();update(dt)}renderer.render(scene,camera)}
requestAnimationFrame(loop);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
