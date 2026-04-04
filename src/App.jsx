import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tabs from './components/Tabs';
import Card from './components/Card';
import ContactForm from './components/ContactForm';
import { noticeBoardData, marketplaceData, directoryData } from './services/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('notice-board');

  let currentData = [];
  if (activeTab === 'notice-board') currentData = noticeBoardData;
  else if (activeTab === 'marketplace') currentData = marketplaceData;
  else if (activeTab === 'directory') currentData = directoryData;

  return (
    <>
      <div className="ambient-glow-1"></div>
      <div className="ambient-glow-2"></div>
      
      <Header />
      <Hero />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main style={styles.mainFeed}>
        <div style={styles.grid}>
          {currentData.map(item => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </main>

      <ContactForm />

      <button style={styles.fab} onClick={() => alert('Future Feature: Create new Post!')}>+</button>
    </>
  );
}

const styles = {
  mainFeed: {
    padding: '10px 20px 40px 20px',
    flex: 1,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '20px'
  },
  fab: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
    color: 'white',
    fontSize: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    boxShadow: 'var(--shadow-glow)',
    cursor: 'pointer',
    zIndex: 100,
    paddingBottom: '4px' 
  }
};
