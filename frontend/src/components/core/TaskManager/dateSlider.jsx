import React, { useEffect, useState } from "react";
import { MdOutlineArrowBackIosNew,MdOutlineArrowForwardIos } from "react-icons/md";


export default function DateSlider({ selectedDate, onDateChange }) {
  const visibleRange = 12; // number of dates to show (odd number)
  const halfRange = Math.floor(visibleRange / 2);

  const [centerDate, setCenterDate] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const [dates, setDates] = useState([]);

  useEffect(() => {
    generateDates(centerDate);
  }, [centerDate]);

  const generateDates = (center) => {
    let temp = [];

    for (let i = -halfRange; i <= halfRange; i++) {
      const d = new Date(center);
      d.setDate(center.getDate() + i);
      temp.push(d);
    }

    setDates(temp);
  };

  const moveLeft = () => {
    const newCenter = new Date(centerDate);
    newCenter.setDate(centerDate.getDate() - 1);  // shift by ONE day
    setCenterDate(newCenter);
  };

  const moveRight = () => {
    const newCenter = new Date(centerDate);
    newCenter.setDate(centerDate.getDate() + 1); // shift by ONE day
    setCenterDate(newCenter);
  };

  const isSameDay = (d1, d2) =>
    d1.toDateString() === d2.toDateString();

  const formatDay = (d) =>
    d.toLocaleDateString("en-US", { weekday: "short" });

  const formatDate = (d) =>
    d.toLocaleDateString("en-US", { day: "numeric" });

  return (
    <div className="relative flex items-center w-full my-4">

      {/* LEFT ARROW */}
      <button
        onClick={moveLeft}
        className="absolute left-0 z-10 bg-cream-100 shadow rounded-full px-3 py-2 hover:bg-gray-100"
      >
        <MdOutlineArrowBackIosNew />
      </button>

      {/* DATES */}
      <div className="flex gap-1 overflow-hidden w-full justify-center px-10">
        {dates.map((date, index) => (
          <div
            key={index}
            onClick={() => onDateChange(new Date(date))}
            className={`cursor-pointer  text-center px-4 py-2 rounded-full min-w-[70px] transition-all
              ${
                isSameDay(date, selectedDate)
                  ? "bg-cream-600 text-black font-semibold scale-100"
                  : "bg-cream-100 text-black hover:bg-cream-100"
              }
            `}
          >
            <div className="text-sm">{formatDay(date)}</div>
            <div className="text-xl">{formatDate(date)}</div>
          </div>
        ))}
      </div>

      {/* RIGHT ARROW */}
      <button
        onClick={moveRight}
        className="absolute right-0 z-10 bg-white shadow rounded-full px-3 py-2 hover:bg-gray-100"
      >
       <MdOutlineArrowForwardIos />
      </button>
    </div>
  );
}
