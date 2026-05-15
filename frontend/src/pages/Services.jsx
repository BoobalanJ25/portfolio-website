import PageTransition from '../components/PageTransition';
import { Code, BrainCircuit } from 'lucide-react';
import './Pages.css';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Building responsive, high-performance, and modern web applications tailored to your needs. Specializing in frontend technologies like React and full-stack development with Node.js and MongoDB.',
      icon: <Code size={48} className="service-icon" />
    },
    {
      title: 'Machine Learning',
      description: 'Developing intelligent systems and AI-driven solutions to solve complex real-world problems. Experienced in building models using TensorFlow and implementing Computer Vision with OpenCV.',
      icon: <BrainCircuit size={48} className="service-icon" />
    }
  ];

  return (
    <PageTransition>
      <section id="services" className="section-container" data-section="services">
        <h2 className="section-title">
          My <span className="text-gradient">Services</span>
        </h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass">
              <div className="service-icon-container">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default Services;
