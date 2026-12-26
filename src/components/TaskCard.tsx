import DateTimePicker from "./DateTimePicker";
import PriorityDropdown from "./PriorityDropdown";
import { RiCloseLine } from "react-icons/ri";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import toast from "react-hot-toast";
import { useContext, useEffect, useState } from "react";
import { TaskContext } from "./UserContext";
import { FaS } from "react-icons/fa6";

interface Props {
  setIsClicked: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTask: number | null;
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

interface NewTask {
  name: string;
  date: Date | null;
  priority: string;
  time: string;
}

// {
//       id: 1,
//       name: "Meet a Friend",
//       time: "15:30",
//       date: "05 Aug, 2026",
//       priority: "Medium",
//     },

const TaskCard = ({
  setIsClicked,
  selectedTask,
  isEditing,
  setIsEditing,
}: Props) => {
  const { taskDetails, setTaskDetails } = useContext(TaskContext);

  const editTask = taskDetails.find((task) => task.id === selectedTask);

  const convertToDate = (date: string): Date => {
    const [day, month, year] = date.split(" ");
    return new Date(`${month} ${day} ${year}`);
  };

  const [newTask, setNewTask] = useState<NewTask>({
    name: editTask?.name || "",
    date: editTask ? convertToDate(editTask.date) : null,
    priority: editTask?.priority || "",
    time: editTask?.time || "",
  });

  useEffect(() => {
    if (isEditing && editTask) {
      setNewTask({
        name: editTask.name,
        date: convertToDate(editTask.date),
        priority: editTask.priority,
        time: editTask.time,
      });
    } else {
      setNewTask({
        name: "",
        date: null,
        priority: "",
        time: "",
      });
    }
  }, [isEditing, selectedTask]);

  const handleTaskNameChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const nameValue = e.target.value;

    if (nameValue.length > 50) {
      toast.error("Task name cannot exceed 50 Characters");
      return;
    }

    setNewTask((prev) => ({ ...prev, name: nameValue }));
  };

  const handleAddTask = () => {
    if (!newTask.name.trim()) {
      toast.error("Please enter a Task name");
      return;
    }

    if (!newTask.priority) {
      toast.error("Please select Priority of the Event");
      return;
    }

    if (!newTask.date) {
      toast.error("Please Select a Date for the Event");
      return;
    }

    if (!newTask.time) {
      toast.error("Please select a time for the Event");
      return;
    }

    const task = {
      id: isEditing && selectedTask !== null ? selectedTask : Date.now(),
      name: newTask.name.trim(),
      time: newTask.time,
      priority: newTask.priority,
      date: `${String(newTask.date!.getDate()).padStart(2, "0")} ${newTask.date!.toLocaleString("en-US", { month: "short" })}, ${newTask.date!.getFullYear()}`,
      completed: isEditing && editTask ? editTask.completed : false,
    };

    if (isEditing && selectedTask !== null) {
      setTaskDetails((prev) =>
        prev.map((item) => (item.id === selectedTask ? task : item)),
      );
      toast.success("Task Updated Successfully");
    } else {
      setTaskDetails((prev) => [...prev, task]);
      toast.success("Task Added successfully");
    }
    setIsClicked(false);
    setIsEditing(false);
  };

  const handleClose = () => {
    setIsClicked(false);
    setIsEditing(false);
  };

  const handleComplete = (id: number): void => {
    const updateTask = taskDetails.map((task) =>
      task.id === id ? { ...task, completed: true } : task,
    );
    setTaskDetails(updateTask);
    setIsEditing(false);
    setIsClicked(false);
  };

  return (
    <ClickAwayListener onClickAway={() => handleClose()}>
      <div className="fixed inset-0 z-10 bg-black/40 flex justify-center pt-40 backdrop-blur-xs duration-150 ease-in">
        <div className="shadow-md shadow-gray-700-400-100 rounded-xl p-4 my-5 flex flex-col gap-2 w-11/12 md:w-3/4 lg:w-1/2 mt-5 h-fit bg-white">
          <div className="flex justify-between">
            <h3 className="text-xl md:text-2xl font-semibold">Task Details</h3>
            <button
              onClick={() => handleClose()}
              className="cursor-pointer outline-0"
            >
              <RiCloseLine size={25} />
            </button>
          </div>
          <form action="">
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <label className="font-medium" htmlFor="taskName">
                  Task name
                </label>
                <input
                  type="text"
                  name="taskName"
                  id="taskName"
                  value={newTask.name}
                  onChange={handleTaskNameChange}
                  placeholder="Enter a task"
                  className="border border-slate-300 outline-0 rounded-md px-2 py-1 placeholder:text-gray-500"
                />
              </div>
              <div className="relative flex flex-wrap gap-2 ">
                <div className="flex flex-col flex-[1_1_250px] gap-1 ">
                  <label className="font-medium" htmlFor="taskPriority">
                    Priority
                  </label>
                  <PriorityDropdown
                    selectedPriority={newTask.priority}
                    onChange={(value) =>
                      setNewTask((prev) => ({ ...prev, priority: value }))
                    }
                  />
                </div>
                <div className="flex flex-col flex-[1_1_250px] gap-1">
                  <label className="font-medium" htmlFor="taskDeadline">
                    Date & Time
                  </label>
                  <DateTimePicker
                    selectedDate={newTask.date}
                    selectedTime={newTask.time}
                    onDateChange={(value) =>
                      setNewTask((prev) => ({ ...prev, date: value }))
                    }
                    onTimeChange={(value) =>
                      setNewTask((prev) => ({ ...prev, time: value }))
                    }
                  />
                </div>
              </div>
            </div>
          </form>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => handleAddTask()}
              className="my-2 p-2 bg-sky-300 rounded-md font-semibold hover:bg-sky-400 cursor-pointer"
            >
              {isEditing ? "Update task" : "Create Task"}
            </button>
            {isEditing && selectedTask !== null && (
              <button
                type="button"
                onClick={() => handleComplete(selectedTask)}
                className="my-2 p-2 bg-sky-300 rounded-md font-semibold hover:bg-sky-400 cursor-pointer"
              >
                Mark as Completed
              </button>
            )}
            
          </div>
        </div>
      </div>
    </ClickAwayListener>
  );
};

export default TaskCard;
