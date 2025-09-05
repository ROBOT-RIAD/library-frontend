import { useDeleteBookMutation } from "@/redux/api/baseApi";
import type { IBook } from "@/types";
import { Link, useNavigate } from "react-router-dom";

export default function BookRowActions({ book }: { book: IBook }) {
  const navigate = useNavigate();
  const [deleteBook] = useDeleteBookMutation();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this book?")) return;
    try {
      await deleteBook(book._id!).unwrap();
      alert("Book deleted successfully");
    } catch (err: any) {
      console.error(err);
      alert(err?.data?.message || "Failed to delete book");
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Link
        to={`/books/${book._id}`}
        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded hover:bg-blue-200 transition"
      >
        View
      </Link>

      <Link
        to={`/edit-book/${book._id}`}
        className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded hover:bg-yellow-200 transition"
      >
        Edit
      </Link>

      <button
        onClick={() => navigate(`/borrow/${book._id}`)}
        className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded hover:bg-green-200 transition"
      >
        Borrow
      </button>

      <button
        onClick={handleDelete}
        className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded hover:bg-red-200 transition"
      >
        Delete
      </button>
    </div>
  );
}
