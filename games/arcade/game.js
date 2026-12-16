const $=id=>document.getElementById(id),stage=$('stage'),next=$('next'),voice=new Audio()
const titles={lab:'Vowel Lab',race:'Hebrew Grand Prix',build:'Build a Word',asteroid:'Asteroid Defense',memory:'Memory Match',read:'Read Aloud'}
const mode=Object.hasOwn(titles,location.hash.slice(1))?location.hash.slice(1):'lab'
const shuffle=arr=>arr.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
const letters='א בּ ב ג ד ה ו ז ח ט י כּ כ ך ל מ ם נ ן ס ע פּ פ ף צ ץ ק ר שׁ שׂ ת'.split(' ')
const names='Alef Bet Vet Gimel Dalet He Vav Zayin Chet Tet Yud Kaf Khaf Final-Khaf Lamed Mem Final-Mem Nun Final-Nun Samekh Ayin Pe Fe Final-Fe Tsadi Final-Tsadi Kof Resh Shin Sin Tav'.split(' ')
const pairs=letters.map((letter,i)=>[letter,names[i]])
let timer,frame,cleanup=()=>{},step=0,total=5,miss=false,done=false,points=0,deck,revision=0
function wallet(){const s=journey.state();$('wallet').textContent=quest.id+' · '+s.xp+' XP · '+s.stars+' ★'}
function tell(text){$('feedback').textContent=text}
function sound(data){voice.pause();voice.src='data:audio/mpeg;base64,'+data;voice.play().catch(e=>{if(e.name!=='AbortError')tell('Tap Listen to play the sound.')})}
function node(tag,text,parent=stage,cls=''){const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el}
function button(label,fn,parent=stage,cls=''){let b=node('button',label,parent,cls);b.onclick=()=>fn(b);return b}
const bar=()=>node('div','',stage,'bar')
function clear(){
 revision++;cleanup();cleanup=()=>{};clearTimeout(timer);cancelAnimationFrame(frame);voice.pause()
 stage.replaceChildren();tell('');next.hidden=true;done=false;miss=false;$('instruction').textContent=''
}
function begin(text){clear();$('round').textContent='ROUND '+(step+1)+' / '+total;$('instruction').textContent=text}
function solved(item,comment='Great work!'){
 if(done)return;done=true;points+=miss?0:1
 const reward=journey.earn(mode,item,!miss)
 tell(comment+'  '+reward);wallet();next.hidden=false;next.textContent=step+1===total?'See results →':'Next →'
}
function finish(){
 clear();$('round').textContent='MISSION COMPLETE';$('instruction').textContent='Nice work, '+quest.id+'!'
 node('div','🏆',stage,'big');node('h3',mode==='read'?total+' words practiced':points+' of '+total+' on the first try')
 button('Play again',start,bar(),'primary');let a=node('a','Explore my galaxy →');a.href='../../adventure/'
}
next.onclick=()=>{if(++step>=total)finish();else play[mode]()}
function start(){
 pace=0;clear();step=points=0;total=5;$('note').textContent='';$('round').textContent=''
 deck=journey.choose(mode,cards,c=>c[0])
 if(mode==='lab')deck=journey.choose(mode,labDeck,x=>x.key)
 if(mode==='asteroid')deck=journey.choose(mode,pairs,x=>x[0])
 play[mode]()
}
const bases='בּ ג ד ז כּ ל מ נ ס ר ת'.split(' '),codes='bgdzklmnsrt'
const labDeck=bases.flatMap((b,i)=>['ַ','ֶ','ִ','וֹ','וּ'].map((mark,k)=>({b,mark,key:codes[i]+'aeiou'[k],hint:codes[i]+['ah','eh','ee','oh','oo'][k]})))
function lab(){
 const target=deck[step];begin('Mix the letter and vowel that make “'+target.hint+'”.')
 let ch='',v=''
 const beaker=node('div','?',stage,'big zone');beaker.dir='rtl'
 button('▶ Listen to target',()=>sound(sounds[target.key]))
 function row(title,options,set){
 node('div',title);const line=bar();line.dir='rtl'
 options.forEach(o=>button(title==='Vowel'?'בּ'+o:o,b=>{
 if(done)return
 for(let t of line.children)t.classList.toggle('on',t===b)
 set(o);beaker.textContent=(ch||'◌')+v
 if(ch&&v){const y=labDeck.find(x=>x.b===ch&&x.mark===v);sound(sounds[y.key])
 if(y.key===target.key)solved(y.key,'You made '+target.hint+'!')
 else{miss=true;tell('You made '+y.hint+'. Try changing the '+(ch===target.b?'vowel.':'letter.'))}}
 },line,'pick'))
 }
 row('Letter',shuffle([target.b,...shuffle(bases.filter(c=>c!==target.b)).slice(0,alternatives('lab',target.key))]),x=>ch=x)
 row('Vowel',['ַ','ֶ','ִ','וֹ','וּ'],x=>v=x)
 $('note').textContent='The bet on each vowel button is a sample. Only its vowel is added.'
}
function build(){
 const [word,en,pic,hint,,audio]=deck[step];begin('Build “'+en+'” from right to left.')
 node('div',pic,stage,'big');button('▶ Listen',()=>sound(audio))
 const parts=word.match(/[א-ת][^א-ת]*/g),line=node('div','',stage,'bar zone');line.dir='rtl'
 const tiles=bar(),slots=[],taken=[]
 const back=button('Undo',()=>{if(done||!taken.length)return;taken.pop().disabled=false;slots[taken.length].textContent='·';tell('')})
 function add(b){
 if(b.disabled||done)return
 const index=taken.length
 if(b.textContent!==parts[index]){miss=true;tell('Try finding '+parts[index]+' for the next space.');return}
 b.disabled=true;taken.push(b);slots[index].textContent=b.textContent;tell('')
 if(taken.length===parts.length){sound(audio);line.textContent=word;line.className='zone big';back.disabled=true;solved(word,hint+'!')}
 }
 for(const part of parts)slots.push(node('span','·',line,'slot'))
 line.ondragover=e=>e.preventDefault()
 line.ondrop=e=>{e.preventDefault();const b=tiles.children[Number(e.dataTransfer.getData('text/plain'))];if(b)add(b)}
 let scrambled=shuffle(parts);if(scrambled.join('')===word)scrambled.push(scrambled.shift())
 scrambled.forEach((p,i)=>{let el=button(p,add,tiles,'pick');el.draggable=true;el.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i))})
 $('note').textContent='Tap tiles in order or drag them into the purple box.'
}
let hebglish=false, englishCards, loading
function loadHebglish(){
 if(!loading)loading=Promise.all(['lesson-words','words'].map(name=>new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='../../data/'+name+'.js'
  script.onload=resolve
  script.onerror=reject
  document.head.append(script)
 }))).then(()=>[...sets[0],...sets[1],...extra].map(([word,en,pic])=>
  [word,en,pic,null,null,files[audio[clips[word][0]+'w']]]))
 return loading
}
if(mode==='memory'){
 const toggle=document.createElement('div')
 toggle.className='bar';toggle.setAttribute('role','group');toggle.setAttribute('aria-label','Word type')
 $('instruction').before(toggle)
 for(const label of ['Hebrew','Hebglish']){
  const selected=label==='Hebglish'
  const option=button(label,()=>{
   if(hebglish===selected)return
   hebglish=selected
   for(const b of toggle.children){b.classList.toggle('on',b===option);b.setAttribute('aria-pressed',b===option)}
   start()
  },toggle,selected?'':'on')
  option.setAttribute('aria-pressed',!selected)
 }
}
async function memory(){
 begin(hebglish?'Sound out the English words in Hebrew letters. Match each one to its picture.':'Match each Hebrew word to its picture.')
 $('round').textContent='MEMORY · 6 PAIRS'
 next.onclick=start
 const ticket=revision
 if(hebglish){
  if(!englishCards){
   tell('Loading Hebglish words…')
   try{englishCards=await loadHebglish()}catch{
    if(ticket===revision)tell('Could not load Hebglish. Refresh to retry or switch to Hebrew.')
    return
   }
   if(ticket!==revision)return
   tell('')
  }
  const seen=new Set()
  deck=journey.choose('memory',englishCards,c=>c[0]).filter(c=>{
   if(seen.has(c[2]))return false
   seen.add(c[2]);return true
  })
 }
 const line=node('div','',stage,'pairs');let first=null,locked=false,found=0,tries=0
 const count=node('p','0 of 6 pairs')
 const pool=deck.slice(0,6)
 shuffle(pool.flatMap((card,k)=>[0,2].map(side=>({card,k,side})))).forEach(({card,k,side},i)=>{
 const hide=b=>{b.style.fontSize='';b.className='match down';b.textContent='✦';b.setAttribute('aria-label','Card '+b.dataset.pos)}
 const el=button('',b=>{
 if(locked||b===first||done)return
 b.removeAttribute('aria-label');b.textContent=card[side];b.className='match';if(side===0){b.style.fontSize='';while(b.scrollWidth>b.clientWidth&&parseFloat(getComputedStyle(b).fontSize)>14)b.style.fontSize=(parseFloat(getComputedStyle(b).fontSize)-1)+'px'}
 if(!first){first=b;return}
 tries++
 if(first.dataset.key===String(k)){
 first.disabled=b.disabled=true;first.className=b.className='match pairdone';first=null;found++
 sound(card[5]);tell(card[1]+' · '+journey.earn('memory',card[0],!miss));wallet();miss=false
 if(found===6){done=true;next.hidden=false;next.textContent='Play again ↻';tell('All six pairs matched! +1 ★ for the last pair.')}
 }else{miss=true;locked=true;timer=setTimeout(()=>{hide(first);hide(b);first=null;locked=false},1050)}
 count.textContent=found+' of 6 pairs · '+tries+' guesses'
 },line);el.dataset.key=k;el.dataset.pos=i+1;hide(el)
 })

}
function race(){
 const missed=[],score=[0,0],pilots=['Coral','Sky'];let solo=false,turn=0,lap=0
 $('instruction').textContent='First to five correct answers wins. Both drivers get equal turns.'
 node('div','🏎️ 🏁',stage,'big zone')
 const controls=bar()
 button('Two players',()=>raceTurn(),controls,'primary')
 button('Solo time trial',()=>{solo=true;raceTurn()},controls)
 let started
 function raceTurn(){
 clear();if(!started)started=Date.now()
 $('round').textContent=solo?'TIME TRIAL · '+Math.floor((Date.now()-started)/1000)+'s':'LAP '+(lap+1)+' · '+pilots[turn]+' drives'
 for(let j=0;j<(solo?1:2);j++){
 node('strong',(solo?quest.id:pilots[j])+' · '+score[j]+'/5')
 let lane=node('div','',stage,'lane'),car=node('div','🏎️',node('div','',lane,'track'),'car')
 car.style.left=score[j]*19+'%';if(j)car.style.filter='hue-rotate(190deg)'
 }
 const [ch,name]=solo&&missed.length&&lap%2===0?pairs[letters.indexOf(missed.shift())]:(solo?journey.choose('race',pairs,x=>x[0]):shuffle(pairs))[0]
 node('h2','Find '+name);const line=bar()
 for(const [symbol] of shuffle([[ch],...shuffle(pairs.filter(x=>x[0]!==ch)).slice(0,solo?alternatives('race',ch):3)])){
 button(symbol,b=>{
 if(done)return;done=true
 const hit=ch===symbol
 for(let t of line.children){t.disabled=true;if(t.textContent===ch)t.classList.add('good')}
 if(!hit&&solo)missed.push(ch);if(hit){score[turn]++;stage.querySelectorAll('.car')[turn].style.left=score[turn]*19+'%'}
 else b.classList.add('bad')
 tell(hit?'Zoom! '+(solo?journey.earn('race',ch):'+1 space'):name+' is '+ch+'.')
 wallet()
 if(!solo)turn=1-turn
 if(turn===0)lap++
 const end=turn===0&&score.includes(5)
 if(end){
 $('round').textContent='🏁 FINISH'
 $('instruction').textContent=solo?'Finished in '+Math.ceil((Date.now()-started)/1000)+' seconds!':score[0]===score[1]?'Photo finish! A tie!':pilots[score.indexOf(5)]+' wins!'
 }
 next.hidden=false;next.textContent=end?'Race again ↻':solo?'Next letter →':pilots[turn]+'’s turn →';next.onclick=end?start:raceTurn
 },line,'pick')
 }
 }
 $('note').textContent='Share one screen. Only solo races count toward your explorer’s progress.'
}
let pace=0
function asteroid(){
 if(!step&&!pace){
 $('instruction').textContent='Tap the matching asteroid before it reaches your ship.'
 node('div','☄️ 🛸',stage,'big zone')
 const choices=bar()
 for(let [speed,name] of [[14000,'Gentle'],[7500,'Fast'],[Infinity,'No timer']])button(name,()=>{pace=speed;asteroid()},choices)
 return
 }
 function wave(){
 let [ch,name]=deck[step];begin('Catch '+name+'!')
 const sky=node('div','',stage,'sky')
 let elapsed=0,last=0,paused=false
 const stop=button('Pause',()=>{paused=!paused;stop.textContent=paused?'Resume':'Pause';last=0})
 stop.hidden=!Number.isFinite(pace)
 for(const [symbol] of shuffle([[ch],...shuffle(pairs.filter(x=>x[0]!==ch)).slice(0,alternatives('asteroid',ch))])){
 button(symbol,b=>{
 if(done||paused)return
 if(symbol===ch){b.classList.add('good');stop.hidden=true;solved(ch,'Caught '+name+'!')}
 else{miss=true;b.classList.add('bad');b.disabled=true;tell('That is '+names[letters.indexOf(symbol)]+'. Find '+name+'.')}
 },sky,'rock')
 }
 function tick(t){
 if(done)return
 if(!paused&&!document.hidden&&last)elapsed+=Math.min(100,t-last)
 last=t
 for(let b of sky.children)b.style.transform='translateY('+Math.min(1,elapsed/pace)*(sky.clientHeight-b.offsetHeight-47)+'px)'
 if(elapsed>=pace){
 paused=true;stop.hidden=true;for(let b of sky.children)if(b.textContent===ch)b.classList.add('good')
 tell(name+' is '+ch+'. Try the same letter again.')
 button('Try again',()=>{wave();miss=true},bar(),'primary');return
 }
 frame=requestAnimationFrame(tick)
 }
 if(Number.isFinite(pace))frame=requestAnimationFrame(tick)
 }
 wave()
}
function read(){
 const [word,en,pic,hint,,sample]=deck[step]
 begin('Read the word aloud. Then compare the sounds.')
 const ticket=revision
 node('div',word,stage,'big zone')
 node('h3',pic+' '+en+' · '+hint)
 const controls=bar(),status=node('p','',stage),compare=bar()
 let recorder,stream,url,timeout,recording=false,playback=new Audio(),modelHeard=false,ownHeard=false
 const release=()=>stream?.getTracks().forEach(t=>t.stop())
 cleanup=()=>{voice.onended=null;clearTimeout(timeout);if(recorder?.state==='recording')recorder.stop();release();playback.pause();if(url)URL.revokeObjectURL(url)}
 const model=button('▶ Model',()=>{playback.pause();sound(sample);voice.onended=()=>{if(ticket===revision){modelHeard=true;update()}}},controls)
 const rec=button('● Record',async()=>{
 if(recording){recorder.stop();return}
 voice.pause();playback.pause();rec.disabled=assess.disabled=repeat.disabled=model.disabled=true;status.textContent='Allow the microphone for a five-second recording.'
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(ticket!==revision){release();return}
 recorder=new MediaRecorder(stream);const chunks=[]
 recorder.ondataavailable=e=>chunks.push(e.data)
 recorder.onstop=async()=>{
 clearTimeout(timeout);release();if(ticket!==revision)return
 recording=false;rec.disabled=model.disabled=false;rec.textContent='● Record again'
 if(url)URL.revokeObjectURL(url)
 const audio=new Blob(chunks,{type:recorder.mimeType})
 url=URL.createObjectURL(audio);playback.src=url;replay.disabled=false
 status.textContent='Play both versions. Listen for '+hint.split('-')[0]+' at the start.'
 try{
 const buf=await new OfflineAudioContext(1,1,16000).decodeAudioData(await audio.arrayBuffer())
 const samples=buf.getChannelData(0);let loud=0
 for(const x of samples)loud+=x*x
 if(ticket===revision&&Math.sqrt(loud/samples.length)<.004)status.textContent='Very quiet recording. Move closer and try again.'
 }catch{}
 }
 recorder.start();recording=true;ownHeard=false;replay.disabled=model.disabled=true;rec.disabled=false;rec.textContent='■ Stop';status.textContent='Listening… Tap Stop when you finish.';update()
 timeout=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},5000)
 }catch{release();rec.disabled=model.disabled=false;update();status.textContent='Microphone unavailable. Listen and repeat with a partner instead.'}
 },controls,'danger')
 const replay=button('▶ My voice',()=>{voice.pause();playback.currentTime=0;playback.play().then(()=>{ownHeard=true;update()}).catch(()=>tell('Try recording again.'))},controls)
 replay.disabled=true
 const assess=button('I matched the sounds',()=>complete(false),compare,'primary')
 const repeat=button('I need practice',()=>complete(true),compare)
 function update(){assess.disabled=repeat.disabled=!modelHeard||recording||!!url&&!ownHeard}
 function complete(needsHelp){
 if(done)return
 playback.pause();voice.pause();for(let b of [...controls.children,...compare.children])b.disabled=true
 miss=needsHelp;solved(word,needsHelp?'We’ll practice this more often.':'Practice complete!')
 }
 update();$('note').textContent='Self-check only. The game checks recording volume, not pronunciation. Audio stays in this tab and clears on the next word. You can also listen and repeat without a microphone.'
}
function alternatives(activity,key){
 const history=journey.state().history
 if(history[activity+':'+key]?.miss)return 1
 return (journey.state().activities[activity]||0)>=8?3:2
}
const play={lab,race,build,asteroid,memory,read}
$('title').textContent=document.title=titles[mode]
$('restart').onclick=()=>{pace=0;start()}
onhashchange=()=>location.reload()
window.addEventListener('pagehide',()=>{revision++;cleanup();voice.pause()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
wallet();start()
