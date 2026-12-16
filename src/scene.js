import * as T from 'three'
import {galaxy} from './map.js'
if(document.getElementById('orbit'))galaxy(document.getElementById('orbit'))
else {
const root=document.querySelector('#space'),s=new T.Scene(),c=new T.OrthographicCamera(-3,3,2,-2,.1,40),r=new T.WebGLRenderer({alpha:true,antialias:true}),u=new T.Group()
c.position.set(0,1.7,12);c.lookAt(0,0,0);s.add(u,new T.HemisphereLight(0xfffaff,0xad83ff,1.65))
let l=new T.DirectionalLight(0xfffbee,2.45);l.position.set(-3,5,4);s.add(l)
function ball(color,x,y,z,a,b=a,d=a){let o=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshStandardMaterial({color,roughness:.33}));o.position.set(x,y,z);o.scale.set(a,b,d);u.add(o);return o}
let green=0x70f8ae
ball(0x6841df,0,-.87,0,1.65,.69,1.45);ball(0xb79aff,0,-.69,0,2.05,.39,1.65)
ball(0x392379,0,-.49,0,1.42,.19,1.22);ball(green,0,.34,0,1.14,.96,.92)
for(let i of [-1,1]){
ball(green,i*.51,1.22,0,.065,.38,.065).rotation.z=-i*.45;ball(0xffbf42,i*.65,1.55,0,.15)
ball(0x171439,i*.46,.45,.817,.204,.267,.116);ball(0xffffff,i*.46-.045,.54,.926,.06)
ball(0xff869c,i*.737,.15,.696,.14,.068,.05)
ball(green,i*1.013,-.24,.65,.234,.21,.21)}
ball(0x301644,0,.13,.915,.177,.124,.032);ball(0xff7395,0,.071,.942,.11,.056,.015)
for(let i=-3;i<=3;i++)ball(i%2?0xffcd47:0x76ffff,1.94*Math.sin(i*.41),-.71,1.61*Math.cos(i*.41),.116)

const skin=u.children.filter(m=>m.material.color.getHex()===green),ship=u.children.slice(0,2)
const accessories=new T.Group();u.add(accessories)
function dress(){
 const {color,gear,ship:paint}=window.quest.data()
 skin.forEach(m=>m.material.color.setHex([green,0xff9975,0xbb8cff,0x5ccaff,0xffdc47][color]))
 ship.forEach((m,i)=>m.material.color.setHex([[0x6841df,0xb79aff],[0x1067ad,0x57dcff],[0xcd3469,0xff8ea1],[0xe77f25,0xffdd55],[0x13767e,0x73ffe4]][paint][i]))
 for(const obj of [...accessories.children]){obj.geometry.dispose();obj.material.dispose();accessories.remove(obj)}
 function piece(geo,x,y,z,c){let obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:c}));obj.position.set(x,y,z);accessories.add(obj)}
 if(gear===1){
 for(let x of [-.46,.46])piece(new T.TorusGeometry(.34,.045,12,40),x,.45,.97,0x321657)
 piece(new T.BoxGeometry(.23,.065,.06),0,.45,.97,0x321657)
 }else if(gear===3){
 for(let x of [-1.07,1.07])piece(new T.SphereGeometry(.29,22,18),x,.33,.09,0x5528bc)
 piece(new T.TorusGeometry(1.11,.073,12,44,Math.PI),0,.33,0,0x542aaf)
 }else if(gear===2){
 piece(new T.CylinderGeometry(.47,.42,.18,24),0,1.26,.18,0xffb323)
 for(let x of [-.3,0,.3])piece(new T.ConeGeometry(.17,x?.35:.5,9),x,1.45,.41,0xffca20)
 }
}
dress();window.addEventListener('outfit',dress);window.addEventListener('pageshow',dress)
root.replaceChildren(r.domElement)
new ResizeObserver(()=>{let w=root.clientWidth,h=root.clientHeight;c.right=2*w/h;c.left=-c.right;c.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h)}).observe(root)
r.setAnimationLoop(t=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){u.position.y=.09*Math.sin(t*.003);u.rotation.y=.16*Math.sin(t*.002);u.rotation.z=won?.13*Math.sin(t*.012):.042*Math.sin(t*.002)}r.render(s,c)})

}
