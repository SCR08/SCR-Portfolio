import {marks} from './Insignia'
import React,{useState} from 'react'

export const IconWorld=React.createContext(0)
const themes=[
 {},
 {brand:'creed',helm:'hood',book:'codex',letter:'scroll',quill:'feather',code:'blade',crest:'lily',chapter:'blade'},
 {brand:'wolf',helm:'fire',book:'bestiary',lyre:'lute',letter:'scroll',quill:'flask',code:'twin',crest:'eclipse',chapter:'fire'}
]
const drawings={
  ...marks,
  wheel:<><circle cx="40" cy="40" r="22"/><circle cx="40" cy="40" r="17"/><circle cx="40" cy="40" r="4"/><path d="M19 32 2 25l6 11 10 3m-9 0 4 7 6 1m42-15 17-7-6 11-10 3m9 0-4 7-6 1"/>{Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+' 40 40)'} d="M40 36V23"/>)}</>,
  helm:<><path d="M20 43V29a20 20 0 0140 0v14l-4 15-16 11-16-11zM20 32l20 5 20-5 5 7-25 7-25-7zM40 9v27m0 10v23M25 57l-6 8 21 9 21-9-6-8M30 48l1 8m4-6 1 9m14-11-1 8m-4-6-1 9M25 28q2-10 10-13"/></>,
  book:<><path d="M40 26Q26 14 10 19v39q16-5 30 5 14-10 30-5V19q-16-5-30 7v37M9 25H5v38l35 5 35-5V25h-5M40 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>{[29,35,41,47].map(y=><path key={y} d={'M16 '+y+'q9-2 18 3m12 0q9-5 18-3'}/>)}</>,
  lyre:<><path d="M31 64Q7 53 17 25q4-12 13-12-14 10-7 28 4 12 17 12t17-12q7-18-7-28 9 0 13 12 10 28-14 39l6 5H25zM23 25h34M21 29h38M40 5l3 7 6 2-6 2-3 7-3-7-6-2 6-2z"/>{[28,34,40,46,52].map(x=><path key={x} d={'M'+x+' 29V'+(53-Math.abs(40-x)*.4)}/>)}</>,
  sun:<><circle cx="40" cy="40" r="15"/>{Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 40 40)'} d="M40 18V6"/>)}</>,
  moon:<path d="M49 10A31 31 0 1070 51 28 28 0 0149 10ZM58 19l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>,
  letter:<path d="M8 19h64v43H8zM8 19l32 25 32-25M8 62l22-26m42 26L50 36"/>,
  quill:<path d="M10 71L58 22M24 57Q20 16 70 9q-1 13-7 23l-14 3 10 3Q45 54 24 57ZM36 67h35"/>,
  code:<path d="M27 20L6 40l21 20m26-40 21 20-21 20M47 10L33 70"/>,
  crest:<path d="M40 8q14 10 27 10 0 41-27 54Q13 59 13 18 26 18 40 8zm0 13 5 14 13 5-13 5-5 14-5-14-13-5 13-5z"/>
}
export function Mark({name, literal=false}){
 const theme=React.useContext(IconWorld)
 const icon=literal?name:(themes[theme][name]||name)
 if(!drawings[icon])return null
 const layers=!literal && theme!==0 && themes[1][name]!==themes[2][name]
 return <svg data-mark={icon} aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    {layers?[1,2].map(i=><g key={i} className="symbol-layer" opacity={i===theme?1:0}>
      {drawings[themes[i][name]||name]}
    </g>):drawings[icon]}
  </svg>
}

const rings=['Outer','Middle','Inner']
function Compass(){
 const [angles,set]=useState([5,2,7])
 const solved=angles.every(n=>n%8===0)
 return <div className="relic compass">
   <div className="dial" aria-hidden="true">
     <svg viewBox="0 0 300 300" fill="none" stroke="currentColor">
       {angles.map((angle,i)=>{
         const r=134-i*36
         return <g key={r} style={{transform:'rotate('+angle*45+'deg)'}}>
           <circle cx="150" cy="150" r={r}/><circle cx="150" cy="150" r={r-6}/>
           {Array.from({length:32},(_,k)=><path key={k} transform={'rotate('+k*11.25+' 150 150)'} d={'M150 '+(150-r)+'v'+(k%4?6:13)}/>)}
           <path fill="currentColor" d={'M150 '+(150-r)+'l-10 23 10 -5 10 5z'}/>
         </g>
       })}
       <path d="M150 112l7 31 31 7-31 7-7 31-7-31-31-7 31-7z"/>
       <path d="M150 112v76m-38-38h76M144 3l6 9 6-9z" fill="currentColor"/>
     </svg>
   </div>
   <div><small>Florence · 1490</small><h3>The cartographer’s compass</h3>
   <p>Turn the three rings until all their arrows point north.</p>
   <div className="keys">{rings.map((s,i)=><button key={s} disabled={solved} onClick={()=>set(a=>a.map((v,k)=>v+(k===i?1:0)))}>{s} ↻</button>)}</div>
   <div role="status" className={solved?"confirmed":""}>{solved?'True north. The route to Florence is clear.':angles.map((v,i)=>rings[i]+' '+['N','NE','E','SE','S','SW','W','NW'][v%8]).join(' · ')}</div>
   <button className="reset" onClick={()=>set([2,5,3].map(n=>n+Math.floor(Math.random()*3)))}>New alignment</button></div>
 </div>
}

const clues={moon:'When night falls',crest:'the guard takes watch',sun:'dawn breaks',quill:'the scribe writes'}
function Seals(){
 const [order,shuffle]=useState(['moon','crest','sun','quill'])
 const [step,advance]=useState(0)
 const [miss,wrong]=useState(false)
 const won=step===4
 function press(name){
   const match=name===order[step]
   wrong(!match)
   advance(match?step+1:0)
 }
 return <div className="relic seals"><div>
   <small>The northern gate</small><h3>Four seals</h3>
   <p>Read the inscription and press the seals in order.</p>
   <blockquote>{order.map((s,i)=><span key={s} className={i<step?'read':''}>{clues[s]}</span>)}</blockquote>
   <div role="status" className={won?"confirmed":""}>{won?'The gate opens. Welcome to the Keep.':miss?'The seals reset. Start with the first line.':step+' of 4 seals unlocked'}</div>
   <button className="reset" onClick={()=>{shuffle(([a,b,c,d])=>[c,d,b,a]);advance(0);wrong(false)}}>New inscription</button>
 </div>
 <div className="keys">{['sun','quill','moon','crest'].map(s=><button key={s} disabled={won} className={order.indexOf(s)<step?'unlocked':''} onClick={()=>press(s)}><Mark name={s} literal/>{s}</button>)}</div>
 </div>
}
export function Artifact({theme}){
 return theme===1?<Compass/>:<Seals/>
}
