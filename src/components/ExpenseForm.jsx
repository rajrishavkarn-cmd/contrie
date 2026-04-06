import React, { useState } from 'react';
import { Receipt, PlusCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function ExpenseForm({ members, onAddExpense, currency }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || !paidBy || members.length === 0) return;

    const newExpense = {
      description,
      amount: parseFloat(amount),
      paidBy,
      splitAmong: members.map(m => m.id),
      date: new Date().toISOString()
    };

    onAddExpense(newExpense);
    setDescription('');
    setAmount('');
  };

  return (
    <div className="glass-panel">
      <div className="form-magic-badge">
        <Sparkles size={14} /> NEW EXPENSE
      </div>
      <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
        <Receipt size={24} color="var(--accent-primary)" />
        Track Spending
      </h2>

      {members.length === 0 ? (
        <p className="empty-state">
          <AlertCircle size={32} opacity={0.5} />
          Add members before adding expenses.
        </p>
      ) : (
        <form className="expense-form" onSubmit={handleSubmit}>
          <div className="expense-form-grid">
            <div className="form-group full-width">
              <label>Description</label>
              <input 
                type="text" 
                placeholder="e.g. Dinner, Taxi" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Amount ({currency})</label>
              <input 
                type="number" 
                min="0.01" 
                step="0.01"
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Paid By</label>
              <select 
                value={paidBy} 
                onChange={(e) => setPaidBy(e.target.value)}
                required
              >
                <option value="" disabled>Select person</option>
                {members.map(member => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))}
              </select>
            </div>
          </div>

          <p style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem'}}>
            Split equally among all {members.length} members.
          </p>

          <button type="submit" className="primary full-width" style={{ width: '100%' }}>
            <PlusCircle size={20} />
            Add Expense
          </button>
        </form>
      )}
    </div>
  );
}
