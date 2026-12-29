export const CITIES = ["Pune", "Mumbai", "Bengaluru"];

// India time ke hisaab se aaj + days, YYYY-MM-DD format mein
export function dateFromToday(days) {
  return new Date(Date.now() + 5.5 * 3600000 + days * 86400000).toISOString().slice(0, 10);
}
