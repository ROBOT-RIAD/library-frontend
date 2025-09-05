import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {  IBook,  IBorrow , IBookResponse,IBookResponseSingle ,IBorrowSummaryResponse } from "@/types";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api" }),

  tagTypes: ["Books", "Borrows"],

  endpoints: (builder) => ({

    getBooks: builder.query<IBookResponse, void>({
      query: () => "/books",
      providesTags: ["Books"],
    }),

    getBook: builder.query<IBookResponseSingle, string>({
      query: (id) => `/books/${id}`,
      providesTags: (_, __, id) => [{ type: "Books", id }],
    }),

    createBook: builder.mutation<IBookResponseSingle, Partial<IBook>>({
      query: (body) => ({ url: "/books", method: "POST", body }),
      invalidatesTags: ["Books"],
    }),

    updateBook: builder.mutation<IBook, { id: string; body: Partial<IBook> }>({
      query: ({ id, body }) => ({ url: `/books/${id}`, method: "PUT", body }),
      invalidatesTags: (_, __, { id }) => [
        { type: "Books", id },
        "Books",
      ],
    }),

    deleteBook: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({ url: `/books/${id}`, method: "DELETE" }),
      invalidatesTags: ["Books"],
    }),

    borrowBook: builder.mutation<IBorrow, Partial<IBorrow>>({
      query: (body) => ({ url: "/borrow", method: "POST", body }),
      invalidatesTags: ["Borrows", "Books"],
    }),

    getBorrowSummary: builder.query<IBorrowSummaryResponse, void>({
      query: () => "/borrow",
      providesTags: ["Borrows"],
    }),

  }),
});


export const {useGetBooksQuery,useGetBookQuery,useCreateBookMutation,useUpdateBookMutation,useDeleteBookMutation,useBorrowBookMutation,useGetBorrowSummaryQuery,} = baseApi;
