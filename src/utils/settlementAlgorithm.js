export function calculateSettlements(members, expenses) {
  // Initialize balances for all members
  const balances = {};
  members.forEach(member => {
    balances[member.id] = 0;
  });

  // Calculate net balances based on expenses
  expenses.forEach(expense => {
    const amount = parseFloat(expense.amount);
    if (isNaN(amount) || amount <= 0) return;

    // Credit the payer
    if (balances[expense.paidBy] !== undefined) {
      balances[expense.paidBy] += amount;
    }

    // Debit the people involved in the split
    if (expense.splitAmong && expense.splitAmong.length > 0) {
      const splitAmount = amount / expense.splitAmong.length;
      expense.splitAmong.forEach(memberId => {
        if (balances[memberId] !== undefined) {
          balances[memberId] -= splitAmount;
        }
      });
    }
  });

  // Separate into debtors and creditors
  const debtors = [];
  const creditors = [];

  for (const [id, balance] of Object.entries(balances)) {
    // using a small epsilon to handle floating point inaccuracies
    if (balance < -0.01) {
      debtors.push({ id, amount: Math.abs(balance) });
    } else if (balance > 0.01) {
      creditors.push({ id, amount: balance });
    }
  }

  // Sort them so we can match largest debts first (greedy approach)
  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let d = 0;
  let c = 0;

  // Match debtors and creditors
  while (d < debtors.length && c < creditors.length) {
    const debtor = debtors[d];
    const creditor = creditors[c];

    const settledAmount = Math.min(debtor.amount, creditor.amount);

    settlements.push({
      from: debtor.id,
      to: creditor.id,
      amount: settledAmount.toFixed(2),
    });

    debtor.amount -= settledAmount;
    creditor.amount -= settledAmount;

    if (Math.abs(debtor.amount) < 0.01) d++;
    if (Math.abs(creditor.amount) < 0.01) c++;
  }

  return settlements;
}
