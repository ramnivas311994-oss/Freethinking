import React from 'react';

export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'notice-board', label: 'Notice Board' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'directory', label: 'Directory' }
  ];

  return (
    <div style={styles.container}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          style={{
            ...styles.tab,
            ...(activeTab === tab.id ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    padding: '20px',
    gap: '12px',
    overflowX: 'auto',
    scrollbarWidth: 'none', // Firefox
  },
  tab: {
    padding: '10px 20px',
    borderRadius: 'var(--radius-full)',
    border: 'none',
    background: 'white',
    color: 'var(--color-text-muted)',
    fontWeight: '500',
    fontSize: '15px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: 'var(--shadow-sm)',
  },
  activeTab: {
    background: 'var(--color-primary)',
    color: 'white',
    boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)',
    transform: 'translateY(-1px)',
  }
};
