const addBook = () => {
  if (bookName === "" || authorName === "") {
    alert("Enter details");
    return;
  }

  axios.post("http://localhost:5000/books", {
    book: bookName,
    author: authorName,
    status: "Available"
  }).then(res => {
    setBooks([...books, res.data]);
  });

  setBookName("");
  setAuthorName("");
};
