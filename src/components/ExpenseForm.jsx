import { useState } from "react";

function ExpenseForm({ categories, onAddExpense }) {

    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            description.trim() === "" ||
            Number(amount) <= 0 ||
            category === ""
        ) {
            alert("Please enter valid expense details!");
            return;
        }

        const newExpense = {
            id: Date.now(),
            description: description.trim(),
            amount: Number(amount),
            category: category
        };

        onAddExpense(newExpense);

        setDescription("");
        setAmount("");
        setCategory("");
    };

    return (
        <section className="card">

            <h2>➕ Add New Expense</h2>

            <form onSubmit={handleSubmit}>

                <label>Expense Description</label>

                <input
                    type="text"
                    placeholder="Example: Grocery shopping"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <label>Amount ($)</label>

                <input
                    type="number"
                    placeholder="Enter amount"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <label>Category</label>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >

                    <option value="">Select Category</option>

                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}

                </select>

                <button type="submit">
                    Add Expense
                </button>

            </form>

        </section>
    );
}

export default ExpenseForm;