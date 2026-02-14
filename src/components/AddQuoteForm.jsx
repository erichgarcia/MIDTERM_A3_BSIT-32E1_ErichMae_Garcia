import { useState } from "react";

const AddQuoteForm = ({ onAdd }) => {
    const [text, setText] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("sweet");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!text.trim() || !author.trim()) {
            alert("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);

            await onAdd({
                text: text.trim(),
                author: author.trim(),
                category,
            });

            // Clear form after success
            setText("");
            setAuthor("");
            setCategory("sweet");
        } catch (error) {
            alert("Failed to add quote.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="add-quote-form">
            <textarea
                placeholder="Enter quote..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <input
                type="text"
                placeholder="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="sweet">Sweet</option>
                <option value="funny">Funny</option>
                <option value="dark">Dark</option>
                <option value="sarcastic">Sarcastic</option>
            </select>

            <button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Quote"}
            </button>
        </form>
    );
};

export default AddQuoteForm;