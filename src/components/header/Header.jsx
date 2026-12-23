import React from 'react'

export default function Header(){
  return <header className="mast" id="home">
    <a href="#home" className="brand"><span>✳︎</span> SCR</a>
    <nav><a href="#work">Work</a><a href="#my-work">Experience</a><a href="#about">About</a></nav>
    <a className="pill" href="#contact">Let's talk ↗︎</a>
  </header>
}
