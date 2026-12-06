import { initialShifts } from "@/data/shifts";
import { useState, useEffect } from "react";
export default function ShiftList() {
  const [status, setStatus] = useState<
    "all" | "scheduled" | "completed" | "cancelled"
  >("all");

  const [selectedDate, setSelectedDate] = useState<string>("");
  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0];
    setSelectedDate(currentDate);
  }, []);

  const filterShifts = initialShifts.filter((shift) => {
    const matchDate = !selectedDate || selectedDate === shift.date;
    const matchStatus =
      status === "all" || status === shift.status.toLocaleLowerCase();
    return matchDate && matchStatus;
  });

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <select
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        value={status}
        onChange={(e) =>
          setStatus(
            e.target.value as "all" | "scheduled" | "completed" | "cancelled",
          )
        }
      >
        <option value="all">All Statuses</option>
        <option value="scheduled">Scheduled</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <input
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      ></input>
      <button
        onClick={() => setSelectedDate("")}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
      >
        All Dates
      </button>
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">Employee</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Start Time</th>
            <th className="px-4 py-3 font-medium">End Time</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {filterShifts.map((shift) => (
            <tr
              className="border-b border-gray-100 hover:bg-gray-50"
              key={shift.id}
            >
              <td className="px-4 py-3 text-gray-700">{shift.employeeName}</td>
              <td className="px-4 py-3 text-gray-700">{shift.date}</td>
              <td className="px-4 py-3 text-gray-700">{shift.startTime}</td>
              <td className="px-4 py-3 text-gray-700">{shift.endTime}</td>
              <td className="px-4 py-3 text-gray-700">
                {" "}
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    shift.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : shift.status === "Scheduled"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {shift.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
