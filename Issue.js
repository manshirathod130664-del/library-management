const issueBook = (id) => {
  axios.put(`http://localhost:5000/books/${id}`, {
    status: "Issued"
  }).then(() => {
    setBooks(books.map(b =>
      b._id === id ? { ...b, status: "Issued" } : b
    ));
  });
};
