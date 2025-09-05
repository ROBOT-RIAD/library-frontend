
import { useParams, useNavigate } from "react-router-dom";

import { useGetBookQuery, useUpdateBookMutation } from "@/redux/api/baseApi";
import BookForm from "@/components/module/Books/BookForm";


export default function EditBookPage() {
  const { id } = useParams();
  const { data, isLoading } = useGetBookQuery(id!);
  const [updateBook] = useUpdateBookMutation();
  const navigate = useNavigate();
  const book = data?.data ;

  if (isLoading) return <div>Loading...</div>;
  if (!book) return <div>Not found</div>;

  async function handleSubmit(payload: any) {
    const body = { ...payload, available: payload.copies > 0 };
    await updateBook({ id: id!, body }).unwrap();
    navigate("/");
  }

  return (
    <div>
      <BookForm initial={book} onSubmit={handleSubmit} submitLabel="Update" />
    </div>
  );
}
