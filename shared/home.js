const get=id=>document.getElementById(id)
const panel=get('profile')
for(const name of quest.pilots)get('pilot').add(new Option(name,name,false,name===quest.id))
get('pilot').onchange=e=>{quest.select(e.target.value);location.reload()}
get('custom').onclick=()=>{panel.hidden=!panel.hidden;get('custom').setAttribute('aria-expanded',!panel.hidden)}
for(let [key,items] of Object.entries({color:['Mint','Peach','Lilac','Sky'],ship:['Violet','Ocean','Berry','Gold'],gear:['Classic','Glasses','Crown']})){
 if(quest.data()[key]>=items.length)items.push({color:'Sunshine',ship:'Aurora',gear:'Headphones'}[key])
 const el=get(key)
 items.forEach((label,i)=>el.add(new Option(label,i,false,i===quest.data()[key])))
 el.onchange=()=>{quest.update({[key]:el.selectedIndex});window.dispatchEvent(new Event('outfit'))}
}
function render(){
 const d=quest.data(),j=journey.state()
 get('balance').textContent=' · Lv '+(1+Math.floor(j.xp/50))+' · '+j.stars+' ★'
 get('today').textContent='Daily mission '+Math.min(j.daily,5)+'/5'
 get('stats').replaceChildren()
 for(let [n,label] of [[d.words,'Solo words'],[d.cases,'Cases solved'],[d.letters.length,'Letters traced'],[d.cards.length,'Cards learned']]){
 const el=document.createElement('div');el.innerHTML='<strong>'+n+'</strong>'+label;get('stats').append(el)
 }
 get('who').textContent=quest.id+'’s progress'
 get('privacy').textContent=quest.saved()?'Saved only in this browser. Two-player scores stay in the game.':'Storage is unavailable. Progress will clear when you leave.'
}
get('reset').onclick=()=>{if(confirm('Clear progress and outfit for '+quest.id+' on this browser?')){quest.reset();location.reload()}}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();else render()})
render()
