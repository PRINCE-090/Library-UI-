import { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "S. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  
  const addBook = () => {
    if (!title.trim() || !author.trim()) return;

    setBooks([
      ...books,
      { id: Date.now(), title: title.trim(), author: author.trim() },
    ]);

    setTitle("");
    setAuthor("");
  };

 
  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

 
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-6">
        Library Management System
      </h1>

     
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Search books..."
          className="w-full border p-3 rounded mb-4"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Book Title"
            className="flex-1 border p-3 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Author"
            className="flex-1 border p-3 rounded"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <button
            onClick={addBook}
            className="bg-blue-600 text-white px-6 rounded hover:bg-blue-700"
          >
            Add Book
          </button>
        </div>
      </div>

     
      <div className="max-w-3xl mx-auto space-y-4">
        {filteredBooks.length === 0 && (
          <p className="text-center text-gray-500">No books found</p>
        )}

        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
            </div>

            <button
              onClick={() => removeBook(book.id)}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
