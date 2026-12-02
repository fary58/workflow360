
import type { Attendance } from "@/types/user";

interface AttendanceSummaryProps {
  card: Attendance[];
}

function AttendanceSummary({ card }: AttendanceSummaryProps) {
  const total = card.length;

  const present = card.filter(
    (item) => item.status === "Present"
  ).length;

  const late = card.filter(
    (item) => item.status === "Late"
  ).length;

  const absent = card.filter(
    (item) => item.status === "Absent"
  ).length;

  const summaryCards = [
    {
      title: "Total Records",
      value: total,
      color: "text-slate-900",
    },
    {
      title: "Present",
      value: present,
      color: "text-green-600",
    },
    {
      title: "Late",
      value: late,
      color: "text-amber-600",
    },
    {
      title: "Absent",
      value: absent,
      color: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {summaryCards.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-xl border border-slate-200 shadow-sm p-6"
        >
          <h2 className="text-sm font-medium text-slate-500">
            {item.title}
          </h2>

          <p className={`text-3xl font-bold mt-3 ${item.color}`}>
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AttendanceSummary;
