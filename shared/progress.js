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
