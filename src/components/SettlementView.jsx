import React, { useMemo } from 'react';
import { calculateSettlements } from '../utils/settlementAlgorithm';
import { HandCoins, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SettlementView({ members, expenses, currency }) {
  const settlements = useMemo(() => {
    if (members.length === 0 || expenses.length === 0) return [];
    return calculateSettlements(members, expenses);
  }, [members, expenses]);

  const getMemberName = (id) => {
    const member = members.find(m => m.id === id);
    return member ? member.name : 'Unknown';
  };

  return (
    <div className="glass-panel" style={{ border: '1px solid var(--accent-primary)', position: 'sticky', top: '2rem' }}>
      <h2 className="section-title" style={{ color: 'var(--accent-primary)' }}>
        <HandCoins size={24} />
        How to Settle Up
      </h2>

      <div className="settlement-list" style={{ marginTop: '1rem' }}>
        {settlements.length === 0 ? (
          <p className="empty-state">
            <CheckCircle2 size={40} color="var(--success)" opacity={0.8} />
            No balances to settle! Everyone is square.
          </p>
        ) : (
          settlements.map((settlement, index) => (
            <div key={index} className="settlement-item">
              <div className="settlement-people">
                <span className="person debtor">{getMemberName(settlement.from)}</span>
                <span className="arrow">
                  <ArrowRight size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  owes
                </span>
                <span className="person creditor">{getMemberName(settlement.to)}</span>
              </div>
              <span className="settlement-amount">{currency}{settlement.amount}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
