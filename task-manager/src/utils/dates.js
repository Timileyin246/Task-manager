// Returns today's date as "YYYY-MM-DD" (the format <input type="date"> uses)
export const today = () => new Date().toLocaleDateString("en-CA");

// Turns "2026-12-15" into a short label like "Dec 15"
export const fmt = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });