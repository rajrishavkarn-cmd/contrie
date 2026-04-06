import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings as SettingsIcon, Trash2, CheckCircle, Home, Info, LogOut } from 'lucide-react';
import '../App.css';

function Settings() {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState('$');
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const savedCurrency = localStorage.getItem('contrie-currency');
    if (savedCurrency) setCurrency(savedCurrency);
  }, []);

  const handleCurrencyChange = (e) => {
    const newCurrency = e.target.value;
    setCurrency(newCurrency);
    localStorage.setItem('contrie-currency', newCurrency);
  };

  const handleClearData = () => {
    if (window.confirm("Are you absolutely sure you want to delete all members and expenses? This cannot be undone.")) {
      localStorage.removeItem('contrie-members');
      localStorage.removeItem('contrie-expenses');
      setCleared(true);
      setTimeout(() => setCleared(false), 3000);
    }
  };

  const handleLogout = () => {
    // Simulate a logout by clearing data and kicking user to home
    if (window.confirm("Are you sure you want to logout? (This will clear your local session)")) {
      localStorage.removeItem('contrie-members');
      localStorage.removeItem('contrie-expenses');
      localStorage.removeItem('contrie-currency');
      navigate('/');
    }
  }

  return (
    <div className="dashboard-layout">
      <header className="top-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/app" className="back-button" title="Back to Dashboard">
            <ArrowLeft size={20} />
            <span className="hide-mobile">Dashboard</span>
          </Link>
          <h1 style={{ fontWeight: 800 }}>
            <SettingsIcon size={28} style={{ color: 'var(--text-main)' }} />
            App Settings
          </h1>
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        
        {/* Navigation & Account Section */}
        <div className="glass-panel">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Navigation & Account</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={() => navigate('/')}
            >
              <Home size={20} color="var(--accent-secondary)" /> Go to Home Page
            </button>

            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={() => navigate('/about')}
            >
              <Info size={20} color="var(--accent-primary)" /> View App Details
            </button>

            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={handleLogout}
            >
              <LogOut size={20} color="var(--danger)" /> Logout
            </button>

          </div>
        </div>

        {/* Preferences Section */}
        <div className="glass-panel">
          <h2 className="section-title">Preferences</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <label style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Default Global Currency</label>
            <select 
              value={currency} 
              onChange={handleCurrencyChange}
              style={{ maxWidth: '300px' }}
            >
              <option value="₹">INR (₹)</option>
              <option value="€">EUR (€)</option>
              <option value="$">USD ($)</option>
            </select>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>This currency will be saved and automatically loaded across your dashboard.</p>
          </div>
        </div>

        {/* Danger Zone Section */}
        <div className="glass-panel" style={{ borderColor: '#fee2e2' }}>
          <h2 className="section-title" style={{ color: 'var(--danger)' }}>
            Danger Zone
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Wipe all tracking data. Use this when starting a brand new group or semester. 
            All stored member names and expense history will be erased from your local storage.
          </p>
          
          {cleared ? (
             <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 600, padding: '0.75rem', background: '#dcfce7', borderRadius: '8px' }}>
                <CheckCircle size={20} /> Data Wiped Successfully
             </div>
          ) : (
            <button className="danger" onClick={handleClearData} style={{ width: 'fit-content' }}>
              <Trash2 size={20} />
              Clear All Session Data
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default Settings;
