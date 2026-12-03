import { toLocalDate } from "./format";

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

// Downloads a .ics file (opens in Apple / Google / Outlook calendar)
export function downloadCalendarFile(data) {
  const start = toLocalDate(data.dateISO);
  const end = new Date(start.getTime() + (data.durationHours || 3) * 3600 * 1000);
  const title = `Wedding of ${data.groom.name} & ${data.bride.name}`;
  const where = `${data.venue.name}, ${data.venue.address}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${stamp(start)}-wedding@invitation`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${where.replace(/,/g, "\\,")}`,
    "DESCRIPTION:We would be honored by your presence.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "save-the-date.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
