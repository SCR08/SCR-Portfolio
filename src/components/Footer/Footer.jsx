import React from 'react'
import {Switch} from '../Home/Home'
import {Mark} from '../Home/Artifacts'
import './footer.css'

const profiles=[
 ['LinkedIn','quill','https://www.linkedin.com/in/sebastian-cruz-r/'],
 ['GitHub','code','https://github.com/SCR08'],
 ['Behance','crest','https://www.behance.net/sebastiancruz18']
]
export default function Footer(){
 return <footer className="colophon">
    <a href="#home" className="signature"><Mark name="brand"/>Sebastian Cruz</a>
    <p>Web Implementation Specialist &amp; Front-End Developer</p>
    <nav aria-label="Professional profiles">{profiles.map(([label,mark,url])=>
      <a key={label} href={url} target="_blank" rel="noopener noreferrer"><Mark name={mark}/>{label}</a>
    )}</nav>
    <div className="footline"><a href="#about">About</a><Switch/><a href="#work">Work</a></div>
 </footer>
}
