export type Genre =
  | "FICTION"
  | "NON_FICTION"
  | "SCIENCE"
  | "HISTORY"
  | "BIOGRAPHY"
  | "FANTASY";

export interface IBook {
  _id?: string;
  title: string;
  author: string;
  genre: Genre;
  isbn: string;
  description?: string;
  copies: number;
  available?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IBorrow {
  _id?: string;
  book: string;
  quantity: number;
  dueDate: string;
}


export interface IBookResponse {
  success: boolean;
  message: string;
  data: IBook[];
}

export interface IBookResponseSingle {
  success: boolean;
  message: string;
  data: IBook;
}

export interface IBorrowSummary {
  totalQuantity: number;
  book: {
    title: string;
    isbn: string;
  };
}


export interface IBorrowSummaryResponse {
  success: boolean;
  message: string;
  data: IBorrowSummary[];
}
