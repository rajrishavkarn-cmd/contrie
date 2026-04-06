import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Users, ArrowRight, Map, Calendar, Sparkles } from 'lucide-react';
import '../App.css';
import '../Setup.css';

function TripSetup() {
  const navigate = useNavigate();
  const [tripName, setTripName] = useState('');
  const [memberCount, setMemberCount] = useState('2');
  const [isFlying, setIsFlying] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();
    if (!tripName) return;

    setIsFlying(true);
    
    // Store trip details
    localStorage.setItem('contrie-trip-details', JSON.stringify({
      name: tripName,
      members: memberCount,
      date: new Date().toISOString()
    }));

    // Delay move to data entry (Dashboard) for plane animation
    setTimeout(() => {
      navigate('/app');
    }, 1200);
  };

  return (
    <div className="setup-container">
      {/* Background Floating Orbs */}
      <div className="orb orb-purple" style={{ top: '-10%', left: '-10%' }}></div>
      <div className="orb orb-pink" style={{ bottom: '-10%', right: '-10%' }}></div>

      <div className="setup-card">
        <div className="setup-header">
          <div className="setup-icon-wrapper">
            <Map size={38} color="var(--accent-primary)" />
          </div>
          <h1 className="setup-title">
            <Sparkles size={24} style={{ marginRight: '0.6rem', verticalAlign: 'middle', color: 'var(--accent-primary)' }} />
            Trip Explorer
          </h1>
          <p className="setup-subtitle">Before we dive into splitting, let's name your new adventure!</p>
        </div>

        <form onSubmit={handleNext} className="setup-form">
          <div className="setup-input-group">
            <label className="setup-label">
              <Plane size={18} color="var(--accent-secondary)" /> Name your Trip
            </label>
            <div className="setup-input-wrapper">
              <input 
                type="text" 
                placeholder="e.g. Summer Diaries, Europe Trip" 
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="setup-input-group">
            <label className="setup-label">
              <Users size={18} color="var(--accent-secondary)" /> Total Members
            </label>
            <div className="setup-input-wrapper">
              <select 
                value={memberCount} 
                onChange={(e) => setMemberCount(e.target.value)}
              >
                {[2,3,4,5,6,7,8,9,10,12,15,20].map(num => (
                  <option key={num} value={num}>{num} Travelers</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className={`setup-button ${isFlying ? 'button-loading' : ''}`} disabled={isFlying}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', position: 'relative', overflow: 'hidden' }}>
              {isFlying ? 'Flying to Dashboard...' : 'Proceed to Dashboard'}
              <Plane 
                size={22} 
                strokeWidth={3} 
                className={isFlying ? 'plane-takeoff' : ''} 
              />
            </span>
          </button>

          <p className="setup-hint">
             <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: '0.4rem' }} />
             Trip creation date: {new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </form>
      </div>

      {/* Floating Sparkle Animation Script (CSS Only) */}
      <style>{`
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          z-index: 1;
          pointer-events: none;
        }
        .orb-purple {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(186, 158, 255, 0.1), transparent 70%);
        }
        .orb-pink {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(234, 179, 8, 0.08), transparent 70%);
        }
      `}</style>
    </div>
  );
}

export default TripSetup;
