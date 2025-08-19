export type Note = {
  id: string;
  title: string;
  createdAt: string;
};

export type NoteForm = Pick<Note, "title">;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}