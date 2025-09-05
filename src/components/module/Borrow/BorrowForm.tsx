import {useBorrowBookMutation,useGetBookQuery,useUpdateBookMutation} from "@/redux/api/baseApi";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function BorrowForm() {
  const { bookId } = useParams();
  const { data, isLoading, isError } = useGetBookQuery(bookId!);
  const [borrowBook] = useBorrowBookMutation();
  const [updateBook] = useUpdateBookMutation();
  const navigate = useNavigate();

  
  const getDefaultDueDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5); 
    return date.toISOString().slice(0, 10);
  };

  const [quantity, setQuantity] = useState(1);
  const [dueDate, setDueDate] = useState(getDefaultDueDate);

  if (isLoading) return <div>Loading book...</div>;
  if (isError || !data?.data) return <div>Book not found</div>;

  const book = data.data;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (quantity <= 0 || quantity > book.copies) {
      return alert("Invalid quantity");
    }

    try {
      const borrowResponse = await borrowBook({
        book: book._id!,
        quantity,
        dueDate,
      }).unwrap();

      console.log("Borrow response:", borrowResponse);

      const updatedCopies = book.copies - quantity;
      await updateBook({
        id: book._id!,
        body: { ...book, copies: updatedCopies, available: updatedCopies > 0 },
      }).unwrap();

      alert("Book borrowed successfully");
      navigate("/borrow-summary");
    } catch (err: any) {
      console.error(err);
      alert(err?.data?.message || "Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md space-y-4"
    >
      <h2 className="text-2xl font-semibold mb-4">Borrow “{book.title}”</h2>

      <div>
        <label className="block font-medium mb-1">
          Quantity (max {book.copies})
        </label>
        <input
          type="number"
          min={1}
          max={book.copies}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <div>
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
        >
          Borrow
        </button>
      </div>
    </form>
  );
}
