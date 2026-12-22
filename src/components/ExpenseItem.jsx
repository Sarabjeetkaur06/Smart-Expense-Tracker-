function ExpenseItem({ expense, onDelete }) {

    return (
        <div className="expense-item">

            <div className="expense-details">

                <h3>{expense.description}</h3>

                <p>Category: {expense.category}</p>

            </div>

            <div className="expense-actions">

                <h3>${expense.amount.toFixed(2)}</h3>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(expense.id)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default ExpenseItem;