import React from 'react';
import { History, X, User } from 'lucide-react';

export default function ExpenseHistory({ expenses, members, onRemoveExpense, currency }) {
  const getMemberName = (id) => {
    const member = members.find(m => m.id === id);
    return member ? member.name : 'Unknown';
  };

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        <History size={24} color="var(--accent-primary)" />
        Expense History
      </h2>

      <div style={{ marginTop: '1rem' }}>
        {expenses.length === 0 ? (
          <p className="empty-state">
            <History size={32} opacity={0.5} />
            No expenses recorded yet.
          </p>
        ) : (
          [...expenses].reverse().map(expense => (
            <div key={expense.id} className="expense-item">
              <div className="expense-info">
                <span className="desc">{expense.description}</span>
                <span className="meta">
                  <User size={12} />
                  Paid by <strong>{getMemberName(expense.paidBy)}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="expense-amount">{currency}{expense.amount.toFixed(2)}</span>
                <button 
                  className="danger" 
                  onClick={() => onRemoveExpense(expense.id)}
                  style={{padding: '0.4rem', borderRadius: '6px'}}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
