import PageTransition from '../components/PageTransition';
import './Pages.css';

const Skills = () => {
  const techSkills = [
    { category: 'Programming Languages', items: ['C', 'Java', 'Python'] },
    { category: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js (Express)', 'Tailwind CSS'] },
    { category: 'Database', items: ['MongoDB', 'MySQL'] },
    { category: 'Machine Learning', items: ['TensorFlow', 'OpenCV', 'Computer Vision'] }
  ];

  const softSkills = ['Problem Solving', 'Time Management', 'Communication Skills'];

  return (
    <PageTransition>
      <section id="skills" className="section-container" data-section="skills">
        <h2 className="section-title">
          My <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="skills-container">
          <div className="skills-column">
            <h3 className="skills-subtitle">Tech Skills</h3>
            <div className="skills-grid">
              {techSkills.map((skillGroup, index) => (
                <div key={index} className="skill-card glass">
                  <h4 className="skill-category-title">{skillGroup.category}</h4>
                  <div className="skill-tags">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="skill-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skills-column">
            <h3 className="skills-subtitle">Soft Skills</h3>
            <div className="skills-grid">
              <div className="skill-card glass soft-skills-card">
                <div className="skill-tags">
                  {softSkills.map((skill, index) => (
                    <span key={index} className="skill-tag special-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Skills;
