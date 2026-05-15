import PageTransition from '../components/PageTransition';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Pages.css';

const Home = () => {
  return (
    <PageTransition>
      <section id="home" className="section-container home-section" data-section="home">
        <div className="home-content">
          <div className="home-text">
            <h1 className="home-title">
              Hi, I’m <span className="text-gradient">Boobalan J</span>
            </h1>
            <h2 className="home-subtitle">
              Web Developer | Machine Learning | UI/UX
            </h2>
            <p className="home-description">
              I create modern, responsive, and user-friendly websites with clean design and efficient code. Passionate about building digital experiences that solve real-world problems and help businesses grow online.
            </p>
            
            <div className="social-links">
              <a 
                href="https://www.linkedin.com/in/boobalan-j/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaLinkedin size={28} />
              </a>
              <a 
                href="https://github.com/BoobalanJ25" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaGithub size={28} />
              </a>
            </div>
            
            <div className="cta-buttons">
              <a href="#projects" className="btn-primary">View My Work</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
            </div>
          </div>
          
          <div className="home-image-container">
            <div className="image-frame glass">
              {/* Use image from public folder: /image.jpg */}
              <img src="/image.jpg" alt="Hero" className="home-image" />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
