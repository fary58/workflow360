"use client";

import { initialShifts } from "@/data/shifts";
import { useState, useEffect } from "react";
import { formatTime } from "@/utils/formatTime";

type ShiftStatus = "all" | "scheduled" | "completed" | "cancelled";

export default function ShiftList() {
  const [status, setStatus] = useState<ShiftStatus>("all");
  const [selectedDate, setSelectedDate] = useState<string>("");

  function getLocalDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  useEffect(() => {
    setSelectedDate(getLocalDate);
  }, []);

  const filterShifts = initialShifts.filter((shift) => {
    const matchDate = !selectedDate || selectedDate === shift.date;

    const matchStatus =
      status === "all" || status === shift.status.toLowerCase();

    return matchDate && matchStatus;
  });

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <select
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value as ShiftStatus)}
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
        />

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
            <th className="px-4 py-3 font-medium">Start Time</th>
            <th className="px-4 py-3 font-medium">End Time</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>

        <tbody>
          {filterShifts.length > 0 ? (
            filterShifts.map((shift) => (
              <tr
                className="border-b border-gray-100 hover:bg-gray-50"
                key={shift.id}
              >
                <td className="px-4 py-3 text-gray-700">
                  {shift.employeeName}
                </td>

                <td className="px-4 py-3 text-gray-700">{shift.date}</td>

                <td className="px-4 py-3 text-gray-700">{formatTime(shift.startTime)}</td>

                <td className="px-4 py-3 text-gray-700">{formatTime(shift.endTime)}</td>

                <td className="px-4 py-3 text-gray-700">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      shift.status.toLowerCase() === "completed"
                        ? "bg-green-100 text-green-700"
                        : shift.status.toLowerCase() === "scheduled"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {shift.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                No shift records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
