import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import Chat from './components/Chat'; // ← AGREGAR ESTA LÍNEA
import { useCompanyInfo } from './hooks/useCompanyInfo';

function App() {
  const { companyInfo, loading } = useCompanyInfo();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!loading && companyInfo) {
      // Pequeño delay para transición suave
      setTimeout(() => setShowContent(true), 300);
    }
  }, [loading, companyInfo]);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0d2847 0%, #1e3a5f 100%)',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #f59e0b',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <p style={{ fontSize: '1.2rem' }}>Cargando...</p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="App" style={{ opacity: showContent ? 1 : 0, transition: 'opacity 0.3s ease' }}>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Footer />
      <Chat />
    </div>
  );
}

export default App;