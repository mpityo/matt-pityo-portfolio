import React, { useState } from 'react';
import './App.css';
import Nav from './components/Nav';
import About from './components/About';
import Contact from './components/Contact';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Footer from './components/Footer';
import Projects3D from './components/Projects/Projects3D';
import Nav3D from './components/Nav/Nav3D';

function App() {
  const categories = ['About me', 'Projects', 'Contact', 'Resume'];
  const [currentCategory, setCurrentCategory] = useState(categories[0]);

  return (
    <div>
      <Nav3D 
        categories={categories}
        currentCategory={currentCategory}
        setCurrentCategory={setCurrentCategory}
      />
      {currentCategory === 'About me' && <About />}
      {currentCategory === 'Projects' && <Projects3D />}
      {currentCategory === 'Contact' && <Contact />}
      {currentCategory === 'Resume' && <Resume />}
      <Footer />
    </div>
  );
}

export default App;
