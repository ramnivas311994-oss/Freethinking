import React, { useState } from 'react';
import { db } from '../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', category: 'General', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // Create a reference to a 'requests' collection in Firebase
      await addDoc(collection(db, 'requests'), {
        ...formData,
        createdAt: new Date().toISOString()
      });
      setStatus('success');
      setFormData({ name: '', email: '', category: 'General', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error("Error submitting form: ", error);
      setStatus('error');
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.textSide}>
          <div style={styles.tag}>Support & Input</div>
          <h2 style={styles.title}>How can we help?</h2>
          <p style={styles.desc}>We took inspiration from the TNVM reference to build this module! Submit any requests, settlement queries, or feedback, and it will be saved directly to your Firebase server.</p>
        </div>
        
        <form style={styles.formSide} onSubmit={handleSubmit}>
          <input 
            type="text" name="name" placeholder="Your Name" 
            value={formData.name} onChange={handleChange}
            style={styles.input} required 
          />
          <input 
            type="email" name="email" placeholder="Your Email" 
            value={formData.email} onChange={handleChange}
            style={styles.input} required 
          />
          <select 
            name="category" value={formData.category} onChange={handleChange}
            style={styles.input}
          >
            <option value="General">General Inquiry</option>
            <option value="Settlement">Newcomer Settlement Support</option>
            <option value="Volunteer">I want to Volunteer</option>
            <option value="Feedback">App Feedback</option>
          </select>
          <textarea 
            name="message" placeholder="Your Message" rows="4"
            value={formData.message} onChange={handleChange}
            style={{ ...styles.input, resize: 'none' }} required 
          />
          
          <button type="submit" disabled={status === 'submitting'} style={styles.btn}>
            {status === 'submitting' ? 'Saving to Server...' : 'Send Request'}
          </button>
          
          {status === 'success' && <div style={styles.success}>✓ Successfully saved to your Firebase!</div>}
          {status === 'error' && <div style={styles.error}>❌ Error saving to server.</div>}
        </form>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '20px',
    marginBottom: '40px'
  },
  container: {
    background: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    padding: '40px',
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap'
  },
  textSide: {
    flex: '1 1 300px'
  },
  formSide: {
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  tag: {
    color: 'var(--color-primary)',
    fontWeight: '700',
    fontSize: '13px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '8px'
  },
  title: {
    fontSize: '28px',
    color: 'var(--color-text-main)',
    marginBottom: '12px',
    fontWeight: '600'
  },
  desc: {
    color: 'var(--color-text-muted)',
    lineHeight: '1.6',
    fontSize: '15px'
  },
  input: {
    width: '100%',
    padding: '14px',
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,0.1)',
    background: 'rgba(255,255,255,0.9)',
    fontSize: '15px',
    outline: 'none',
    fontFamily: 'inherit'
  },
  btn: {
    background: 'var(--color-primary)',
    color: 'white',
    border: 'none',
    padding: '14px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  success: {
    color: 'var(--color-accent)',
    fontSize: '14px',
    fontWeight: '600',
    marginTop: '5px'
  },
  error: {
    color: 'red',
    fontSize: '14px',
    fontWeight: '600',
    marginTop: '5px'
  }
};
