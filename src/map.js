import * as T from 'three'
export function galaxy(root){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,2000)
 cam.position.z=1000
 root.append(renderer.domElement)
 root.parentElement.classList.remove('fallback')
 scene.add(new T.HemisphereLight(0xffffff,0x7154ce,1.6))
 const light=new T.DirectionalLight(0xfffaff,2.1);light.position.set(-5,7,3);scene.add(light)
 const xp=window.journey.state().xp
 const bodies=[0x73e1cb,0xff9b67,0xb080ff,0x53aaff].map((color,i)=>{
 const planet=new T.Group(),locked=xp<[0,30,80,150][i]
 const mat=new T.MeshStandardMaterial({color:locked?0x817898:color,roughness:.72})
 const mesh=new T.Mesh(new T.SphereGeometry(1,48,32),mat)
 planet.add(mesh)
 const band=new T.MeshStandardMaterial({color:locked?0xbab4d9:0xffe5a8})
 if(i%2){
 const ring=new T.Mesh(new T.TorusGeometry(1.34,.092,12,72),band)
 ring.rotation.x=1.3;planet.add(ring)
 }else{
 for(let j=0;j<13;j++){
 const crater=new T.Mesh(new T.SphereGeometry(.1+j%3*.063,18,12),new T.MeshStandardMaterial({color:locked?0x625989:0x3899ad}))
 crater.position.setFromSphericalCoords(.92,1.6+.95*Math.sin(j*4),j*2.4);mesh.add(crater)
 }}
 planet.rotation.z=i%2?.33:-.34
 scene.add(planet);return planet})
 let base=[]
 new ResizeObserver(()=>{
 const w=root.clientWidth,h=root.clientHeight,cols=w/h<2?2:4,cell=w/cols,row=h/(4/cols)
 if(!w)return
 Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h)
 bodies.forEach((m,i)=>{base[i]=h/2-(Math.floor(i/cols)+.37)*row;m.position.x=(i%cols+.5)*cell-w/2;m.scale.setScalar(Math.min(cell*.29,row*.255))})
 }).observe(root)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 renderer.setAnimationLoop(t=>{if(!base.length)return;bodies.forEach((m,i)=>{m.position.y=base[i]+(reduce.matches?0:Math.sin(t*.002+i)*4);m.children[0].rotation.y=reduce.matches?0:t*.00028+i});renderer.render(scene,cam)})
}
