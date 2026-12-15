import { ExperienceItem, ProjectItem } from "@/types/content";
import { formatDate } from "./utils";

export function mapExperienceItem(backendItem: any): ExperienceItem {
  return {
    role: backendItem.role,
    company: backendItem.company,
    initialDate: formatDate(backendItem.initial_date),
    endDate: formatDate(backendItem.end_date),
    description: backendItem.description,
    // Convierte las secuencias literales "\n" en saltos de línea reales.
    achievements: (backendItem.achievements ?? []).map((a: string) =>
      String(a).replace(/\\n/g, "\n"),
    ),
    stack: backendItem.stack,
    order: backendItem.order,
  };
}

export function mapProjects(backendItem: any): ProjectItem {
  return {
    title: backendItem.name,
    description: backendItem.description,
    stack: backendItem.stack,
    typeProject: backendItem.type_project,
    image: backendItem.image_url,
    demoUrl: backendItem.demo_url,
    codeUrl: backendItem.code_url,
    order: backendItem.order,
    platform: backendItem.platform,
    role: backendItem.role,
    team: backendItem.team,
    status: backendItem.status,
    // El backend puede mandar el año como número: lo normalizamos a string.
    year: backendItem.year != null ? String(backendItem.year) : undefined,
  };
}

// Extrae el primer año de 4 dígitos de un texto ("2024", "Aug 2021"...).
// Sin año válido devuelve -Infinity para que el elemento vaya al final.
function extractYear(value?: string | number | null): number {
  if (typeof value === "number") return value;
  const match = typeof value === "string" ? value.match(/\d{4}/) : null;
  return match ? Number(match[0]) : -Infinity;
}

// Ordena por año (más reciente primero) y, dentro del mismo año, por `order` descendente.
function compareByYearThenOrder(
  a: { year?: string | number; order: number },
  b: { year?: string | number; order: number },
): number {
  const yearA = extractYear(a.year);
  const yearB = extractYear(b.year);
  if (yearA !== yearB) return yearB > yearA ? 1 : -1;
  return b.order - a.order;
}

export function compareProjects(a: ProjectItem, b: ProjectItem): number {
  return compareByYearThenOrder(a, b);
}

// En experiencias el año se toma de la fecha de inicio.
export function compareExperiences(a: ExperienceItem, b: ExperienceItem): number {
  return compareByYearThenOrder(
    { year: a.initialDate, order: a.order },
    { year: b.initialDate, order: b.order },
  );
}
