import type { Attendance } from "@/types/user";

interface StatCardProps {
  card: Attendance[];
}
function AttendanceSummary({ card }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      {card.map((card, index) => (
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-10">
        <h1 className="text-sm font-medium text-slate-500">{card.status}</h1>
        <p className="text-3xl font-bold text-slate-900">{card.employeeId}</p>
        <p className="text-slate-500">{card.date}</p>
      </div>
       ))} 
    </div>
  );
}

export default AttendanceSummary;
