const $=id=>document.getElementById(id)
$('owner').textContent='✦ '+quest.id+' · Practice'
const letters='א בּ ב ג ד ה ו ז ח ט י כּ כ ך ל מ ם נ ן ס ע פּ פ ף צ ץ ק ר שׁ שׂ ת'.split(' ')
for(let ch of letters)$('letter').add(new Option(ch,ch))
$('letter').add(new Option('Free draw',''))
const pad=document.querySelector('canvas'),ctx=pad.getContext('2d')
let strokes=[],active=null
function paint(){
 ctx.clearRect(0,0,pad.width,pad.height)
 if($('guide').checked&&$('letter').value){
 ctx.font='bold 690px Arial';ctx.fillStyle='#ded9f7';ctx.textAlign='center'
 const m=ctx.measureText($('letter').value)
 ctx.fillText($('letter').value,660,400+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
 }
 ctx.lineWidth=19;ctx.lineJoin=ctx.lineCap='round'
 for(let stroke of strokes){
 ctx.strokeStyle=stroke.ink;ctx.beginPath();ctx.moveTo(...stroke.points[0])
 for(let point of stroke.points)ctx.lineTo(...point)
 ctx.stroke()
 }
 $('undo').disabled=$('clear').disabled=!strokes.length
 $('save').disabled=!$('letter').value||!strokes.some(s=>s.points.length>2)
}
function point(e){let r=pad.getBoundingClientRect();return [(e.clientX-r.left)*1320/r.width,(e.clientY-r.top)*800/r.height]}
pad.onpointerdown=e=>{
 if(active!==null)return
 pad.setPointerCapture(e.pointerId);active=e.pointerId
 strokes.push({points:[point(e)],ink:$('ink').value});paint()
}
pad.onpointermove=e=>{if(e.pointerId===active){strokes.at(-1).points.push(point(e));paint()}}
pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===active)active=null}
$('guide').onchange=paint
$('undo').onclick=()=>{active=null;strokes.pop();paint()}
$('clear').onclick=$('letter').onchange=()=>{active=null;strokes=[];$('status').textContent='';paint()}
$('save').onclick=()=>{if(!quest.data().letters.includes($('letter').value))journey.earn('trace',$('letter').value);quest.remember('letters',$('letter').value);$('status').textContent='Practiced ✓   '+quest.data().letters.length+' of '+letters.length+' letter forms'}
$('next').onclick=()=>{$('letter').selectedIndex=($('letter').selectedIndex+1)%letters.length;$('letter').onchange()}
paint()
const voice=new Audio()
let deck=[],i=0,back=false
function build(){
 voice.pause();const known=quest.data().cards,sel=$('deck')
 deck=cards.filter(c=>sel.selectedIndex===0||(sel.selectedIndex===1?!known.includes(c[0]):c[4]===sel.value))
 i=0;show()
}
function show(){
 voice.pause();back=false
 const c=deck[i]
 for(let id of ['flip','hear','again','know'])$(id).hidden=!c
 $('score').textContent=quest.data().cards.length+' of '+cards.length+' words marked as learned'
 $('count').textContent=c?'Card '+(i+1)+' of '+deck.length:deck.length?'Deck complete! Shuffle to play again.':'All caught up! Choose another deck.'
 if(!c)return
 $('face').textContent=c[0];$('prompt').textContent='Tap to flip';$('answer').textContent=''
 $('again').disabled=$('know').disabled=true
}
$('flip').onclick=()=>{
 let [word,en,pic,hint]=deck[i];back=!back
 $('face').textContent=back?pic:word;$('answer').textContent=back?en+' · '+hint:''
 $('prompt').textContent=back?word:'Tap to flip';$('again').disabled=$('know').disabled=false
}
$('hear').onclick=()=>{voice.src='data:audio/mpeg;base64,'+deck[i][5];voice.play().catch(()=>{})}
function grade(ok){if(ok&&!journey.state().history['cards:'+deck[i][0]])journey.earn('cards',deck[i][0]);quest.remember('cards',deck[i][0],ok);i++;show()}
$('again').onclick=()=>grade(false);$('know').onclick=()=>grade(true)
$('deck').onchange=build
$('shuffle').onclick=()=>{build();for(let j=deck.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[deck[j],deck[k]]=[deck[k],deck[j]]}show()}
function route(){voice.pause();$('trace').hidden=location.hash==='#cards';$('cards').hidden=!$('trace').hidden;window.scrollTo(0,0)}
onhashchange=route;build();route()
