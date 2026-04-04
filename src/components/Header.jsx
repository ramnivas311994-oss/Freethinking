import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../services/firebase';
import { COMMUNITY } from '../config';
import AuthModal from './AuthModal';
import { LogOut, User } from 'lucide-react';

export default function Header() {
  const [user] = useAuthState(auth);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <header style={styles.header}>
        <div style={styles.logoContainer}>
          <div style={styles.logoIcon}>{COMMUNITY.LOGO_LETTERS}</div>
          <div style={styles.logoText}>
            {COMMUNITY.SHORT_NAME}
          </div>
        </div>
        
        {user ? (
          <div style={styles.userSection}>
            <div style={styles.userInfo}>
              <span style={styles.userName}>{user.displayName || 'User'}</span>
              <img src={user.photoURL || 'https://i.pravatar.cc/100?img=33'} alt="Avatar" style={styles.avatar} />
            </div>
            <button style={styles.logoutBtn} onClick={() => auth.signOut()} title="Log Out">
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            style={styles.authButton} 
            onClick={() => setIsAuthModalOpen(true)}
          >
            <User size={18} style={styles.icon} />
            Sign In
          </button>
        )}
      </header>
      
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer'
  },
  logoIcon: {
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
    color: 'white',
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '18px',
    boxShadow: 'var(--shadow-md)',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  authButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'white',
    border: '1px solid rgba(0,0,0,0.1)',
    borderRadius: 'var(--radius-full)',
    color: 'var(--color-text-main)',
    fontWeight: '500',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: 'var(--shadow-sm)'
  },
  icon: {
    color: 'var(--color-primary)'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(0,0,0,0.03)',
    padding: '4px 10px 4px 12px',
    borderRadius: 'var(--radius-full)'
  },
  userName: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--color-text-main)'
  },
  avatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '4px'
  }
};
