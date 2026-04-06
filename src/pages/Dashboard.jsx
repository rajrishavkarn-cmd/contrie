import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Settings as SettingsIcon, Sparkles } from 'lucide-react';
import '../App.css';
import MembersManager from '../components/MembersManager';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseChart from '../components/ExpenseChart';
import { SpendingBarChart, ExpenseTrendChart } from '../components/AdditionalCharts';
import ExpenseHistory from '../components/ExpenseHistory';
import SettlementView from '../components/SettlementView';

function Dashboard() {
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('contrie-members');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('contrie-expenses');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('contrie-currency') || '$';
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('contrie-members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('contrie-expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Generate unique ID
  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addMember = (name) => {
    setMembers([...members, { id: generateId(), name }]);
  };

  const removeMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const addExpense = (expenseData) => {
    setExpenses([...expenses, { ...expenseData, id: generateId() }]);
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="dashboard-layout">
      <header className="top-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" className="back-button" title="Back to Home">
            <ArrowLeft size={20} />
            <span className="hide-mobile">Home</span>
          </Link>
          
          <h1 className="pw-logo" style={{ fontSize: '2rem' }}>
            <img src="/logo.png" alt="Contrie Logo" className="logo-icon-sm" />
            CONTRIE<span className="pw-highlight">.</span>
          </h1>
        </div>

        <Link to="/settings" className="back-button" title="Settings" style={{ background: 'transparent', border: 'none' }}>
          <SettingsIcon size={24} color="var(--accent-secondary)" />
        </Link>
      </header>

      <div className="dashboard-grid">
        {/* Left Column: Members and Settlements */}
        <div className="col-left">
          <MembersManager 
            members={members} 
            onAddMember={addMember} 
            onRemoveMember={removeMember} 
            expenses={expenses}
            currency={currency}
          />
          
          <SettlementView 
            members={members} 
            expenses={expenses} 
            currency={currency}
          />
        </div>

        {/* Right Column: Adding and Viewing Expenses */}
        <div className="col-right" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <ExpenseForm 
            members={members} 
            onAddExpense={addExpense} 
            currency={currency}
          />
          
          {/* Analytics Dashboard Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem'}}>
              <ExpenseChart expenses={expenses} currency={currency} members={members} />
              <SpendingBarChart expenses={expenses} currency={currency} members={members} />
          </div>
          
          <ExpenseTrendChart expenses={expenses} currency={currency} />

          <ExpenseHistory 
            expenses={expenses} 
            members={members} 
            onRemoveExpense={removeExpense} 
            currency={currency}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
