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
