import React from 'react';
import Navbar from './components/Navbar/navbar';
import Intro from './components/Intro/intro';
import Skill from './components/Skill/Skill';
import Project from './components/Project/project';
import Exp from './components/exp/exp';
import Contact from './components/Contact/contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Intro />
      <Skill />
      <Project />
      <Exp />
      <Contact />
    </div>
  );
}

export default App;