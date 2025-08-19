import type { Note } from "../types";

type ListNotesProps = {
  data: Note[];
};

export const ListNotes = ({ data }: ListNotesProps): React.ReactNode => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4 p-2">
      {data.length === 0 ? (
        <div className="text-gray-500 p-4">No hay notas</div>
      ) : (
        data.map((note) => (
          <div
            key={note.id}
            className="bg-yellow-100 border border-yellow-300 rounded-lg shadow-md p-4 min-h-[100px] flex flex-col justify-between"
          >
            <span className="font-semibold text-yellow-900">{note.title}</span>
            <span className="text-xs text-yellow-700 mt-2">
              Creado: {new Date(note.createdAt).toLocaleString()}
            </span>
          </div>
        ))
      )}
    </div>
  );
};
