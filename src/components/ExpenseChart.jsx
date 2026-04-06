import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';

const COLORS = [
  '#EAB308', /* PW Saffron Yellow */
  '#1E3A8A', /* PW Navy Blue */
  '#EF4444', /* Danger Red */
  '#10B981', /* Success Green */
  '#8B5CF6', /* Purple */
  '#EC4899', /* Pink */
  '#06B6D4', /* Cyan */
  '#3B82F6', /* Blue */
  '#F59E0B', /* Orange */
  '#64748B'  /* Slate */
];

function ExpenseChart({ expenses, currency, members }) {
  
  // Aggregate expenses for the pie chart
  const data = useMemo(() => {
    if (!expenses || expenses.length === 0) return [];

    const groupedData = {};
    
    // Create a lookup map for member IDs to Names
    const memberMap = {};
    if (members) {
      members.forEach(m => memberMap[m.id] = m.name);
    }

    // Sum all expenses by person
    expenses.forEach((expense) => {
      const amount = parseFloat(expense.amount);
      // Map the paidBy ID to the actual name, fallback to "Unknown" or the ID if not found
      const personName = memberMap[expense.paidBy] || expense.paidBy || 'Unknown';
      
      if (!groupedData[personName]) {
        groupedData[personName] = 0;
      }
      groupedData[personName] += amount;
    });

    // Convert object { "Raj": 400, "Amit": 200 } into Array of Objects
    return Object.keys(groupedData)
      .map(name => ({
        name: name,
        value: groupedData[name]
      }))
      .filter(item => item.value > 0); // Only chart values that actually have weight

  }, [expenses, members]);

  if (data.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        <PieChartIcon size={40} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
        <p>No expenses added yet.<br/>The spending chart will appear here!</p>
      </div>
    );
  }

  // Custom formatting for the floating tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', padding: '0.8rem 1.2rem', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}>
          <p style={{ fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>{payload[0].name}</p>
          <p style={{ fontWeight: 600, margin: 0, color: payload[0].payload.fill }}>
            Paid: {currency}{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        <PieChartIcon size={22} color="var(--accent-primary)" />
        Who Paid What? (Overview)
      </h2>
      
      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              animationBegin={200}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-main)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;
