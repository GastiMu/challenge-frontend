import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getNotes } from "../api/NotesAPI";
import { ListNotes } from "../components/ListNotes";
import { AddNote } from "../components/AddNote";
import { useNotesStore } from "../store";

export const AppLayout = (): React.ReactNode => {
  const { data, isLoading, isError } = useQuery({
    queryFn: getNotes,
    queryKey: ["notes"],
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const notes = useNotesStore((state) => state.notes);
  const setNotes = useNotesStore((state) => state.setNotes);

  useEffect(() => {
    if (data) setNotes(data);
  }, [data, setNotes]);

  if (isLoading) return <div className="p-4">Cargando...</div>;
  if (isError)
    return <div className="p-4">Error obteniendo data, compruebe conexión</div>;

  return (
    <main className="mx-auto p-4">
      <AddNote />
      <ListNotes data={notes ?? []} />
    </main>
  );
};
