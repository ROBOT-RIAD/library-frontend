import type { Genre, IBook } from "@/types";
import React, { useState } from "react";

type Props = {
  initial?: Partial<IBook>;
  onSubmit: (payload: Partial<IBook>) => Promise<void>;
  submitLabel?: string;
};

const genres: Genre[] = [
  "FICTION",
  "NON_FICTION",
  "SCIENCE",
  "HISTORY",
  "BIOGRAPHY",
  "FANTASY",
];

export default function BookForm({
  initial = {},
  onSubmit,
  submitLabel = "Save",
}: Props) {
  const [form, setForm] = useState<Partial<IBook>>({
    title: initial.title || "",
    author: initial.author || "",
    genre: (initial.genre as Genre) || "FICTION",
    isbn: initial.isbn || "",
    description: initial.description || "",
    copies: initial.copies ?? 1,
    available: initial.available ?? true,
  });

  function update<K extends keyof IBook>(k: K, v: any) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md space-y-4"
    >
      <h2 className="text-2xl font-semibold mb-4">{submitLabel} Book</h2>

      <div>
        <label className="block font-medium mb-1">Title</label>
        <input
          required
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Author</label>
        <input
          required
          value={form.author}
          onChange={(e) => update("author", e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Genre</label>
        <select
          value={form.genre}
          onChange={(e) => update("genre", e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-medium mb-1">ISBN</label>
        <input
          required
          value={form.isbn}
          onChange={(e) => update("isbn", e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Copies</label>
        <input
          type="number"
          min={0}
          value={form.copies}
          onChange={(e) => update("copies", Number(e.target.value))}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={!!form.available}
          onChange={(e) => update("available", e.target.checked)}
          className="w-4 h-4 rounded focus:ring-2 focus:ring-blue-400"
        />
        <label className="font-medium">Available</label>
      </div>

      <div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
