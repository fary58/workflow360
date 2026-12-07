export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);

  const period = hour >= 12 ? "PM" : "AM";
  const newHour = hour % 12 || 12;

  return `${newHour}:${minutes} ${period}`;
}