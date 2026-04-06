import React, { useMemo } from 'react';
import { 
  BarChart, Bar, 
  LineChart, Line,
  XAxis, YAxis, 
  CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, 
  Cell
} from 'recharts';
import { BarChart3, TrendingUp } from 'lucide-react';

const COLORS = [
  '#EAB308', /* PW Saffron */
  '#1E3A8A', /* PW Navy */
  '#8B5CF6', /* Purple */
  '#EC4899', /* Pink */
  '#06B6D4', /* Cyan */
  '#10B981'  /* Success */
];

export function SpendingBarChart({ expenses, currency, members }) {
  const data = useMemo(() => {
    if (!expenses || expenses.length === 0) return [];
    
    // Group by description to see which categories get most money
    const grouped = {};
    expenses.forEach(e => {
        const desc = e.description || 'Other';
        grouped[desc] = (grouped[desc] || 0) + parseFloat(e.amount);
    });

    return Object.keys(grouped).map(key => ({
        name: key,
        amount: grouped[key]
    })).sort((a, b) => b.amount - a.amount).slice(0, 5); // Top 5 categories
  }, [expenses]);

  if (data.length === 0) return null;

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        <BarChart3 size={22} color="var(--accent-primary)" />
        Top Expenses
      </h2>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
                cursor={{fill: 'rgba(30, 58, 138, 0.05)'}}
                contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }}
            />
            <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ExpenseTrendChart({ expenses, currency }) {
  const data = useMemo(() => {
    if (!expenses || expenses.length === 0) return [];

    // Sort by date and show trend
    return [...expenses]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map((e, index) => {
        const d = new Date(e.date);
        return {
          index: index + 1,
          amount: parseFloat(e.amount),
          // Concatenating date and hour/min for more detail
          fullDate: `${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          desc: e.description
        };
      });
  }, [expenses]);

  if (data.length === 0) return null;

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        <TrendingUp size={22} color="var(--accent-secondary)" />
        Spending Trend (with Time)
      </h2>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="fullDate" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    return (
                      <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', padding: '0.8rem', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}>
                        <p style={{ fontWeight: 700, margin: 0, color: 'var(--accent-secondary)' }}>{item.desc}</p>
                        <p style={{ fontSize: '0.8rem', margin: '4px 0', color: 'var(--text-muted)' }}>{item.fullDate}</p>
                        <p style={{ fontWeight: 600, margin: 0 }}>{currency}{item.amount.toFixed(2)}</p>
                      </div>
                    );
                  }
                  return null;
                }}
            />
            <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="var(--accent-secondary)" 
                strokeWidth={3} 
                dot={{ fill: 'var(--accent-secondary)', r: 4 }}
                activeDot={{ r: 6, stroke: 'white', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

