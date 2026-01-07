const express = require("express");
const app = express();
const cors = require("cors")
require("dotenv").config();
const { initializeDatabase } = require("./db/db.connect");
const Book = require("./models/book.models");

const corsOption = {
  origin: "*",
  credentials: true
}

app.use(express.json());
app.use(cors(corsOption))
initializeDatabase();

app.post("/books", async (req, res) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch books" });
  }
});


app.get("/books/:title", async (req, res) => {
  try {
    const book = await Book.findOne({ title: req.params.title });
    console.log(book)

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ error: "Error fetching book" });
  }
});


app.get("/books/author/:author", async (req, res) => {
  try {
    const books = await Book.find({ author: req.params.author });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Error fetching books" });
  }
});


app.get("/books/genre/:genre", async (req, res) => {
  try {
    const books = await Book.find({ genre: req.params.genre });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Error fetching books by genre" });
  }
});


app.get("/books/year/:year", async (req, res) => {
  try {
    const books = await Book.find({
      publishedYear: Number(req.params.year)
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Error fetching books by year" });
  }
});


app.post("/books/rating/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { rating: req.body.rating },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: "Book does not exist" });
    }

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ error: "Error updating rating" });
  }
});


app.post("/books/title", async (req, res) => {
  try {
    const { title, updateData } = req.body;

    const updatedBook = await Book.findOneAndUpdate(
      { title },
      updateData,
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: "Book does not exist" });
    }

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ error: "Error updating book" });
  }
});


app.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting book" });
  }
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
