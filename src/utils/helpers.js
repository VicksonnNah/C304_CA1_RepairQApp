import { categories, coaches } from "../data/mockData";

// "2026-12-27" -> "Sun, 27 Dec 2026"
export function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-SG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getCategory(categoryId) {
  return categories.find((category) => category.id === categoryId);
}

export function getCoachName(coachId) {
  const coach = coaches.find((c) => c.id === coachId);
  return coach ? coach.name : "Unassigned";
}

// Every ticket uses one slot, including no-shows
export function countTicketsForEvent(tickets, eventId) {
  return tickets.filter((ticket) => ticket.eventId === eventId).length;
}
