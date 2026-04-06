import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Calculator, Info } from 'lucide-react';
import '../App.css';

function About() {
  return (
    <div className="dashboard-layout">
      <header className="top-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" className="back-button" title="Back to Home">
            <ArrowLeft size={20} />
            <span className="hide-mobile">Home</span>
          </Link>
          <h1 style={{ fontWeight: 800 }}>
            <Info size={28} style={{ color: 'var(--accent-primary)' }} />
            About Contrie
          </h1>
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        
        <div className="glass-panel">
          <h2 className="section-title">
            <BookOpen size={24} color="var(--accent-secondary)" />
            What is Contrie?
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Contrie is a minimal, robust expense-splitting application tailored to solve the problem of tracking and settling group expenses. It helps students and batchmates figure out "who owes who" without the messy math.
          </p>
        </div>

        <div className="glass-panel">
          <h2 className="section-title">
            <Calculator size={24} color="var(--accent-primary)" />
            How the Math Works
          </h2>
          <p style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 500 }}>
            Our underlying engine uses a "Greedy Algorithm" to simplify your debts:
          </p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><strong>Step 1: Net Balances:</strong> We calculate exactly how much each person has paid vs how much they should have paid. This gives everyone a neat zero-sum "net balance."</li>
            <li><strong>Step 2: Segregation:</strong> We divide the group into "Creditors" (people who are owed money) and "Debtors" (people who owe money).</li>
            <li><strong>Step 3: Greedy Settlement:</strong> We take the biggest Debtor and match them with the biggest Creditor. They settle their maximum overlapping amount immediately.</li>
            <li><strong>Step 4: Repeat:</strong> We repeat this process until all balances are completely zero, ensuring the <em>minimal amount of overall transactions</em> needed!</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default About;
