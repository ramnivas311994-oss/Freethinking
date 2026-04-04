import React, { useState } from 'react';
import { useSignInWithGoogle } from 'react-firebase-hooks/auth';
import { auth, db, googleProvider } from '../services/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function AuthModal({ isOpen, onClose }) {
  const [signInWithGoogle, userCredential, loading, error] = useSignInWithGoogle(auth);
  
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      if (!result) return; // User closed popup
      
      const user = result.user;
      
      // Upsert the user to Firestore
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          provider: 'google',
          joinedAt: new Date().toISOString()
        });
      }
      
      onClose(); // Close modal on success
    } catch (err) {
      console.error("Login Error: ", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
        <h2 style={styles.title}>Join the Community</h2>
        <p style={styles.subtitle}>Sign in to post notices, sell items, and connect with others.</p>
        
        {error && <p style={styles.errorText}>Error: {error.message}</p>}
        
        <button 
          style={styles.googleBtn} 
          onClick={handleGoogleLogin} 
          disabled={loading}
        >
          {loading ? 'Connecting...' : 'Sign in with Google'}
        </button>
        
        <p style={styles.footerText}>More login methods (Phone/Email) coming soon!</p>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(5px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'white',
    padding: '30px',
    borderRadius: 'var(--radius-lg)',
    width: '90%',
    maxWidth: '400px',
    boxShadow: 'var(--shadow-lg)',
    position: 'relative'
  },
  closeBtn: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: 'var(--color-text-muted)'
  },
  title: {
    fontSize: '24px',
    color: 'var(--color-text-main)',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '15px',
    color: 'var(--color-text-muted)',
    marginBottom: '24px',
    lineHeight: '1.4'
  },
  googleBtn: {
    width: '100%',
    padding: '12px',
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: 'var(--radius-md)',
    fontSize: '16px',
    fontWeight: '600',
    color: '#444',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px'
  },
  errorText: {
    color: 'red',
    fontSize: '14px',
    marginBottom: '10px'
  },
  footerText: {
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
    marginTop: '20px'
  }
};
