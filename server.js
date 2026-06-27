const express = require("express");
const app = express();

app.use(express.json());

let books = [];
let currentId = 1;

// POST /books
app.post("/books", (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: "Title and Author are required" });
    }

    const book = {
        id: currentId++,
        title,
        author,
        available: true
    };

    books.push(book);
    res.status(201).json(book);
});

// GET /books
app.get("/books", (req, res) => {
    res.json(books);
});

// GET /books/:id
app.get("/books/:id", (req, res) => {
    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});

// PUT /books/:id
app.put("/books/:id", (req, res) => {
    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const { title, author } = req.body;

    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// DELETE /books/:id
app.delete("/books/:id", (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books.splice(index, 1);

    res.json({ message: "Book deleted successfully" });
});

// POST /borrow
app.post("/borrow", (req, res) => {
    const { id } = req.body;

    const book = books.find(b => b.id == id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    if (!book.available) {
        return res.status(400).json({ message: "Book unavailable" });
    }

    book.available = false;

    res.json({ message: "Book borrowed successfully", book });
});

// POST /return
app.post("/return", (req, res) => {
    const { id } = req.body;

    const book = books.find(b => b.id == id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.available = true;

    res.json({ message: "Book returned successfully", book });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});