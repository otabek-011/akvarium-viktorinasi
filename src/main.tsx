import {useState, type CSSProperties} from 'react'
import {createRoot} from 'react-dom/client'
import {banks, type Question} from './questions'
import {challengeQuestions} from './challengeQuestions'
import './style.css'

const fishCount=36
const defaultNames=['Marvarid','Marjon']
const palette=['#ffbd69','#f19beb','#8cebd7','#85cfff','#ff897c','#c7a7ff']
type Team=0|1
type Fish={id:number; question:Question; instruction:string; owner:Team|null; route:CSSProperties}
type Answer={choice:string; correct:boolean}
const otherTeam=(team:Team):Team=>team===0?1:0

function shuffled<T>(values:readonly T[]):T[]{
 const copy=[...values]
 for(let i=copy.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}

function newFish():Fish[]{
 const sentence=(question:Question)=>({question,instruction:'Gapni to‘ldir.'})
 const deck=shuffled([
   ...shuffled(challengeQuestions).slice(0,24).map(sentence),
   ...shuffled(banks[2].slice(-72)).slice(0,8).map(sentence),
   ...shuffled(banks[1].slice(72)).slice(0,4).map(question=>({
     question,instruction:'So‘zning tarjimasini top.',
   })),
 ])
 const cells=Array.from({length:fishCount},(_,index)=>index)
 const waypoints=Array.from({length:4},()=>shuffled(cells))
 return deck.map(({question,instruction},id)=>{
   const route:Record<string,string>={'--duration':(46+Math.random()*18)+'s'}
   waypoints.forEach((cells,point)=>{
     const cell=cells[id]
     route['--x'+point]=(2+(cell%6)*16+Math.random()*2)+'%'
     route['--y'+point]=(1+Math.floor(cell/6)*16+Math.random()*2)+'%'
   })
   return {id,instruction,owner:null,route,
     question:{...question,choices:shuffled(question.choices)}}
 })
}

function readNames(){
 try{
   const saved:unknown=JSON.parse(localStorage.getItem('aquarium-teams')??'null')
   if(Array.isArray(saved)&&saved.length===2&&saved.every(name=>typeof name==='string'&&name.trim()))return saved as string[]
 }catch{}
 return defaultNames
}

function FishShape({id}:{id:number}){
 return <span aria-hidden="true" className={'fish-shape '+(id%2?'reverse':'')} style={{'--fish-color':palette[id%palette.length]} as CSSProperties}>
   <span className="tail"/><span className="fin"/><span className="fish-body"><span className="eye"/></span>
 </span>
}

function App(){
 const [names,setNames]=useState(readNames)
 const [draft,setDraft]=useState(names)
 const [fish,setFish]=useState(newFish)
 const [team,setTeam]=useState<Team>(0)
 const [selected,setSelected]=useState<number|null>(null)
 const [answer,setAnswer]=useState<Answer|null>(null)
 const [panel,setPanel]=useState<'settings'|'restart'|null>(null)
 const [showResults,setShowResults]=useState(true)
 const [showPicker,setShowPicker]=useState(false)
 const caught=[fish.filter(item=>item.owner===0),fish.filter(item=>item.owner===1)]
 const swimming=fish.filter(item=>item.owner===null)
 const remaining=swimming.length
 const current=selected===null?null:fish[selected]
 const winningTeam=caught[0].length>caught[1].length?0:1
 const result=caught[0].length===caught[1].length?'Durang!':names[winningTeam]+' g‘olib!'
 const status=remaining===0?result:names[team]+' navbati'

 function submit(choice:string){
   if(!current||answer)return
   const correct=choice===current.question.correct
   setAnswer({choice,correct})
   if(correct){
     setFish(items=>items.map(item=>item.id===current.id?{...item,owner:team}:item))
   }
 }

 function nextTurn(){
   setSelected(null)
   setAnswer(null)
   setTeam(otherTeam(team))
 }

 function restart(){
   setFish(newFish())
   setTeam(0)
   setSelected(null)
   setAnswer(null)
   setPanel(null)
   setShowResults(true)
 }

 function saveNames(){
   const next=draft.map((name,index)=>name.trim()||defaultNames[index])
   setNames(next)
   try{localStorage.setItem('aquarium-teams',JSON.stringify(next))}catch{}
   setPanel(null)
 }

 return <main>
  <header className="top"><a className="brand" href="#game"><span>≈</span> English Club</a>
   <div className="tools">
    <button onClick={()=>{setDraft(names);setPanel('settings')}}>⚙ Sozlamalar</button>
    <button onClick={()=>remaining===fishCount||remaining===0?restart():setPanel('restart')}>↻ Yangi o‘yin</button>
   </div>
  </header>
  <section className="intro" id="game"><h1>Akvarium viktorinasi</h1><p>Baliqni tanla. To‘g‘ri javob bersang, baliq jamoangga o‘tadi.</p></section>
  <div className="board">
   {remaining>0&&<div className="picker-controls">
    <button className="picker-toggle" aria-expanded={showPicker} aria-controls="fish-picker" onClick={()=>setShowPicker(open=>!open)}>
     {showPicker?'Raqamlar ro‘yxatini yopish':'Baliqni raqamidan tanlash'}
    </button>
    <div className="fish-picker" id="fish-picker" hidden={!showPicker} role="group" aria-label="Baliqlar ro‘yxati">
     {swimming.map(({id})=><button key={id} aria-label={(id+1)+'-baliqni tanlash'} onClick={()=>setSelected(id)}>{id+1}</button>)}
    </div>
   </div>}
   <section className={'aquarium'+(current||panel?' paused':'')} aria-label="Umumiy akvarium">
    <div className="tank-top"><span className="turn" style={{'--team-color':team===0?'#98f2e1':'#ffc0aa'} as CSSProperties}><i/>{status}</span><span className="remaining">{remaining} / {fishCount} baliq</span></div>
    <div className="water-light" aria-hidden="true"/>
    <div className="fish-layer">
     {swimming.map(({id,route})=><button key={id} className="swimmer" aria-label={(id+1)+'-baliq'} onClick={()=>setSelected(id)}
      style={route}>
       <FishShape id={id}/><span className="fish-number">{id+1}</span>
     </button>)}
    </div>
    <div className="seabed" aria-hidden="true"><span>❋</span><span>❋</span><span>❋</span></div>
   </section>
   <div className="teams">
    {caught.map((items,index)=><section className={'team team-'+index} key={index} aria-label={names[index]+' akvariumi'}>
     <div className="team-header"><h2>{names[index]}</h2><strong>{items.length} baliq</strong></div>
     <div className="team-water">{items.length?items.map(({id})=><FishShape key={id} id={id}/>):<span>Hali baliq yo‘q</span>}</div>
    </section>)}
   </div>
  </div>

  {current&&<div className="overlay"><section className="modal" role="dialog" aria-modal="true" aria-labelledby="question-title">
   <div className="modal-top"><span>{names[team]} · {current.id+1}-baliq</span>{!answer&&<button className="close" onClick={()=>setSelected(null)} aria-label="Savolni yopish">×</button>}</div>
   <h2 id="question-title">{current.instruction}</h2>
   <div className="question" lang="en">{current.question.prompt}</div>
   <div className="answers">{current.question.choices.map(choice=><button key={choice} disabled={!!answer} className={answer?(choice===current.question.correct?'correct':choice===answer.choice?'wrong':''):''} onClick={()=>submit(choice)}>{choice}</button>)}</div>
   {answer&&<div className="feedback"><p role="status">{answer.correct?'To‘g‘ri! Baliq '+names[team]+' jamoasiga o‘tdi.':'Xato. Baliq yana suzishda davom etadi.'}</p><button className="primary" onClick={nextTurn}>{remaining===0?'Natija':'Keyingi navbat →'}</button></div>}
  </section></div>}

  {!current&&panel&&<div className="overlay"><section className="modal" role="dialog" aria-modal="true" aria-labelledby="panel-title">
   <div className="modal-top"><h2 id="panel-title">{panel==='settings'?'Jamoalar':'Yangi o‘yin'}</h2><button className="close" onClick={()=>setPanel(null)} aria-label="Yopish">×</button></div>
   {panel==='settings'?<form onSubmit={event=>{event.preventDefault();saveNames()}}>
    {draft.map((name,index)=><label key={index}>{index+1}-jamoa nomi<input autoFocus={index===0} maxLength={24} value={name} onChange={event=>{const value=event.target.value;setDraft(previous=>previous.map((old,i)=>i===index?value:old))}}/></label>)}
    <button className="primary">Saqlash</button>
   </form>:<><p>Yangi o‘yinda ikkala jamoaning hisobi noldan boshlanadi.</p><button className="primary" onClick={restart}>Boshlash</button></>}
  </section></div>}

  {remaining===0&&showResults&&!panel&&!current&&<div className="overlay"><section className="modal results" role="dialog" aria-modal="true" aria-labelledby="result-title">
   <div className="modal-top"><span>O‘yin tugadi</span><button className="close" aria-label="Yopish" onClick={()=>setShowResults(false)}>×</button></div>
   <h2 id="result-title">{result}</h2>
   <p>{names[0]} · {caught[0].length} &nbsp; | &nbsp; {names[1]} · {caught[1].length}</p>
   <button className="primary" onClick={restart}>Yana o‘ynash</button>
  </section></div>}
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
