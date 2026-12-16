window.quest=(()=>{
 const prefix='alefquest.v1.'
 let memory={},saved=true
 function read(k){try{return JSON.parse(localStorage.getItem(prefix+k))}catch{saved=false;return memory[k]}}
 function write(k,value){memory[k]=value;try{localStorage.setItem(prefix+k,JSON.stringify(value))}catch{saved=false}}
 const pilots=['Nova','Orbit','Comet','Luna','Cosmo','Sunny']
 const id=pilots.includes(read('pilot'))?read('pilot'):pilots[0]
 const data=()=>({words:0,cases:0,letters:[],cards:[],color:0,ship:0,gear:0,...read(id)})
 function update(fields){write(id,{...data(),...fields})}
 function add(field,n=1){update({[field]:data()[field]+n})}
 function remember(field,value,keep=true){let items=new Set(data()[field]);if(keep)items.add(value);else items.delete(value);update({[field]:[...items]})}
 return {changed:()=>id!==(read('pilot')||pilots[0]),id,pilots,data,update,add,remember,select(name){write('pilot',name)},reset(){write(id,{})},saved:()=>saved}
})()

// Achievements are scoped to a local explorer. Never persist names or recordings.
window.journey=(()=>{
 const day=()=>new Date().toDateString()
 const read=()=>({xp:0,stars:0,owned:[],history:{},activities:{},daily:0,...quest.data().journey})
 function state(){let s=read();if(s.date!==day()){s.date=day();s.daily=0}return s}
 const save=s=>quest.update({journey:s})
 function earn(activity,item,first=true){
  const s=state(),key=activity+':'+item
  const a=s.history[key]||{miss:0,right:0}
  if(first){a.right++;a.miss=Math.max(0,a.miss-1)}else a.miss=Math.min(5,a.miss+2)
  s.history[key]=a;s.activities[activity]=(s.activities[activity]||0)+1
  let bonus=++s.daily===5?5:0
  s.stars+=1+bonus;s.xp+=first?10:5;save(s)
  window.dispatchEvent(new Event('earned'))
  return '+'+(first?10:5)+' XP · +1 ★'+(bonus?' · Daily bonus +5 ★':'')
 }
 function choose(activity,items,key=x=>x){
  let h=state().history
  // Weighted sampling without replacement favors previously missed prompts.
  return items.map(x=>{let a=h[activity+':'+key(x)];let weight=a?((1+a.miss*2)/(1+Math.min(a.right,4)*.4)):1
   return [Math.pow(Math.random(),1/weight),x]}).sort((a,b)=>b[0]-a[0]).map(t=>t[1])
 }
 function buy(field,value,cost){
  const s=state(),key=field+value
  if(!s.owned.includes(key)){if(s.stars<cost)return false;s.stars-=cost;s.owned.push(key);save(s)}
  quest.update({[field]:value});window.dispatchEvent(new Event('outfit'));return true
 }
 return {state,earn,choose,buy}
})()

// A page restored from browser history should use the newly selected explorer.
window.addEventListener('pageshow',event=>{if(event.persisted&&quest.changed())location.reload()})
