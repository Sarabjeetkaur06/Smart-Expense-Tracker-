import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteExpense }) {

    return (
        <section className="card">

            <h2>📋 Expense History</h2>

            {expenses.length === 0 ? (

                <p className="empty-message">
                    No expenses added yet. Start tracking your expenses!
                </p>

            ) : (

                <div className="expense-list">

                    {expenses.map((expense) => (

                        <ExpenseItem
                            key={expense.id}
                            expense={expense}
                            onDelete={onDeleteExpense}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}

export default ExpenseList;