import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, Receipt, Calculator, Users } from 'lucide-react';
import '../App.css';
import '../Landing.css';

function LandingPage() {
  return (
    <div className="landing-container">
      
      <div className="hero-grid">
        
        {/* Left Side: Typography & CTA */}
        <div className="hero-content">
          <div className="pw-badge">
            Student Edition 1.0
          </div>
          
          <h1 className="pw-logo">
            <GraduationCap size={56} className="pw-highlight" style={{marginRight: '0.2rem'}} />
            CONTRIE<span className="pw-highlight">.</span>
          </h1>
          
          <p className="hero-subtitle">
            Padhai and Paisa, both simplified. Track bills, automate the math, and instantly see who owes who without the awkward group chats.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
            <Link to="/app" className="btn-start">
              Open Dashboard
              <ArrowRight size={20} />
            </Link>
            
            <Link to="/about" style={{ color: 'var(--accent-secondary)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              How it works 
            </Link>
          </div>
        </div>

        {/* Right Side: The Special "Floating Mockup" Design */}
        <div className="hero-visual">
          
          {/* Main Card */}
          <div className="mockup-card card-main">
            <div className="mock-header">
              <div className="mock-avatar" style={{background: 'rgba(234,179,8,0.2)', color: '#CA8A04'}}>R</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="mock-line"></div>
                <div className="mock-line short"></div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginTop: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem'}}>
                 <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Raj Owes Amit</span>
                 <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>₹1,250</span>
              </div>
              <Calculator size={32} color="var(--border-light)" />
            </div>
          </div>

          {/* Background Card */}
          <div className="mockup-card card-behind">
            <div className="mock-header">
              <div className="mock-avatar"><Users size={20} /></div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="mock-line blue"></div>
                <div className="mock-line short"></div>
              </div>
            </div>
            <div className="mock-line" style={{ marginTop: '2rem' }}></div>
            <div className="mock-line" style={{ marginTop: '0.5rem', width: '80%' }}></div>
          </div>

          {/* Small Floating Card */}
          <div className="mockup-card card-small">
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.8rem', background: '#fef2f2', borderRadius: '10px' }}>
                   <Receipt size={24} color="var(--danger)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
                   <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>Dinner Bill</div>
                   <div className="mock-line yellow" style={{ height: '4px' }}></div>
                </div>
             </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}

export default LandingPage;
