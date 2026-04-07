import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings as SettingsIcon, Trash2, CheckCircle, Home, Info, LogOut, HelpCircle, LayoutDashboard } from 'lucide-react';
import '../App.css';

function Settings() {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState('$');
  const [cleared, setCleared] = useState(false);

  const [helpMode, setHelpMode] = useState(false);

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
              onClick={() => navigate('/app')}
            >
              <LayoutDashboard size={20} color="var(--accent-primary)" /> Go to Dashboard
            </button>


            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={() => navigate('/about')}
            >
              <Info size={20} color="var(--accent-primary)" /> View App Details
            </button>

            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={() => setHelpMode(!helpMode)}
            >
              <HelpCircle size={20} color="var(--accent-primary)" /> {helpMode ? 'Close Help' : 'Help & Feedback'}
            </button>

            <button 
              style={{ background: 'var(--bg-tertiary)', color: 'var(--text-main)', border: '1px solid var(--border-light)', justifyContent: 'flex-start' }}
              onClick={handleLogout}
            >
              <LogOut size={20} color="var(--danger)" /> Logout
            </button>

          </div>
        </div>

        {/* Help & Feedback Section (Internal) */}
        {helpMode && (
        <div className="glass-panel" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <h2 className="section-title">Help & Feedback</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.4rem', color: 'var(--accent-primary)' }}>Quick Guide</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      1. Add members to your group.<br/>
                      2. Records expenses and who paid them.<br/>
                      3. View the charts to see spending distribution.<br/>
                      4. Check "Settlements" to see exactly who owes who!
                  </p>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.4rem', color: 'var(--accent-primary)' }}>Technical Contacts</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      For more queries, please contact the <strong>technical heads</strong> of this website:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.6rem' }}>
                      <span style={{ background: 'rgba(234, 179, 8, 0.1)', color: 'var(--accent-hover)', padding: '0.3rem 0.6rem', borderRadius: '4px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, fontSize: '0.85rem' }}>
                        9430523540
                      </span>
                      <span style={{ background: 'rgba(234, 179, 8, 0.1)', color: 'var(--accent-hover)', padding: '0.3rem 0.6rem', borderRadius: '4px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, fontSize: '0.85rem' }}>
                        7631676802
                      </span>
                  </div>
              </div>
          </div>
        </div>
        )}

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
