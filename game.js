let english=false
try{english=localStorage.getItem('kro.language')==='en'}catch{}
const tr=(nb,en)=>english?en:nb
const playerName=n=>english?n.replace(/^Spiller ([1-6])$/,'Player $1'):n
function logText(text){
 if(!english)return esc(text)
 return esc(text).replace(/^Bomkast$/,'Bust').replace(/^Sikret /,'Banked ').replace(/^Kast videre$/,'Roll again').replace(/ poeng tapt$/,' points lost').replace(/ poeng$/,' points').replace(/[\u00a0\u202f]/g,',')
}
const $=s=>document.querySelector(s), view=$('#view'), dlg=$('dialog'), fmt=n=>n.toLocaleString(tr('nb-NO','en-US')), esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const paths={
Spill:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2 M8 8h.2m7.8 0h.2M12 12h.2M8 16h.2m7.8 0h.2',
Regler:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
Historikk:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
Oppsett:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M7 4h4v4H7zM14 10h4v4h-4zM7 16h4v4H7z',
undo:'M3 10h12a6 6 0 0 1 0 12h-4M9 4l-6 6 6 6',cup:'M6 3h12v6a6 6 0 1 1-12 0zM6 5H2q0 7 6 7m10-7h4q0 7-6 7M12 16v5M7 21h10',
del:'M9 5h13v14H9l-7-7zM12 9l6 6m0-6-6 6',joker:'M3 3q0 5 2 10l7 8 7-8 2-10-6 5H9zM7 11l3 2m7-2-3 2',x:'M6 6l12 12M18 6 6 18',tick:'M3 12l6 6L21 5'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[k]+'"/></svg>'}
function shield(i){return '<svg viewBox="0 0 32 36" fill="#efd094"><path stroke="#efcd83" stroke-width="1.5" fill="'+['#963e32','#325686','#356844','#714672','#865a28','#396b74'][i]+'" d="M2 4L16 1l14 3v13Q29 28 16 35 3 28 2 17Z"/><path d="M4 6L16 3l12 3v10Q27 26 16 32 5 26 4 16Z" fill="none" stroke="#efcc8644"/><path d="'+['M16 6q6 6 1 12c5-12 13-4 6 2q1-5-4-1l2 2h-4l2 4-3 3-3-3 2-4h-4l2-2q-5-4-4 1c-7-6 1-14 6-2Q10 12 16 6','M16 6l2 8 8 2-8 2-2 9-2-9-8-2 8-2zM9 9l7 4 7-4-4 7 4 7-7-4-7 4 4-7z','M16 6l9 11-9 10-9-10Z','M20 7a10 10 0 1 0 5 16A10 10 0 0 1 20 7','M7 10l5 5 4-7 4 7 5-5-3 12H10Z','M13 7h6v6h6v5h-6v9h-6v-9H7v-5h6Z'][i]+'"/></svg>'}
function fresh(names=['Spiller 1','Spiller 2'],goal=4000,kcd=false){return {names,goal,kcd,scores:names.map(()=>0),p:0,turn:0,left:6,dice:[],log:[],won:false}}
let g=fresh(),historyStack=[],page=0,draft
try{let data=JSON.parse(localStorage.kro2);if(data){g=data.g;historyStack=data.historyStack}}catch{}
function save(){try{localStorage.kro2=JSON.stringify({g,historyStack})}catch{}}
function snapshot(){historyStack.push(JSON.parse(JSON.stringify(g)));if(historyStack.length>40)historyStack.shift()}
function score(d){
 if(!d.length)return 0
 let wild=d.filter(x=>!x).length,a=d.filter(Boolean),unique=new Set(a)
 if(!a.length)return -1
 let best=-1
 for(let [run,val] of [['123456',1500],['23456',750],['12345',500]]){
 let r=a.slice(),need=0
 for(let n of run){let idx=r.indexOf(+n);if(idx<0)need++;else r.splice(idx,1)}
 if(need===wild&&r.every(n=>n===1||n===5))best=Math.max(best,val+r.reduce((s,n)=>s+(n===1?100:50),0))
 }
 function groups(nums,w,sum){
 if(!nums.length){if(!w)best=Math.max(best,sum);return}
 let [n,...rest]=nums,count=a.filter(x=>x===n).length
 for(let j=0;j<=w;j++){
 let k=count+j
 if(k>=3)groups(rest,w-j,sum+(n===1?1000:n*100)*2**(k-3))
 else if(!j&&(n===1||n===5))groups(rest,w,sum+k*(n===1?100:50))
 }}
 groups([...unique],wild,0);return best
}
const btn=(action,label,cls='',disabled=false)=>'<button type="button" data-do="'+action+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
function die(n,remove){return '<button aria-label="'+(remove==null?tr("Legg til ","Add "):tr("Fjern ","Remove "))+(n||'joker')+'" data-do="'+(remove==null?'d'+n:'r'+remove)+'" class="die '+(n===1?'one':'')+'" '+(remove==null&&g.dice.length>=g.left?'disabled':'')+'>'+(n?[...['','5','19','159','1379','13579','134679'][n]].map(k=>'<i style="grid-area:'+(Math.ceil(k/3))+'/'+((k-1)%3+1)+'"></i>').join(''):icon('joker'))+'</button>'}
function play(){
let v=score(g.dice),total=g.turn+Math.max(v,0),name=esc(playerName(g.names[g.p])),valid=v>0
return '<div class="row meta">'+btn('tab3',icon('Spill')+(g.kcd?tr("KCD2-terninger","KCD2 dice"):tr("Vanlige terninger","Standard dice"))+' ▾')+btn('tab3',icon('cup')+tr("Først til ","First to ")+fmt(g.goal))+'</div><div class="players">'+g.names.map((n,i)=>'<div class="player '+(i===g.p?'current':'')+'"><div class="name">'+shield(i)+'<span>'+esc(playerName(n))+'</span></div><div class="score">'+fmt(g.scores[i])+'</div><div class="bar"><div style="width:'+Math.min(100,100*g.scores[i]/g.goal)+'%"></div></div></div>').join('')+'</div>'+
(g.won?'<h2>'+name+tr(" vant!"," wins!")+'</h2>'+btn('again',tr("Spill igjen","Play again"),'btn primary')+btn('undo',tr("Angre siste tur","Undo last turn"),'text'):
'<div class="turn"><div class="orn label">'+name+tr(" sin tur","’s turn")+'</div><div class="total" aria-live="polite">'+fmt(total)+'</div><div class="muted">'+(g.dice.length?(valid?fmt(g.turn)+tr(" fra før + "," so far + ")+fmt(v)+tr(" i kastet"," this roll"):tr("Velg en gyldig kombinasjon","Select a scoring combination")):tr("Poeng denne turen","Points this turn"))+'</div></div>'+
'<div class="tray"><div class="row"><b>'+tr("Valgte terninger","Selected dice")+'</b>'+btn('back',icon('del')+' '+tr("Slett","Delete"),'text',!g.dice.length)+'</div><div class="slots">'+Array.from({length:6},(_,i)=>g.dice[i]!=null?die(g.dice[i],i):'<div class="slot '+(i>=g.left?'off':'')+'">·</div>').join('')+'</div></div><div class="muted">'+tr("Trykk på terningene du vil beholde","Tap the dice you want to keep")+'</div><div class="keypad">'+[1,2,3,4,5,6].map(n=>die(n)).join('')+'</div>'+(g.kcd?btn('d0',icon('joker')+' '+tr("Legg til joker","Add joker"),'text',g.dice.length>=g.left):'')+
'<div class="actions">'+btn('next',tr("Kast videre","Roll again")+(valid?' ('+(g.left-g.dice.length||6)+')':''),'btn',!valid)+btn('bank',icon('tick')+' '+tr("Sikre poeng","Bank points"),'btn primary',!valid)+'</div><div class="row below">'+btn('undo',icon('undo')+' '+tr("Angre","Undo"),'text',!historyStack.length&&!g.dice.length)+btn('bust',icon('x')+' '+tr("Bomkast","Bust"),'text danger')+'</div>')
}
function rules(){return `<h2>${tr("Spilleregler","How to play")}</h2><article><p>${tr("Kast seks terninger. Den første som sikrer minst ","Roll six dice. The first player to bank at least ")}${fmt(g.goal)}${tr(" poeng, vinner."," points wins.")}</p>
<h3>${tr("Slik spiller du","Your turn")}</h3><ol><li>${tr("Trykk på de terningene du vil legge til side. Minst én må gi poeng. Trykk på en valgt terning for å fjerne den.","Tap the dice you want to set aside. You must keep at least one scoring die. Tap a selected die to remove it.")}</li><li>${tr("Velg ","Choose ")}<b>${tr("Sikre poeng","Bank points")}</b>${tr(" for å avslutte turen, eller "," to end your turn, or ")}<b>${tr("Kast videre","Roll again")}</b>${tr(" og kast resten. Har du brukt alle seks, får du kaste alle på nytt."," to roll the remaining dice. If all six dice score and you keep them all, roll all six again.")}</li><li>${tr("Gir ingen terninger poeng, trykker du ","If none of the dice score, tap ")}<b>${tr("Bomkast","Bust")}</b>${tr(". Da mister du alle poengene fra denne turen.",". You lose all unbanked points from this turn.")}</li></ol>
<h3>${tr("Enkeltterninger og rekker","Singles and straights")}</h3><table><tr><td>${tr("Én ener","Single 1")}</td><td>100</td></tr><tr><td>${tr("Én femmer","Single 5")}</td><td>50</td></tr><tr><td>1 · 2 · 3 · 4 · 5</td><td>500</td></tr><tr><td>2 · 3 · 4 · 5 · 6</td><td>750</td></tr><tr><td>1 · 2 · 3 · 4 · 5 · 6</td><td>${tr("1 500","1,500")}</td></tr></table>
<h3>${tr("Like terninger","Matching dice")}</h3><table><tr><th>${tr("Øyne","Face")}</th><th>${tr("3 like","3 dice")}</th><th>${tr("4 like","4 dice")}</th><th>${tr("5 like","5 dice")}</th><th>${tr("6 like","6 dice")}</th></tr>${[1,2,3,4,5,6].map(n=>'<tr><td>'+n+'</td>'+[3,4,5,6].map(k=>'<td>'+fmt(score(Array(k).fill(n)))+'</td>').join('')+'</tr>').join('')}</table>
<h3>${tr("Hva kan kombineres?","Combining dice")}</h3><p>${tr("Alle terningene i en kombinasjon må komme fra samme kast. Tre firere og en femmer gir 450 poeng. Tre par gir ingen egen bonus.","All dice in a combination must come from the same roll. Three 4s and a 5 score 450 points. Three pairs earn no extra bonus.")}</p>
<h3>${tr("KCD2-terninger","KCD2 dice")}</h3><p>${tr("På en vektet terning teller du øynene som vanlig. Bruk jokerknappen for djevelhodet på Devil’s Head. Det kan fylle en plass i en rekke eller gruppe, for eksempel gir to seksere og en joker 600. En joker alene gir ingen poeng. Andre symboler føres som tallet de erstatter.","Score weighted dice by their face value. Use Add joker for the devil symbol on the Devil’s Head die. It can complete a straight or a set. For example, two 6s and a joker score 600. A joker alone scores nothing. Enter other symbols as the number they replace.")}</p><p>${tr("Begge oppsett bruker grunnreglene uten merker (badges).","Both modes use the basic rules without badges.")}</p><p class="muted">${tr("Uoffisiell poengteller for ","Unofficial scorekeeper for ")}Kingdom Come: Deliverance II. <a href="https://www.gamesradar.com/games/action-rpg/kingdom-come-deliverance-2-dice-how-to-play/" target="_blank" rel="noopener">${tr("Poengtabell hos GamesRadar+","Scoring guide on GamesRadar+")}</a></p></article>`}
function logPage(){return '<h2>'+tr("Historikk","History")+'</h2><article>'+([...g.log].reverse().map(l=>'<div class="log"><div class="row"><strong>'+esc(playerName(g.names[l.p]))+'</strong><b>'+logText(l.result)+'</b></div><small>'+logText(l.detail)+'</small></div>').join('')||'<p>'+tr("Her ser du kastene etter hvert som dere spiller.","Your rolls will appear here as you play.")+'</p>')+'</article>'+btn('undo',icon('undo')+' '+tr("Angre siste handling","Undo last action"),'text',!historyStack.length&&!g.dice.length)}
function setup(){return '<h2>'+tr("Spilloppsett","Game setup")+'</h2><article><h3>'+tr("Terninger","Dice")+'</h3><div class="tabs">'+[tr("Vanlige","Standard"),'KCD2'].map((x,i)=>btn('mode'+i,(i===+draft.kcd?'✓ ':'')+x,i===+draft.kcd?'active':'')).join('')+'</div><p class="muted" style="margin-top:8px">'+(draft.kcd?tr("Seks fysiske terninger med mulighet for joker (Devil’s Head).","Six physical dice with an optional Devil’s Head joker."):tr("Seks vanlige terninger med øyne fra 1 til 6. Begge oppsett følger KCD2-reglene.","Six standard dice numbered 1 to 6. Both modes use KCD2 scoring."))+'</p><h3>'+tr("Spillere","Players")+'</h3>'+draft.names.map((n,i)=>'<div class="row">'+shield(i)+'<input aria-label="'+tr("Spiller ","Player ")+(i+1)+'" maxlength="16" data-i="'+i+'" placeholder="'+tr("Spiller ","Player ")+(i+1)+'" value="'+esc(playerName(n))+'">'+(draft.names.length>2?btn('rm'+i,tr("Fjern","Remove"),'text'):'')+'</div>').join('')+btn('add','＋ '+tr("Legg til spiller","Add player"),'text',draft.names.length>=6)+'<h3>'+tr("Poengmål","Target score")+'</h3><input aria-label="'+tr("Poengmål","Target score")+'" id="goal" type="number" min="50" max="999999" inputmode="numeric" value="'+esc(String(draft.goal))+'"><p class="muted">'+tr("Du kan bytte terninger og endre navn underveis. Endrer du antall spillere, starter dere på nytt.","You can switch dice or rename players mid-game. Changing the player count starts a new game.")+'</p>'+btn('apply',tr("Lagre oppsett","Save settings"),'btn primary')+btn('restart',tr("Start nytt spill","New game"),'text')+'</article>'}
function render(){
 document.documentElement.lang=tr('nb','en')
 document.title=tr('Terningkroen','Dice Tavern')+' · KCD2'
 $('h1').textContent=tr('Terningkroen','Dice Tavern')
 const toggle=$('#language')
 toggle.setAttribute('aria-label',tr('Språk','Language'))
 toggle.innerHTML=['nb','en'].map((lang,i)=>'<button lang="'+lang+'" data-do="lang-'+lang+'" aria-label="'+['Norsk','English'][i]+'" aria-pressed="'+(i===+english)+'">'+['NO','EN'][i]+'</button>').join('')
 view.innerHTML=[play,rules,logPage,setup][page]()
 $('nav').innerHTML=Object.keys(paths).slice(0,4).map((k,i)=>btn('tab'+i,icon(k)+tr(k,['Play','Rules','History','Setup'][i]),page===i?'active':'')).join('')
 save()
}
function go(i){page=i;if(i===3)draft=JSON.parse(JSON.stringify(g));render();scrollTo(0,0)}
function confirmAction(msg,label,fn){dlg.innerHTML='<p>'+msg+'</p><div class="actions">'+btn('cancel',tr("Avbryt","Cancel"),'btn')+btn('ok',label,'btn primary')+'</div>';dlg.querySelector('[data-do=cancel]').onclick=()=>dlg.close();dlg.querySelector('[data-do=ok]').onclick=()=>{dlg.close();fn()};dlg.showModal()}
function end(a){
 snapshot();let v=score(g.dice),total=g.turn+Math.max(v,0),p=g.p,bust=a==='bust'
 const points=n=>n.toLocaleString('nb-NO')
 g.log.push({p,result:bust?'Bomkast':a==='bank'?'Sikret '+points(total):'Kast videre',detail:bust?points(g.turn)+' poeng tapt':g.dice.map(x=>x||'Joker').join(' · ')+'  →  '+points(v)+' poeng'})
 if(a==='next'){g.turn=total;g.left=g.left-g.dice.length||6}
 else{if(!bust)g.scores[p]+=total;g.won=g.scores[p]>=g.goal;if(!g.won)g.p=(p+1)%g.names.length;g.turn=0;g.left=6}
 g.dice=[];render()
}
view.oninput=e=>{let t=e.target;if(t.id==='goal'){t.setCustomValidity('');draft.goal=t.value}else draft.names[t.dataset.i]=t.value}
document.onclick=e=>{
 let a=e.target.closest('button')?.dataset.do;if(!a||dlg.contains(e.target))return
 if(a.startsWith('lang-')){
  english=a==='lang-en'
  try{localStorage.setItem('kro.language',tr('nb','en'))}catch{}
  return render()
 }
 let n=+a.slice(-1)
 if(a.startsWith('tab'))return go(n)
 if(a==='undo'){if(g.dice.length)g.dice.pop();else if(historyStack.length)g=historyStack.pop();return go(0)}
 if(a==='bust')return confirmAction(tr("Bomkast? Dere går videre til neste spiller. Du mister ","Bust? The next player takes over. You lose ")+fmt(g.turn)+tr(" poeng fra turen."," points from this turn."),tr("Bomkast","Bust"),()=>end(a))
 if(a==='bank'||a==='next')return end(a)
 if(a==='again'){snapshot();g=fresh(g.names,g.goal,g.kcd);return go(0)}
 if(a==='restart'||a==='apply'){
 let goal=+draft.goal;if(!Number.isInteger(goal)||goal<50||goal>999999){$('#goal').setCustomValidity(tr("Velg mellom 50 og 999 999 poeng.","Choose a score between 50 and 999,999."));$('#goal').reportValidity();return}
 let names=draft.names.map((x,i)=>x.trim()||'Spiller '+(i+1))
 let restart=()=>{snapshot();g=fresh(names,goal,draft.kcd);go(0)}
 if(a==='restart'||names.length!==g.names.length||goal<=Math.max(...g.scores)&&goal!==g.goal){
 if(g.log.length||g.dice.length)return confirmAction(tr("Starte et nytt spill med dette oppsettet? Stillingen nullstilles.","Start a new game with these settings? All scores will reset."),tr("Start på nytt","Start over"),restart)
 return restart()}
 snapshot();Object.assign(g,{names,goal,kcd:draft.kcd});if(!g.kcd)g.dice=g.dice.filter(Boolean);return go(0)}
 if(a.startsWith('mode'))draft.kcd=!!n
 if(a==='add')draft.names.push('')
 if(a.startsWith('rm'))draft.names.splice(n,1)
 if(/^d\d$/.test(a)&&g.dice.length<g.left)g.dice.push(n)
 if(/^r\d$/.test(a))g.dice.splice(n,1)
 if(a==='back')g.dice.pop()
 render()
}
render()
