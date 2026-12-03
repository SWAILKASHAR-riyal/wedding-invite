// Small date helpers. They never use the browser time zone for display,
// so the server and the browser always print exactly the same text.

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function parseISO(iso) {
  const [d, t = "00:00"] = iso.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const [hh, mm] = t.split(":").map(Number);
  return { y, m, day, hh: hh || 0, mm: mm || 0 };
}

export function weekdayOf(iso) {
  const { y, m, day } = parseISO(iso);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, day)).getUTCDay()];
}

export function timeOf(iso) {
  const { hh, mm } = parseISO(iso);
  const h12 = hh % 12 || 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`;
}

export function dateLong(iso) {
  const { y, m, day } = parseISO(iso);
  return `${MONTHS[m - 1]} ${day}, ${y}`;
}

export function dateShort(iso) {
  const { y, m, day } = parseISO(iso);
  return `${MONTHS[m - 1].slice(0, 3)} ${day}, ${y}`;
}

export function dateTimeShort(iso) {
  return `${dateShort(iso)}, ${timeOf(iso)}`;
}

export function toLocalDate(iso) {
  const { y, m, day, hh, mm } = parseISO(iso);
  return new Date(y, m - 1, day, hh, mm, 0);
}
