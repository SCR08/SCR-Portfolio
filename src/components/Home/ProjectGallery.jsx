import studies from '../CaseStudy/studies.json'
import StudyLink from '../CaseStudy/StudyLink'
import React, {useRef, useState} from 'react'
import {projectsData, projectsNav} from '../Work/Data'
import {Mark} from './Artifacts'

function ProjectGallery({accordion}) {
  const [initial] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const project = projectsData.find(item => item.slug === params.get('project'))
    const category = project && project.category === params.get('filter') ? project.category : 'All'
    const list = projectsData.filter(item => category === 'All' || item.category === category)
    return { category, index: Math.max(0, list.indexOf(project)) }
  })
  const [filter, choose] = useState(initial.category)
  const [index, select] = useState(initial.index)
  const [expanded, expand] = useState(false)
  const items = projectsData.filter(p => filter === 'All' || filter === p.category)
  const project = items[index]
  const track = useRef(null)
  const gesture = useRef(null)
  const dragged = useRef(false)
  const zoom = useRef(null)
  const hoverPoint = useRef(null)

  function move(next, focus = false) {
    if (next < 0 || next >= items.length) return
    select(next)
    if (focus) track.current.children[next].focus({preventScroll:true})
  }

  function keyboard(event) {
    if(event.key === 'Escape' && expanded){
      expand(false)
      zoom.current.focus({preventScroll:true})
      return
    }
    const positions = {ArrowRight:index+1, ArrowLeft:index-1, Home:0, End:items.length-1}
    if (Object.hasOwn(positions, event.key)) {
      event.preventDefault()
      move(positions[event.key], event.target.parentElement === track.current)
    }
  }

  function start(event) {
    if (!event.isPrimary || event.button !== 0) return
    dragged.current = false
    gesture.current = {id:event.pointerId, x:event.clientX, y:event.clientY}
  }

  function hover(event) {
    if (!accordion || expanded || event.pointerType !== 'mouse' || event.buttons) return
    // Moving panels can generate pointer enters even if the mouse hasn't moved.
    const last = hoverPoint.current
    if (last && Math.hypot(event.clientX-last.x,event.clientY-last.y)<5) return
    const button = event.target.closest('button')
    if (!button) return
    hoverPoint.current = {x:event.clientX, y:event.clientY}
    const target = Number(button.dataset.index)
    if (target !== index) move(target)
  }

  function drag(event) {
    const origin = gesture.current
    if (!origin) return hover(event)
    if (origin.id !== event.pointerId) return
    const dx = event.clientX - origin.x
    if (!dragged.current) {
      if (Math.abs(dx)<8 || Math.abs(dx)<Math.abs(event.clientY-origin.y)) return
      dragged.current = true
      track.current.setPointerCapture(event.pointerId)
      track.current.classList.add('dragging')
    }
    // Resist overscroll without hijacking vertical page movement.
    const edge = dx>0 ? index===0 : index===items.length-1
    const limit = edge ? 38 : 110
    const travel = limit * Math.tanh(dx / (edge ? 115 : 155))
    track.current.style.setProperty('--drag', travel+'px')
  }

  function release(event) {
    const origin = gesture.current
    if (!origin || origin.id !== event.pointerId) return
    gesture.current = null
    track.current.classList.remove('dragging')
    track.current.style.removeProperty('--drag')
    if(event.type === 'pointerup' && dragged.current) {
      hoverPoint.current = {x:event.clientX, y:event.clientY}
      const dx = event.clientX-origin.x
      if(Math.abs(dx)>42) move(index-Math.sign(dx))
    }
  }

  return <section id="work" className="spread">
    <div className="catalog">
      <h2>Selected work</h2>
      <div role="group" aria-label="Project filters">{projectsNav.map(({name})=>
        <button key={name} aria-pressed={filter===name} onClick={()=>{
          if(filter!==name){ choose(name); select(0); expand(false) }
        }}>{name}</button>)}</div>
    </div>
    <div className="showcase" data-expanded={expanded} onKeyDown={keyboard}>
      <div className="window">
        <div id="project-images" ref={track} style={{'--count':items.length}} className={'gallery '+(accordion?'accordion':'curve')}
          onPointerDown={start} onPointerMove={drag} onPointerUp={release} onPointerCancel={release}
          onLostPointerCapture={release}>
          {items.map((item,i)=>{
            const offset=i-index
            return <button key={item.id} data-index={i} style={accordion
                ? {'--slot':i, '--side':Math.sign(offset)}
                : {'--distance':Math.abs(offset),'--offset':offset}}
              aria-label={item.title} aria-pressed={index===i} tabIndex={index===i?0:-1}
              onClick={e=>{if(!dragged.current || e.detail===0)move(i)}}>
              <img src={item.image} alt="" decoding="async" draggable={false}/>
            </button>
          })}
        </div>
        <button ref={zoom} className="zoom" aria-controls="project-images" aria-expanded={expanded}
          aria-label={expanded?'Collapse preview':'Expand preview'} onClick={()=>expand(!expanded)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={expanded?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'}/>
          </svg>
        </button>
      </div>
      <div className="details">
        <div aria-live="polite" aria-atomic="true">
          <small>{project.category} / 0{index+1} of 0{items.length}</small>
          <div key={project.id} className="project-copy">
            <h3>{project.title}</h3><p>{project.description}</p>
            <p className="tags">{project.tags.join('  ·  ')}</p>
            <StudyLink className="out" href={'/work/'+project.slug+'/'+(filter==='All'?'':'?filter='+encodeURIComponent(filter))}>Read case study →</StudyLink>
            {project.links.map(l=><a className="out" href={l.url} key={l.url} rel="noreferrer" target="_blank">{l.label} <Mark name="arrow"/></a>)}
          </div>
        </div>
        {items.length>1&&<div>
          <button disabled={!index} aria-label="Previous project" onClick={()=>move(index-1)}>←</button>
          <button disabled={index===items.length-1} aria-label="Next project" onClick={()=>move(index+1)}>→</button>
        </div>}
      </div>
    </div>
    <details className="study-index">
      <summary>Browse all {Object.keys(studies).length} case studies</summary>
      <div>{Object.entries(studies).map(([slug,study]) =>
        <StudyLink key={slug} href={'/work/'+slug+'/'}>{study.name} →</StudyLink>
      )}</div>
    </details>
  </section>
}
export default ProjectGallery
