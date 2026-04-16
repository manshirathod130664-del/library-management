const deleteBook = (id) => {
  axios.delete(`http://localhost:5000/books/${id}`)
    .then(() => {
      setBooks(books.filter(b => b._id !== id));
    });
};
