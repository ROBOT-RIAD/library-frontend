import { useGetBookQuery } from "@/redux/api/baseApi";
import { useParams, Link } from "react-router-dom";

export default function BookDetailPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetBookQuery(id!);
  const book = data?.data;

  if (isLoading) return <div>Loading book details...</div>;
  if (isError || !book) return <div>Book not found</div>;

  return (
    <div className="max-w-2xl mt-15 mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4">{book.title}</h1>

      <div className="mb-2">
        <span className="font-semibold">Author:</span> {book.author}
      </div>

      <div className="mb-2">
        <span className="font-semibold">ISBN:</span> {book.isbn}
      </div>

      <div className="mb-2">
        <span className="font-semibold">Genre:</span> {book.genre}
      </div>

      <div className="mb-2 flex items-center gap-2">
        <span className="font-semibold">Copies:</span> {book.copies}
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            book.copies > 0
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {book.copies > 0 ? "Available" : "Out of stock"}
        </span>
      </div>

      {book.description && (
        <p className="mt-4 text-gray-700">{book.description}</p>
      )}

      <div className="mt-6 flex gap-3">
        <Link
          to={`/edit-book/${book._id}`}
          className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 transition"
        >
          Edit
        </Link>
        <Link
          to={`/borrow/${book._id}`}
          className="px-4 py-2 bg-green-100 text-green-800 rounded hover:bg-green-200 transition"
        >
          Borrow
        </Link>
        <Link
          to="/"
          className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 transition"
        >
          Back
        </Link>
      </div>
    </div>
  );
}
