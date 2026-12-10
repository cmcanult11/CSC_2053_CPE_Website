// Small date helpers for booking appointments.
// Dates are stored as "YYYY-MM-DD" strings (that's what <input type="date"> gives us).

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Today's date as "YYYY-MM-DD" in the user's own time zone
export function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// "2026-12-08" -> "Tue"
export function dayOfWeek(dateString) {
  // Adding T00:00:00 makes JavaScript read it as local time, not UTC
  return DAY_NAMES[new Date(dateString + "T00:00:00").getDay()];
}

// "2026-12-08" -> "Tue, Dec 8"
export function formatDate(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
