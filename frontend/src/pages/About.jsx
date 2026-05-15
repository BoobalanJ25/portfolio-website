import PageTransition from '../components/PageTransition';
import { Download, Eye } from 'lucide-react';
import './Pages.css';

const About = () => {
  return (
    <PageTransition>
      <section id="about" className="section-container" data-section="about">
        <h2 className="section-title">
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className="about-content glass">
          <div className="about-text-container">
            <p className="about-text">
              I’m Boobalan J, a passionate Full-Stack Developer and AI enthusiast from Namakkal, India, currently pursuing a B.Tech in Artificial Intelligence And Machine Learning at Kongu Engineering College. 
            </p>
            <p className="about-text">
              I enjoy building responsive and user-friendly web applications using technologies like React.js, JavaScript, Node.js, and MongoDB. I have a strong interest in Machine Learning and intelligent systems, and I enjoy exploring AI-driven solutions and modern technologies. 
            </p>
            <p className="about-text">
              I am passionate about problem-solving, clean UI design, and developing innovative digital experiences. My goal is to create smart and scalable applications that combine web development with Artificial Intelligence.
            </p>
            
            <div className="resume-buttons">
              <a href="/Boobalan_J_Resume.pdf" className="btn-primary" target="_blank" rel="noopener noreferrer">
                <Eye size={20} /> View Resume
              </a>
              <a href="/Boobalan_J_Resume.pdf" className="btn-outline" download="Boobalan_J_Resume.pdf">
                <Download size={20} /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
