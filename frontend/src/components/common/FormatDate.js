import React from "react";

// Utility function
function formatDDMonthYYYY(date) {
  const day = date.day;
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.year;
  return `${day} ${month} ${year}`;
}

export default function FormatDate({ selectedDate }) {
  return (
    <div className="text-sm ">
      {formatDDMonthYYYY(selectedDate)}
    </div>
  );
}
