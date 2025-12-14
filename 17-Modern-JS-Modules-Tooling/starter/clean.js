'strict mode';

const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

const spendingLimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});
// spendingLimits.jay = 200;

const addExpense = function (state, limits, value, description, user = "jonas") {
  const clearUser = user.toLowerCase();

  //  const limit = spendingLimits[user]? spendingLimits[user] : 0;.
   const limit = spendingLimits?.[user] ?? 0;

  if (value <= limit) {
    return [...state, { value: -value, description, user: clearUser}];
  }
};
addExpense(budget, spendingLimits, 10, 'Pizza 🍕');
addExpense(budget, spendingLimits, 100, 'Going to movies 🍿', 'Matilda');
addExpense(budget, spendingLimits, 200, 'Stuff', 'Jay');
console.log(budget);

const checkExpense = function () {
  for (const entry of budget) {
    const limit = spendingLimits?.[entry.user] ?? 0;

    if (entry.value < -limit) {
      entry.flag = 'limit';
    }
  }
};
checkExpense();

console.log(budget);

const bigExpenses = function (limit) {
  let output = '';
  for (const entry of budget) 
    output += entry.value <= -limit ? ` ${entry.description.slice(-2)}  / ` : '';
  
  output = output.slice(0, -2); // Remove last '/ '
  console.log(output);
};
bigExpenses(10);