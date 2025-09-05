import { useGetBooksQuery } from "@/redux/api/baseApi";
import type { IBook } from "@/types";
import BookRowActions from "./BookRowActions";

export default function BookTable() {
  const { data, isLoading, isError } = useGetBooksQuery();
  const books = data?.data || [];

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading books.</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Library Books</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md border border-gray-200">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Author</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Genre</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ISBN</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Copies</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Available</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b: IBook, idx: number) => (
              <tr
                key={b._id}
                className={`border-t hover:bg-gray-50 transition-colors ${
                  idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="px-4 py-2 whitespace-nowrap">{b.title}</td>
                <td className="px-4 py-2 whitespace-nowrap">{b.author}</td>
                <td className="px-4 py-2 whitespace-nowrap">{b.genre}</td>
                <td className="px-4 py-2 whitespace-nowrap">{b.isbn}</td>
                <td className="px-4 py-2 whitespace-nowrap">{b.copies}</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  {b.copies > 0 ? (
                    <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                      Yes
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">
                      No
                    </span>
                  )}
                </td>
                <td className="px-4 py-2 whitespace-nowrap">
                  <BookRowActions book={b} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
