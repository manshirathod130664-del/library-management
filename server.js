const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://localhost:27017/library");


const BookSchema = new mongoose.Schema({
  book: String,
  author: String,
  status: String
});

const Book = mongoose.model("Book", BookSchema);




app.get("/books", async (req, res) => {
  const data = await Book.find();
  res.json(data);
});


app.post("/books", async (req, res) => {
  const newBook = new Book(req.body);
  await newBook.save();
  res.json(newBook);
});


app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});


app.put("/books/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.json("Updated");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
