import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto p-3 flex justify-between items-center">
        <div className="font-bold">Library</div>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">
            All Books
          </Link>
          <Link to="/create-book" className="hover:underline">
            Add Book
          </Link>
          <Link to="/borrow-summary" className="hover:underline">
            Borrow Summary
          </Link>
        </div>
      </div>
    </nav>
  );
}
