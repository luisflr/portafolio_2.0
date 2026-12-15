import { ExperienceItem, ProjectItem } from "@/types/content";
import { formatDate } from "./utils";

export function mapExperienceItem(backendItem: any): ExperienceItem {
  return {
    role: backendItem.role,
    company: backendItem.company,
    initialDate: formatDate(backendItem.initial_date),
    endDate: formatDate(backendItem.end_date),
    description: backendItem.description,
    achievements: backendItem.achievements,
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
    year: backendItem.year,
  };
}

// Ordena por año (más reciente primero) y, dentro del mismo año, por `order` descendente.
// Los proyectos sin año válido van al final.
export function compareProjects(a: ProjectItem, b: ProjectItem): number {
  const yearA = parseInt(a.year ?? "", 10);
  const yearB = parseInt(b.year ?? "", 10);
  const safeA = Number.isNaN(yearA) ? -Infinity : yearA;
  const safeB = Number.isNaN(yearB) ? -Infinity : yearB;
  if (safeA !== safeB) return safeB > safeA ? 1 : -1;
  return b.order - a.order;
}
