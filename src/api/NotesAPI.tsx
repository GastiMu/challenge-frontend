import { isAxiosError } from "axios";
import { api } from "../config/axios";
import type { Note, ApiResponse } from "../types";

// Service para llamar APIs de backend
export async function getNotes() {
  try {
    const response = await api.get(`/api/notes`);
    const json: ApiResponse<Note[]> = await response.data;
    if (json.success) {
      return json.data;
    } else {
      throw new Error(json.message || "No hay respuesta del servidor");
    }
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
    throw error;
  }
}

export async function postNote(title: string): Promise<Note> {
  try {
    const response = await api.post(`/api/notes`, { title });
    const json: ApiResponse<Note> = await response.data;
    if (json.success && json.data) {
      return json.data;
    } else {
      throw new Error(json.message || "No hay respuesta del servidor");
    }
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      // Si el backend responde con errors (array)
      if (error.response.data?.errors?.[0]?.msg) {
        throw new Error(error.response.data.errors[0].msg);
      }
      // Si responde con error (string)
      if (error.response.data?.error) {
        throw new Error(error.response.data.error);
      }
    }
    throw error;
  }
}
