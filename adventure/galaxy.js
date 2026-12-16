const $=id=>document.getElementById(id)
const planets=[['Alefia',0,'Find the letters','games/detective/'],['Nikudia',30,'Mix five sounds','games/arcade/#lab'],['Lexi',80,'Build five words','games/arcade/#build'],['Orbiton',150,'Catch five asteroids','games/arcade/#asteroid']]
const shop=[['color',4,3,'🌞','Sunshine skin'],['ship',4,6,'🌌','Aurora ship'],['gear',3,10,'🎧','Headphones']]
function render(){
 const s=journey.state(),d=quest.data()
 $('who').textContent=quest.id+'’s galaxy'
 $('level').innerHTML='<b>Level '+(1+Math.floor(s.xp/50))+'</b><progress aria-label="Level progress" max=50 value="'+s.xp%50+'"></progress>'+s.xp+' XP · '+(50-s.xp%50)+' to level up <b>★ '+s.stars+'</b>'
 $('planets').replaceChildren()
 for(const [name,xp,title,path] of planets){
 const el=document.createElement('button')
 el.innerHTML=name+'<small>'+(xp>s.xp?'🔒 '+(xp-s.xp)+' XP left':'Explore →')+'</small>'
 el.onclick=()=>{
 if(xp<=s.xp){location.href='../'+path;return}
 $('destination').textContent=xp>s.xp?'Earn '+(xp-s.xp)+' more XP in any game →':title+' on '+name+' →'
 $('destination').href=xp>s.xp?'../#play':'../'+path
 $('destination').focus({preventScroll:true})
 }
 $('planets').append(el)
 }
 $('mission').textContent=s.daily>=5?'✓ Daily mission complete · 5 bonus stars earned!':'Today’s mission · Finish 5 solo challenges for 5 bonus stars · '+s.daily+'/5'
 $('items').replaceChildren()
 for(const [field,value,cost,icon,name] of shop){
 let item=document.createElement('article'),owned=s.owned.includes(field+value),on=d[field]===value
 item.innerHTML='<span>'+icon+'</span><h3>'+name+'</h3>'
 let b=document.createElement('button');b.textContent=on?'Equipped':owned?'Equip':cost+' ★ · Get & equip'
 b.disabled=on||(!owned&&s.stars<cost)
 b.onclick=()=>{if(journey.buy(field,value,cost)){$('toast').textContent=name+' equipped!';render()}}
 item.append(b);$('items').append(item)
 }
 const badges=[['🐣','Letter scout','Solve 3 Detective cases',d.cases,3],['🐙','Sound mixer','Mix 5 vowel sounds',s.activities.lab||0,5],['🦊','Word wizard','Build 5 words',s.activities.build||0,5],['🐢','Steady hand','Trace 5 different forms',d.letters.length,5],['🐳','Word keeper','Learn 5 flashcards',Object.keys(s.history).filter(x=>x.startsWith('cards:')).length,5],['🐲','Galaxy guide','Reach 200 XP',s.xp,200]]
 $('pets').replaceChildren()
 for(const [icon,name,task,n,goal] of badges){
 let item=document.createElement('article');item.className=n<goal?'locked':''
 item.innerHTML='<span>'+icon+'</span><h3>'+name+'</h3><p>'+task+'</p>'+(n>=goal?'🏅 Unlocked':n+' / '+goal)
 $('pets').append(item)
 }
}
render()
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
