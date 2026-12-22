import { useState } from "react";

function CategoryManager({ categories, onAddCategory }) {

    const [newCategory, setNewCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const categoryName = newCategory.trim();

        if (categoryName === "") {
            alert("Please enter a category name!");
            return;
        }

        const alreadyExists = categories.some(
            (cat) => cat.toLowerCase() === categoryName.toLowerCase()
        );

        if (alreadyExists) {
            alert("This category already exists!");
            return;
        }

        onAddCategory(categoryName);

        setNewCategory("");
    };

    return (
        <section className="card">

            <h2>📂 Manage Categories</h2>

            <form onSubmit={handleSubmit}>

                <label>New Category Name</label>

                <input
                    type="text"
                    placeholder="Example: Shopping"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                />

                <button type="submit">
                    Add Category
                </button>

            </form>

            <h3>Available Categories</h3>

            <div className="category-list">

                {categories.map((category) => (
                    <span className="category-tag" key={category}>
                        {category}
                    </span>
                ))}

            </div>

        </section>
    );
}

export default CategoryManager;