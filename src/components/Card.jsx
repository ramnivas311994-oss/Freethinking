import React from 'react';

export default function Card({ item }) {
  const isPremium = item.premium;

  return (
    <div style={{ ...styles.card, ...(isPremium ? styles.premiumCard : {}) }}>
      {/* Featured Header */}
      <div style={styles.header}>
        <img src={item.avatar} alt="avatar" style={styles.avatar} />
        <div>
          <h3 style={styles.title}>
            {item.title} {isPremium && <span style={styles.premiumBadge}>★ Pinned</span>}
          </h3>
          <p style={styles.subtitle}>{item.subtitle}</p>
        </div>
      </div>

      {/* Image if available */}
      {item.image && (
        <img src={item.image} alt="post visual" style={styles.mainImage} />
      )}

      {/* Content */}
      <div style={styles.content}>
        {item.description}
      </div>

      {/* Action Area */}
      <button 
        style={styles.contactBtn}
        onClick={() => alert(`Future Feature: Contact ${item.title} on WhatsApp!`)}
      >
        <svg style={styles.waIcon} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
        Message Provider
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(10px)',
    borderRadius: 'var(--radius-lg)',
    padding: '20px',
    border: '1px solid rgba(0,0,0,0.05)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  premiumCard: {
    border: '1px solid rgba(236, 72, 153, 0.2)',
    background: 'linear-gradient(to bottom, rgba(236,72,153,0.02), rgba(255,255,255,0.9))',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  avatar: {
    width: '48px',
    height: '48px',
    borderRadius: 'var(--radius-full)',
    objectFit: 'cover'
  },
  title: {
    fontSize: '17px',
    color: 'var(--color-text-main)',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  premiumBadge: {
    fontSize: '11px',
    color: 'var(--color-primary)',
    background: 'rgba(236, 72, 153, 0.1)',
    padding: '2px 6px',
    borderRadius: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  subtitle: {
    fontSize: '13px',
    color: 'var(--color-text-muted)',
    margin: 0,
    marginTop: '2px'
  },
  mainImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-md)'
  },
  content: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: 'var(--color-text-main)'
  },
  contactBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    padding: '12px',
    background: '#128C7E', /* WhatsApp green base */
    color: 'white',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '4px'
  },
  waIcon: {
    color: 'white'
  }
};
