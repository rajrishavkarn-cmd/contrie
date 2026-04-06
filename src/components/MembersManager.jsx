import React, { useState } from 'react';
import { Users, X, UserPlus, Sparkles, UserCheck, Wallet } from 'lucide-react';

export default function MembersManager({ members, onAddMember, onRemoveMember, expenses, currency }) {
  const [newMemberName, setNewMemberName] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (newMemberName.trim()) {
      onAddMember(newMemberName.trim());
      setNewMemberName('');
    }
  };

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        <Users size={24} color="var(--accent-primary)" />
        Group Members
      </h2>
      
      <div className="member-list">
        {members.length === 0 ? (
          <div className="smart-empty-state">
            <div className="empty-illustration">
                <Users size={64} color="var(--accent-primary)" opacity={0.2} />
                <div className="sparkle-overlay">
                    <Sparkles size={24} className="sparkle-1" />
                    <Sparkles size={16} className="sparkle-2" />
                </div>
            </div>
            <h3>Your group is empty!</h3>
            <p>Start by adding friends to split expenses easily and settle debts in seconds.</p>
            <button className="cta-add-first" onClick={() => document.getElementById('new-member-input').focus()}>
                <UserPlus size={18} /> Add your first member
            </button>
          </div>
        ) : (
          members.map((member, index) => {
            const safeExpenses = expenses || [];
            const totalPaid = safeExpenses
              .filter(e => e.paidBy === member.id)
              .reduce((sum, e) => sum + e.amount, 0);
            
            const shareOfTotal = safeExpenses.reduce((sum, e) => {
                const isPart = e.splitAmong && e.splitAmong.includes(member.id);
                const splitCount = (e.splitAmong && e.splitAmong.length > 0) ? e.splitAmong.length : 1;
                return sum + (isPart ? (e.amount / splitCount) : 0);
            }, 0);

            const balance = totalPaid - shareOfTotal;
            const status = balance > 0.1 ? 'Paid' : (balance < -0.1 ? 'Owes' : 'Settled');
            const statusColor = balance > 0.1 ? 'var(--success)' : (balance < -0.1 ? 'var(--danger)' : 'var(--text-muted)');

            return (
              <div key={member.id} className="member-item-premium" style={{ animation: `slideInUp 0.4s ease-out ${index * 0.05}s both` }}>
                <div className="member-main-info">
                    <div className="member-avatar-ring" style={{ borderColor: `hsl(${(index * 137.5) % 360}, 70%, 75%)` }}>
                        <div className="member-avatar" style={{ background: `hsl(${(index * 137.5) % 360}, 70%, 65%)` }}>
                            {member.name.charAt(0).toUpperCase()}
                        </div>
                    </div>
                    <div className="member-text">
                        <span className="member-name">{member.name}</span>
                        <span className="member-status" style={{ color: statusColor }}>
                            {status === 'Paid' ? <UserCheck size={12} /> : (status === 'Owes' ? <Wallet size={12} /> : null)}
                            {status} {Math.abs(balance) > 0 && `${currency}${Math.abs(balance).toFixed(0)}`}
                        </span>
                    </div>
                </div>
                <button 
                  className="member-remove-btn" 
                  onClick={() => onRemoveMember(member.id)}
                  aria-label="Remove member"
                >
                  <X size={16} />
                </button>
              </div>
            );
          })
        )}
      </div>

      <form className="add-member-form" onSubmit={handleAdd}>
        <input 
          id="new-member-input"
          type="text" 
          placeholder="Enter name (e.g. Rahul)..." 
          value={newMemberName}
          onChange={(e) => setNewMemberName(e.target.value)}
        />
        <button type="submit" className="primary" style={{padding: '0.75rem'}}>
          <UserPlus size={20} />
        </button>
      </form>
    </div>
  );
}
