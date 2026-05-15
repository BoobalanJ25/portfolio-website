import Navbar from './components/Navbar';
import SpaceBackground from './components/SpaceBackground';
import './index.css';

import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="app-container">
      <SpaceBackground />
      <Navbar />
      <main className="page-stack">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
    </div>
  );
}

export default App;
