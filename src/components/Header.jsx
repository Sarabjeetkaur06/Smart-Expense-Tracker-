import { useState, useEffect } from "react";

function Header({ userName, onSaveName }) {

    const [name, setName] = useState(userName);

    useEffect(() => {
    setName(userName);
}, [userName]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim() !== "") {
            onSaveName(name.trim());
        }
    };

    return (
        <header className="header">

            <div>
                <h1>💰 My Expense Tracker</h1>
                <p>Manage your money, control your spending!</p>
            </div>

            <form onSubmit={handleSubmit} className="name-form">

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <button type="submit">
                    Save Name
                </button>

            </form>

            {userName && (
                <h3>Welcome, {userName}! 👋</h3>
            )}

        </header>
    );
}

export default Header;