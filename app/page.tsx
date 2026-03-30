"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import  LibraryButton  from "@/components/ui/button";

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  // Filter books by search
  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  // Add new book
  const handleAdd = () => {
    if (!title.trim() || !author.trim()) return;

    const newBook: Book = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([newBook, ...books]);
    setTitle("");
    setAuthor("");
  };

  // Remove book
  const handleRemove = (id: number) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Enter edit mode
  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  };

  // Save edited book
  const handleSaveEdit = (id: number) => {
    if (!editTitle.trim() || !editAuthor.trim()) return;

    setBooks(
      books.map((book) =>
        book.id === id
          ? { ...book, title: editTitle, author: editAuthor }
          : book
      )
    );

    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center">Library Manager</h1>

        {/* Search */}
        <Input
          placeholder="Search by title or author..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* Add Book Form */}
        <div className="flex gap-2 flex-col sm:flex-row">
          <Input
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <LibraryButton variant="add" onClick={handleAdd}>
            Add
          </LibraryButton>
        </div>

        {/* Books List */}
        <div className="space-y-4">
          {filteredBooks.length === 0 && (
            <p className="text-center text-gray-500">
              No books found.
            </p>
          )}

          {filteredBooks.map((book) => (
            <Card key={book.id}>
              <CardContent className="p-4 space-y-3">
                {editingId === book.id ? (
                  <>
                    <Input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <Input
                      value={editAuthor}
                      onChange={(e) => setEditAuthor(e.target.value)}
                    />

                    <div className="flex gap-2">
                      <LibraryButton
                        variant="add"
                        onClick={() => handleSaveEdit(book.id)}
                      >
                        Save
                      </LibraryButton>

                      <LibraryButton
                        variant="remove"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </LibraryButton>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold">
                        {book.title}
                      </h2>
                      <p className="text-gray-600">{book.author}</p>
                    </div>

                    <div className="flex gap-2">
                      <LibraryButton
                        variant="edit"
                        onClick={() => handleEdit(book)}
                      >
                        Edit
                      </LibraryButton>

                      <LibraryButton
                        variant="remove"
                        onClick={() => handleRemove(book.id)}
                      >
                        Remove
                      </LibraryButton>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}

