import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './Pages.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });
    try {
      // Use EmailJS to send the form. Replace keys below if your template uses different variable names.
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      };

      await emailjs.send(
        'service_yuzr6ji', // service ID
        'template_b1bjjxo', // template ID
        templateParams,
        'ctKKNvVRWdzWrYsgQ' // public key
      );

      setStatus({ submitting: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setStatus((prev) => ({ ...prev, success: false }));
      }, 5000);
    } catch (error) {
      const errMsg = error?.text || error?.message || 'Failed to send message. Please try again later.';
      setStatus({ submitting: false, success: false, error: errMsg });
    }
  };

  return (
    <PageTransition>
      <section id="contact" className="section-container" data-section="contact">
        <h2 className="section-title">
          Contact <span className="text-gradient">Me</span>
        </h2>
        
        <div className="contact-container">
          <div className="contact-info glass">
            <h3 className="contact-subtitle">Get in Touch</h3>
            <p className="contact-text">
              Have a project in mind or want to discuss opportunities? Feel free to reach out to me! I'll get back to you as soon as possible.
            </p>
            <div className="contact-details">
              <p><strong>Email:</strong> boobalan25012006@gmail.com</p>
              <p><strong>Location:</strong> Namakkal, India</p>
            </div>
          </div>
          
          <form className="contact-form glass" onSubmit={handleSubmit}>
            {status.success && (
              <div className="alert success-alert">Message sent successfully!</div>
            )}
            {status.error && (
              <div className="alert error-alert">{status.error}</div>
            )}
            
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email ID</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Type your message here..."
                rows="5"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="btn-primary submit-btn"
              disabled={status.submitting}
            >
              {status.submitting ? (
                <><Loader2 className="spinner" size={20} /> Sending...</>
              ) : (
                <><Send size={20} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
