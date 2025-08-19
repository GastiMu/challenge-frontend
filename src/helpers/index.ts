export function validateTitle(title: string): string | null {
  const trimmed = title.trim();
  if (!trimmed) return "El título no puede ser vacío.";
  if (/<script.*?>.*?<\/script>/i.test(trimmed))
    return "El título contiene contenido peligroso.";
  return null;
}
