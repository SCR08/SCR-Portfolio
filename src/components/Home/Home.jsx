import {tabIcon} from './Insignia'
import {Artifact,Mark,IconWorld} from './Artifacts'
import Diagram from './Diagram'
import React, {useEffect, useRef, useState} from 'react'
import helmet from '../../assets/Helmet.png'
import florence from '../../assets/scene0.webp'
import keep from '../../assets/scene1.webp'
import ProjectGallery from './ProjectGallery'
import '../Work/work.css'

const worlds = [
  ['racing','Grand Prix','Off track','I build websites and React tools. After working on 80+ retail sites, I still check the fastest route from the homepage to a product.',helmet],
  ['firenze','Firenze','Journal','I design and build websites in English and Spanish. I’ve worked on 80+ retail sites and built tools to make the next redesign easier.',florence],
  ['keep','The Keep','Lore','I help people find their way through complex websites. I’ve helped rebuild 80+ retail sites and designed forms that follow up with customers.',keep]
]
const mode=React.createContext(null)
function initialMode(){
  const url=new URL(window.location.href)
  const requested=worlds.findIndex(w=>w[0]===url.searchParams.get('theme'))
  if(requested>=0)return requested
  try{
    const saved=localStorage.getItem('scr08-world')
    if(saved==='keep'||saved==='firenze')return saved==='keep'?2:1
  }catch{}
  return window.matchMedia('(prefers-color-scheme: dark)').matches?2:1
}
export function World({children}){
  const [theme,setTheme]=useState(initialMode)
  React.useLayoutEffect(()=>{
    document.documentElement.dataset.world=worlds[theme][0]
    document.querySelector('link[rel="icon"]').href=tabIcon(theme)
  },[theme])
  function change(next){
    setTheme(next)
    const url=new URL(window.location.href)
    url.searchParams.set('theme',worlds[next][0])
    window.history.replaceState(null,'',url)
    try{localStorage.setItem('scr08-world',worlds[next][0])}catch{}
  }
  return <mode.Provider value={{theme,change}}><IconWorld.Provider value={theme}>{children}</IconWorld.Provider></mode.Provider>
}
export function Switch(){
  const {theme,change}=React.useContext(mode)
  return <div className="switch" role="group" aria-label="Appearance">
    {[1,2].map(i=><button key={i} aria-pressed={theme===i} onClick={()=>change(i)}>
      <Mark name={i===1?'sun':'moon'}/>{worlds[i][1]}</button>)}
  </div>
}
export function Home(){
  const {theme}=React.useContext(mode)
  const [,,personal,story,art]=worlds[theme]
  const paths = [['work','Work'],['services','Services'],['my-work','Experience'],['about','About'],['personal',personal]]

  const [menu,open]=useState(false)
  const hero=useRef()
  const masthead=useRef()
  const menuButton=useRef()
  const navigation=useRef()
  useEffect(()=>{
    if(!menu)return
    const header=masthead.current
    const mobile=window.matchMedia('(max-width: 860px)')
    const closeMenu=()=>open(false)
    // On touch browsers a blur may have no relatedTarget even for a tap
    // inside the menu. Only dismiss when the new target is actually outside.
    const dismissOutside=event=>{
      if(!header.contains(event.target))closeMenu()
    }
    navigation.current.querySelector('a').focus({preventScroll:true})
    document.addEventListener('pointerdown',dismissOutside)
    document.addEventListener('focusin',dismissOutside)
    mobile.addEventListener('change',closeMenu)
    return ()=>{
      document.removeEventListener('pointerdown',dismissOutside)
      document.removeEventListener('focusin',dismissOutside)
      mobile.removeEventListener('change',closeMenu)
    }
  },[menu])
  useEffect(()=>{
    const el=hero.current
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    const scroll=()=>{
      const travel=motion.matches?0:Math.min(window.scrollY,el.offsetHeight)
      el.style.setProperty('--lift',travel*.21+'px')
      el.style.setProperty('--turn',travel*.012+'deg')
    }
    scroll()
    window.addEventListener('scroll',scroll)
    return ()=>window.removeEventListener('scroll',scroll)
  },[])
  return <div ref={hero} className="landing" id="home">
    <div className="scene"><img alt="" src={art}/></div>
    <header ref={masthead} className="masthead" onKeyDown={e=>{
      if(menu && e.key==='Escape'){open(false);menuButton.current.focus()}
    }}>
      <a href="#home" className="signature" aria-label="SCR08 home" onClick={()=>open(false)}><Mark name="brand"/>SCR<em>08</em></a>
      <nav id="main-nav" aria-label="Main" ref={navigation} className={menu?'opened':''}>
        {paths.map(([id,text])=><a key={id} href={'#'+id} onClick={()=>open(false)}>{text}</a>)}
        <Switch/>
      </nav>
      <a className="cta" href="#contact" onClick={()=>open(false)}>Get in touch <Mark name="arrow"/></a>
      <button type="button" ref={menuButton} aria-controls="main-nav" aria-expanded={menu}
        className="hamburger" onClick={()=>open(current=>!current)}>
        {menu?'Close':'Menu'} <span aria-hidden="true">{menu?'×':'+'}</span>
      </button>
    </header>
    <div className="letter">
      <div className="eyeline">Front-end developer &amp; UX designer</div>
      <h1>Sebastian <span>Cruz</span></h1>
      <p>{story}</p>
      <div className="primary"><a href="#work" className="cta">See case studies →</a><a href="#about">Meet me <Mark name="arrow"/></a></div>
    </div>
    <div className="choices"><a href="#personal" className="chapter"><Mark name="chapter"/>{['Behind the helmet','Inside the journal','Beyond the gates'][theme]} ↓</a>
      <Switch/>
    </div>
  </div>
}

export function Projects(){
  const {theme}=React.useContext(mode)
  return <ProjectGallery accordion={theme===1}/>
}

const services=[
 ['Planning & UX','I map what visitors need, sketch the paths through the site and test a Figma prototype before starting the build.'],
 ['Front-end development','I build responsive websites, WordPress themes and React tools with reusable components, keyboard support and clear handoff notes.'],
 ['CMS migration','I move content and rebuild templates, then check the pages on mobile and test speed, accessibility and search visibility.'],
 ['Forms & email','I connect forms to GoHighLevel and build HTML emails in English and Spanish. I test the signup on a phone and check what lands in the inbox.']
]
export function Services(){
  const {theme}=React.useContext(mode)
  const ref=useRef()
  const [active,set]=useState(0)
  useEffect(()=>{
    const nodes=[...ref.current.querySelectorAll('article')]
    const update=()=>{
      const top=window.innerHeight*.55
      let current=0
      nodes.forEach((n,i)=>{if(n.getBoundingClientRect().top<=top)current=i})
      set(current)
    }
    update()
    window.addEventListener('scroll',update)
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <section ref={ref} className="spread services" id="services">
    <div><small>{['Lap','Folio','Chapter'][theme]} 0{active+1} / 04</small><h2>Services</h2>
      <div className="progress"><i style={{width:(active+1)*25+'%'}}/></div>
      <a className="out" href="#contact">Discuss a project <Mark name="arrow"/></a><Diagram key={theme} active={active}/></div>
    <div>{services.map(([name,copy],i)=><article key={name} className={i===active?'active':''}><h3>{name}</h3><p>{copy}</p></article>)}</div>
  </section>
}

const interests=[
 ['Racing','I’ve loved racing since I was two. Scuderia Ferrari is my team. Ask me about drivers and I’ll start with Ayrton Senna, Fernando Alonso and Charles Leclerc.'],
 ['Games','Ezio’s trilogy in Assassin’s Creed got me looking up at the rooftops of Florence. That’s where the light theme here comes from. I love the Renaissance and the romance of medieval knighthood, even knowing how dark the reality was. My other worlds are The Witcher, Drakensang: The Dark Eye and Kingdom Come: Deliverance.'],
 ['Books','I’ll follow a clue through a Dan Brown thriller or a Sherlock Holmes mystery by Sir Arthur Conan Doyle. When I want to disappear into another world, I reach for The Lord of the Rings or Harry Potter.'],
 ['Music','Soft rock is home. I listen to rock from the ’50s all the way to today, but if I’m picking the music for a long drive, expect a lot of the ’80s and the 2000s.']
]
function Lights(){
  const [phase,set]=useState('Start race')
  const [time,result]=useState('')
  const start=useRef()
  const pending=phase==='Hold' || phase==='Get ready'
  useEffect(()=>{
    if(!pending)return
    const timer=setTimeout(()=>{
      if(phase==='Hold'){start.current=performance.now();set('Go!')}
      else set('Hold')
    },phase==='Hold'?1100+Math.random()*1900:1200)
    return ()=>clearTimeout(timer)
  },[phase,pending])
  function play(){
    if(pending)set('False start')
    else if(phase==='Go!'){result(Math.round(performance.now()-start.current)+' ms');set('Clean start')}
    else set('Get ready')
  }
  return <div className="arcade">
    <small>SCR 08 / Lights Out</small>
    <div className="signals">{[0,1,2,3,4].map(i=><i key={i} className={phase==='Hold'||(i<2&&phase==='Get ready')?'lit':''}/>)}</div>
    <strong role="status">{phase}{phase==='Clean start'?' · '+time:''}</strong>
    <p>Wait for all five lights to go dark, then launch.</p>
    <button className="cta" onClick={play}>{pending||phase==='Go!'?'Launch':phase==='Start race'?phase:'Try again'}</button>
  </div>
}
export function Personal(){
  const {theme}=React.useContext(mode)
  const [page,set]=useState(theme?1:0)
  return <section id="personal" className="spread">
    <h2>{worlds[theme][2]}</h2>
    <div className="shelf">{interests.map(([name],i)=><button key={name} aria-pressed={page===i} onClick={()=>set(i)}>
      <span><Mark name={['wheel','helm','book','lyre'][i]}/></span>{name}</button>)}</div>
    <p aria-live="polite"><span key={page} className="story-copy">{interests[page][1]}</span></p>
    {theme===0?<Lights/>:<Artifact theme={theme}/>}
  </section>
}
