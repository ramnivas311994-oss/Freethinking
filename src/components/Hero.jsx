import React from 'react';
import { COMMUNITY } from '../config';

export default function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <div style={styles.badge}>Welcome to the community</div>
        <h1 style={styles.title}>
          Your Central Hub for Everything <span style={styles.highlight}>{COMMUNITY.NAME}</span>
        </h1>
        <p style={styles.subtitle}>
          {COMMUNITY.DESCRIPTION}. Buy, sell, find local services, and stay updated on important events.
        </p>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    padding: '40px 20px 20px 20px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  content: {
    maxWidth: '600px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 10
  },
  badge: {
    background: 'rgba(236, 72, 153, 0.1)',
    color: 'var(--color-primary)',
    padding: '6px 12px',
    borderRadius: 'var(--radius-full)',
    fontSize: '13px',
    fontWeight: '600',
    display: 'inline-block',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '16px'
  },
  title: {
    fontSize: '32px',
    lineHeight: '1.2',
    color: 'var(--color-text-main)',
    marginBottom: '16px'
  },
  highlight: {
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700'
  },
  subtitle: {
    fontSize: '16px',
    color: 'var(--color-text-muted)',
    lineHeight: '1.5'
  }
};
