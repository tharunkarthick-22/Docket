import { useState } from "react";
import { months } from "./Calendar.tsx";

interface Props {
  selectedDate: Date;
  selectedDay: string[];
  onTimeChange: (value: string) => void;
  showTimePicker: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTime:string
}

const TimePicker = (props: Props) => {
  const { isOpen, onTimeChange, showTimePicker, selectedDate, selectedDay, selectedTime } =
    props;

  const [hours, setHours] = useState<string>(() =>
    selectedTime
      ? String(Number(selectedTime.split(":")[0]) % 12 || 12)
      : "12",
  );

  const [minutes, setMinutes] = useState<string>(() =>
    selectedTime ? selectedTime.split(":")[1] : "00",
  );

  const [period, setPeriod] = useState<"AM" | "PM">(()=>{
    if(!selectedTime) return "AM"

    const hour = Number(selectedTime.split(":")[0])
    return hour>=12 ? "PM" : "AM"
  });

  const handleTimeChange = () => {
    const hrs = Number(hours);
    const min = Number(minutes);

    let convertedHours = hrs;

    if (
      hours.trim() === "" ||
      minutes.trim() === "" ||
      !Number.isInteger(hrs) ||
      !Number.isInteger(min) ||
      hrs < 0 ||
      hrs > 12 ||
      min < 0 ||
      min > 59
    ) {
      alert("Please enter a valid time!");
      return;
    }

    if (period === "AM" && hrs === 12) {
      convertedHours = 0;
    } else if (period === "PM" && hrs !== 12) {
      convertedHours += 12;
    }

    const formattedTime = `${String(convertedHours).padStart(2, "0")}:${String(min).padStart(2, "0")}`;

    onTimeChange(formattedTime);
    showTimePicker(false);
    isOpen(false);
  };

  return (
    <div className="absolute w-full bg-white rounded-md top-0 left-0 z-50 h-full pt-5 flex flex-col gap-2 justify-between container shadow-lg">
      <div className="header flex flex-wrap justify-between items-center mx-3">
        <span className="text-lg md:text-xl font-semibold">{`${selectedDay[selectedDate.getDay()]} `}</span>
        <span className="text-sm md:text-md">
          {`${selectedDate.getDate()} - ${months[selectedDate.getMonth()].slice(0, 3)}, ${selectedDate.getFullYear()}`}
        </span>
      </div>
      <div className="main mx-3 flex flex-col items-center gap-3">
        <div className="flex gap-2">
          <h5 className="text-lg">Time : </h5>
          <div>
            <input
              type="number"
              min={1}
              max={12}
              step={1}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="border-2 border-sky-200 rounded-md outline-0 px-2 py-1 mr-4 hover:border-blue-300 focus:border-blue-300 transistion-all duration-200 ease-in no-spinner"
            />
            <input
              type="number"
              min={0}
              max={59}
              step={1}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="border-2 border-sky-200 rounded-md outline-0 px-2 py-1 mr-4 hover:border-blue-300 focus:border-blue-300 transistion-all duration-200 ease-in no-spinner"
            />
            <select
              name="period"
              id="period"
              value={period}
              className="border-2 border-sky-200 rounded-md outline-0 px-2 py-1 mr-4 hover:border-blue-300 focus:border-blue-300 transistion-all duration-200 ease-in no-spinner"
              onChange={(e) => setPeriod(e.target.value as "AM" | "PM")}
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>
      </div>
      <div className=" flex justify-center">
        <button
          onClick={handleTimeChange}
          type="button"
          className=" bg-sky-300 p-2 my-3 rounded-md cursor-pointer hover:bg-sky-400 transistion-colors duration-200 ease-in"
        >
          Confirm Time
        </button>
      </div>
    </div>
  );
};

export default TimePicker;
