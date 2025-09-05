import { createBrowserRouter } from "react-router";
import App from "@/App";
import BooksPage from "@/pages/books";
import CreateBookPage from "@/pages/CreateBookPage";
import EditBookPage from "@/pages/EditBookPage";
import BookDetailPage from "@/pages/BookDetailPage";
import BorrowPage from "@/pages/BorrowPage";
import BorrowSummaryPage from "@/pages/BorrowSummaryPage";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index:true,
        Component: BooksPage,
      },
      {
        path: "/create-book",
        Component: CreateBookPage,
      },
      {
        path: "/books/:id",
        Component: BookDetailPage,
      },
      {
        path: "/edit-book/:id",
        Component: EditBookPage,
      },
      {
        path: "/borrow/:bookId",
        Component: BorrowPage,
      },
      {
        path: "/borrow-summary",
        Component: BorrowSummaryPage,
      },
    ],
  },
]);

export default router;
