import { FeaturedRetailers } from '../CompanyWork/CompanyPortfolio'
import StudyLink from '../CaseStudy/StudyLink'
import React from 'react'
import studies from './studies.json'
import { Switch } from '../Home/Home'
import { projectsData } from '../Work/Data'
import { freelanceWork } from '../CompanyWork/Data'
import './studyPage.css'

const ids = Object.keys(studies)
export const currentStudy = window.location.pathname.match(/^\/work\/([\w-]+)\/?$/)?.[1]

export function StudyPage({slug}) {
  const study = studies[slug]
  const project = projectsData.find(item => item.slug === slug)
  const client = freelanceWork.find(item => item.id === slug)
  const next = ids[(ids.indexOf(slug)+1)%ids.length]
  const params = new URLSearchParams(study.area ? {area:study.area} : {project:slug})
  if (project && new URLSearchParams(window.location.search).get('filter') === project.category) {
    params.set('filter',project.category)
  }
  const back = params.toString()+(study.area?'#my-work':'#work')
  return <main className="study">
    <header><StudyLink href={'/?'+back}>← {study.area ? 'Experience' : 'Selected work'}</StudyLink><Switch/></header>
    <article>
      <div className="study-heading">
        <small>{study.name}</small>
        <h1>{study.title}</h1>
        <p>{study.intro}</p>
        <div className="study-meta"><span>Sebastian Cruz</span><span>{study.role}</span><span>{study.scope}</span></div>
      </div>
      {project && <img className="study-cover" src={project.image} alt={study.name+' design overview'}/>}
      {study.sections.map(([heading,copy,captions,start=0],index)=>
        <section key={heading}>
          <div className="study-text">
            <small>0{index+1} / 03</small>
            <div><h2>{heading}</h2><p>{copy}</p></div>
          </div>
          {captions && <div className="study-frames">{captions.map((caption,i)=>{
            const src='/work/images/'+slug+(start+i)+'.jpeg'
            return <figure key={src}>
              <a href={src}><img src={src} loading="lazy" alt={'Enlarge '+caption.toLowerCase()}/></a>
              <figcaption>{caption}</figcaption>
            </figure>
          })}</div>}
        </section>)}
      {slug === 'retail-migrations' && <section className="retail-examples">
        <h2>Six stores on the same platform</h2>
        <FeaturedRetailers />
      </section>}
      <div className="study-actions">
        <StudyLink className="cta" href="/#contact">Discuss a project →</StudyLink>
        {project?.links.map(link=><a key={link.url} href={link.url}>{link.label} ↗</a>)}
        {client?.link && <a href={client.link}>Visit the site ↗</a>}
      </div>
    </article>
    <nav aria-label="Case studies"><StudyLink href={'/work/'+next+'/'}>Next · {studies[next].name} →</StudyLink>
      <details><summary>All case studies</summary>{ids.map(id=><StudyLink key={id} href={'/work/'+id+'/'} aria-current={slug===id?'page':undefined}>{studies[id].name}</StudyLink>)}</details>
    </nav>
  </main>
}
