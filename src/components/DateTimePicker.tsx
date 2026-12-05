import { useState } from "react";
import { RiCalendarLine } from "react-icons/ri";
import Calendar from "./Calendar";
import ClickAwayListener from "@mui/material/ClickAwayListener";

export interface DateTimePickerProps {
  onDateChange: (value: Date | null) => void;
  onTimeChange: (value: string) => void;
  selectedDate: Date | null;
  selectedTime: string;
}

const DateTimePicker = ({
  onDateChange,
  onTimeChange,
  selectedDate,
  selectedTime,
}: DateTimePickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const formatTime = (time: string) => {
    const [h, m] = time.split(":").map(Number);

    const period = h > 12 ? "PM" : "AM";

    const formattedHours = h % 12 || 12;

    return `${String(formattedHours).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
  };

  return (
    <ClickAwayListener onClickAway={() => setIsOpen(false)}>
      <div className="outline-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer w-full border border-slate-300 px-2 py-1 rounded-md flex justify-between items-center"
          >
            <span>
              {selectedDate
                ? `${String(selectedDate.getDate()).padStart(2, "0")} ${selectedDate.toLocaleString("en-US", { month: "short" })}, ${selectedDate.getFullYear()}${selectedTime ? ` at ${formatTime(selectedTime)}` : ""}`
                : "Select Date & Time"}
            </span>
            <RiCalendarLine />
          </button>
          {isOpen && (
            <Calendar
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              isOpen={setIsOpen}
              onDateChange={onDateChange}
              onTimeChange={onTimeChange}
            />
          )}
        </div>
      </div>
    </ClickAwayListener>
  );
};

export default DateTimePicker;
