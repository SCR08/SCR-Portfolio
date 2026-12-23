import {StudyPage,currentStudy} from './components/CaseStudy/StudyPage'
import studies from './components/CaseStudy/studies.json'
import React from 'react'
import "./App.css";
import {World, Home, Projects, Services, Personal} from './components/Home/Home';
import About from  './components/about/about';
import Skills from './components/skills/Skills';
import CompanyWork from './components/CompanyWork/CompanyWork';
import Studies from './components/Studies/Studies';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollUp from './components/ScrollUp/ScrollUp';
import "@fontsource-variable/manrope";
import "./studio.css";
import "./motion.css";

const App = () => {
  React.useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}))
    return () => cancelAnimationFrame(frame)
  }, [])
  if (Object.hasOwn(studies,currentStudy)) return <World><StudyPage slug={currentStudy}/></World>
  return (
    <World>
    <main className='main'>
      <Home />
      <Projects />
      <Services />
      <CompanyWork />
      <About />
      <Skills />
      <Studies />
      <Personal />
      <Contact />
    </main>
    <Footer />
    <ScrollUp />
    </World>
  )
}

export default App
