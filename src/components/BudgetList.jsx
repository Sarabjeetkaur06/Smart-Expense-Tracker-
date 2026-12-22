import { useState } from "react";

function BudgetList({ categories, expenses, budgets, onUpdateBudget }) {

    const [budgetInputs, setBudgetInputs] = useState({});

    const handleBudgetChange = (category, value) => {
       setBudgetInputs((previousInputs) => ({
    ...previousInputs,
    [category]: value
}));
    };

    const handleSaveBudget = (category) => {

        const amount = Number(budgetInputs[category]);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Please enter a valid budget greater than zero!");
            return;
        }

        onUpdateBudget(category, amount);

    setBudgetInputs((previousInputs) => ({
    ...previousInputs,
    [category]: ""
}));
    };

    return (
        <section className="card">

            <h2>💰 Category Budgets</h2>

            {categories.map((category) => {

                const spent = expenses
                    .filter((expense) => expense.category === category)
                    .reduce((total, expense) => total + expense.amount, 0);

                const budget = budgets[category] || 0;

                const remaining = budget - spent;

                const percentage = budget > 0
                    ? Math.min((spent / budget) * 100, 100)
                    : 0;

                return (

                    <div className="budget-item" key={category}>

                        <h3>{category}</h3>

                        <div className="budget-input">

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter budget"
                                value={budgetInputs[category] ?? ""}
                                onChange={(e) =>
                                    handleBudgetChange(category, e.target.value)
                                }
                            />

                            <button
                                onClick={() => handleSaveBudget(category)}
                            >
                                Save Budget
                            </button>

                        </div>

                        <p>Budget: ${budget.toFixed(2)}</p>

                        <p>Spent: ${spent.toFixed(2)}</p>

                        {budget > 0 ? (

                            <>

                                <div className="progress-container">

                                    <div
                                        className="progress-bar"
                                        style={{ width: `${percentage}%` }}
                                    ></div>

                                </div>

                                {remaining >= 0 ? (

                                    <p className="remaining">
                                        ${remaining.toFixed(2)} remaining
                                    </p>

                                ) : (

                                    <p className="over-budget">
                                        Over budget by ${Math.abs(remaining).toFixed(2)}
                                    </p>

                                )}

                            </>

                        ) : (

                            <p>Please set a budget for this category.</p>

                        )}

                    </div>
                );
            })}

        </section>
    );
}

export default BudgetList;