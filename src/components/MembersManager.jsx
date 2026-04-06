import React, { useState } from 'react';
import { Users, X, UserPlus } from 'lucide-react';

export default function MembersManager({ members, onAddMember, onRemoveMember }) {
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
          <p className="empty-state">
            <Users size={32} opacity={0.5} />
            No members added yet.
          </p>
        ) : (
          members.map(member => (
            <div key={member.id} className="member-item">
              <span className="member-name">{member.name}</span>
              <button 
                className="danger" 
                onClick={() => onRemoveMember(member.id)}
                aria-label="Remove member"
                style={{padding: '0.4rem', borderRadius: '6px'}}
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <form className="add-member-form" onSubmit={handleAdd}>
        <input 
          type="text" 
          placeholder="New member name..." 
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
