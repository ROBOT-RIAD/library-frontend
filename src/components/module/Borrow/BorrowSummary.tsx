import { useGetBorrowSummaryQuery } from "@/redux/api/baseApi";
import { useMemo } from "react";

export default function BorrowSummary() {
  const {
    data: borrowData,
    isLoading: borrowLoading,
    isError: borrowError,
  } = useGetBorrowSummaryQuery();

  const summary = useMemo(() => {
    if (!borrowData?.data) return [];

    return borrowData.data.map((borrow, index) => ({
      bookKey: `${borrow.book.isbn}-${index}`,
      total: borrow.totalQuantity,
      title: borrow.book.title,
      isbn: borrow.book.isbn,
    }));
  }, [borrowData]);

  if (borrowLoading) return <div>Loading borrow summary...</div>;
  if (borrowError) return <div>Error loading summary</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Borrow Summary</h2>

      {summary.length === 0 ? (
        <div className="text-gray-500">No borrow records found</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left border-b">Title</th>
                <th className="px-4 py-2 text-left border-b">ISBN</th>
                <th className="px-4 py-2 text-left border-b">Total Borrowed</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((s) => (
                <tr key={s.bookKey} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{s.title}</td>
                  <td className="px-4 py-2 border-b">{s.isbn}</td>
                  <td className="px-4 py-2 border-b">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      {s.total}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
