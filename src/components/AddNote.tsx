import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postNote } from "../api/NotesAPI";
import { validateTitle } from "../helpers";
import { ErrorMessage } from "./ErrorMessage";
import { useNotesStore } from "../store";
import type { Note } from "../types";

export const AddNote = () => {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const [error, setError] = useState<string>("");
  const queryClient = useQueryClient();

  const addNote = useNotesStore((state) => state.addNote);

  const mutation = useMutation({
    mutationFn: postNote,
    onSuccess: (newNote: Note) => {
      addNote(newNote);
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setTitle("");
      setShowForm(false);
      setError("");
    },
    onError: (err: unknown) => {
      if (err instanceof Error) setError(`Error: ${err.message}`);
      else setError("Error creando nota");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errorMsg = validateTitle(title);
    if (errorMsg) {
      setError(`Error: ${errorMsg}`);
      return;
    }
    mutation.mutate(title.trim());
  };

  return (
    <div className="p-2 mb-4">
      {!showForm ? (
        <button
          className="flex items-center gap-2 text-yellow-300 hover:bg-yellow-600 bg-yellow-900 font-semibold px-4 py-2 rounded shadow transition"
          onClick={() => setShowForm(true)}
        >
          <FaPlus />
          Agregar nota
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2 items-start sm:items-center mt-2"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de nota"
            className="border border-yellow-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300 w-full sm:w-auto"
            maxLength={80}
            autoFocus
          />
          <button
            type="submit"
            className="bg-yellow-300 hover:bg-yellow-400 text-yellow-900 font-semibold px-4 py-2 rounded shadow transition"
          >
            Agregar
          </button>
          <button
            type="button"
            className="bg-gray-100 hover:bg-gray-200 ml-2 font-semibold text-gray-500 px-4 py-2 rounded shadow transition"
            onClick={() => {
              setShowForm(false);
              setTitle("");
              setError("");
            }}
          >
            Cancelar
          </button>
          {error && <ErrorMessage>{error}</ErrorMessage>}
        </form>
      )}
    </div>
  );
};
