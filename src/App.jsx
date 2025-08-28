import React, { useMemo, useState } from "react";
import { BookOpen, Search, History, Folder, LayoutGrid } from "lucide-react";

const initialBooks = [
  { id: 1, title: "Everything I Never Told You", author: "Celeste Ng", category: "Fiction", cover: "https://m.media-amazon.com/images/I/81vpsIs58WL.jpg" },
  { id: 2, title: "All the Light We Cannot See", author: "Anthony Doerr", category: "Historical", cover: "https://m.media-amazon.com/images/I/91yA9Cqk2bL.jpg" },
  { id: 3, title: "Revival", author: "Stephen King", category: "Horror", cover: "https://m.media-amazon.com/images/I/81NczJ9n6FL.jpg" },
  { id: 4, title: "Big Little Lies", author: "Liane Moriarty", category: "Drama", cover: "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg" },
  { id: 5, title: "Station Eleven", author: "Emily St. John Mandel", category: "Sci-Fi", cover: "https://m.media-amazon.com/images/I/81j6gYbKfOL.jpg" },
  { id: 6, title: "The Bone Clocks", author: "David Mitchell", category: "Fantasy", cover: "https://m.media-amazon.com/images/I/91H0R9o7L6L.jpg" },
];

const categories = ["All", "Fiction", "Historical", "Drama", "Horror", "Sci-Fi", "Fantasy"];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [history, setHistory] = useState([]);
  const [borrowed, setBorrowed] = useState([]);

  const filtered = useMemo(() => {
    return initialBooks.filter((b) => {
      const matchesCategory = category === "All" || b.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  function borrow(book) {
    if (!borrowed.includes(book.id)) {
      setBorrowed((s) => [...s, book.id]);
      setHistory((h) => [{ type: "BORROW", book, date: new Date().toLocaleString() }, ...h]);
    }
  }

  function doReturn(book) {
    setBorrowed((s) => s.filter((id) => id !== book.id));
    setHistory((h) => [{ type: "RETURN", book, date: new Date().toLocaleString() }, ...h]);
  }

  return (
    <div className="h-screen w-full flex text-slate-800">
      {/* Sidebar */}
      <aside className="w-72 bg-sidebar text-white p-6 flex flex-col gap-6">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <BookOpen className="w-7 h-7" />
          <span>Library</span>
        </div>

        <nav className="flex flex-col gap-2">
          <div className="text-xs/5 uppercase/5 opacity-70 mb-1">Categories</div>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition ${
                category === c ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <Folder className="w-4 h-4" />
              <span>{c}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="text-sm font-semibold mb-2 flex items-center gap-2">
            <History className="w-4 h-4" /> Borrowing History
          </div>
          <div className="space-y-2 max-h-56 overflow-auto pr-2">
            {history.length === 0 && (
              <div className="text-xs text-white/70">No activity yet.</div>
            )}
            {history.map((h, i) => (
              <div key={i} className="text-xs bg-white/5 rounded-lg p-2">
                <div className="font-medium">{h.book.title}</div>
                <div className="opacity-80">{h.type} · {h.date}</div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Top bar */}
        <div className="bg-white rounded-2xl shadow-card p-3 flex items-center gap-2 mb-6">
          <Search className="w-5 h-5 text-slate-500" />
          <input
            placeholder="Search by title or author..."
            className="flex-1 outline-none text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="hidden md:flex items-center gap-2 text-slate-500 text-sm">
            <LayoutGrid className="w-4 h-4" />
            <span>{filtered.length} results</span>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">New Releases</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filtered.map((book) => {
            const isBorrowed = borrowed.includes(book.id);
            return (
              <div key={book.id} className="bg-white rounded-2xl shadow-card p-4 flex flex-col">
                <img src={book.cover} alt={book.title} className="w-full h-48 object-cover rounded-lg mb-3" />
                <div className="font-semibold text-sm line-clamp-2">{book.title}</div>
                <div className="text-xs text-slate-500 mb-1">{book.author}</div>
                <div className="text-xs text-blue-600 mb-3">{book.category}</div>
                {isBorrowed ? (
                  <button
                    className="mt-auto rounded-xl px-3 py-2 text-sm bg-red-500 text-white hover:opacity-90"
                    onClick={() => doReturn(book)}
                  >
                    Return
                  </button>
                ) : (
                  <button
                    className="mt-auto rounded-xl px-3 py-2 text-sm bg-blue-600 text-white hover:opacity-90"
                    onClick={() => borrow(book)}
                  >
                    Borrow
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
