import BookForm from "@/components/module/Books/BookForm";
import { useCreateBookMutation } from "@/redux/api/baseApi";
import { useNavigate } from "react-router-dom";


export default function CreateBookPage() {
  const [createBook] = useCreateBookMutation();
  const navigate = useNavigate();

  async function handleSubmit(payload: any) {
    const body = { ...payload, available: payload.copies > 0 };
    await createBook(body).unwrap();
    navigate("/");
  }

  return (
    <div>
      <BookForm onSubmit={handleSubmit} submitLabel="Create" />
    </div>
  );
}
