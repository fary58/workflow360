"use client";

import { initialAttendance } from "@/data/attendance";
import { useState, useEffect } from "react";
import { formatTime } from "@/utils/formatTime";

export default function AttendanceList() {
  const [status, setStatus] = useState<"all" | "Present" | "Late" | "Absent">(
    "all",
  );

  const [selectedDate, setSelectedDate] = useState<string>("");

  function getLocalDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  useEffect(() => {
    setSelectedDate(getLocalDate());
  }, []);

  const filterAttendance = initialAttendance.filter((employee) => {
    const matchesStatus = status === "all" || employee.status === status;

    const matchesDate = !selectedDate || employee.date === selectedDate;

    return matchesStatus && matchesDate;
  });

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <input
          type="date"
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        <select
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value as "all" | "Present" | "Late" | "Absent")
          }
        >
          <option value="all">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Absent">Absent</option>
        </select>

        <button
          onClick={() => setSelectedDate("")}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        >
          All Dates
        </button>
      </div>

      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">Employee</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Check-in</th>
            <th className="px-4 py-3 font-medium">Check-out</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {filterAttendance.length > 0 ? (
            filterAttendance.map((attendance) => (
              <tr key={attendance.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 font-medium text-gray-900">
                  {attendance.employeeName}
                </td>

                <td className="px-4 py-4 text-gray-600">{attendance.date}</td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      attendance.status === "Present"
                        ? "bg-green-100 text-green-700"
                        : attendance.status === "Late"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {attendance.status}
                  </span>
                </td>

                <td className="px-4 py-4 text-gray-600">
                  {typeof attendance.checkIn === "string"
                    ? (formatTime(attendance.checkIn) ?? "—")
                    : "—"}{" "}
                </td>

                <td className="px-4 py-4 text-gray-600">
                  {typeof attendance.checkOut === "string"
                    ? (formatTime(attendance.checkOut) ?? "—")
                    : "—"}{" "}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                No attendance records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
