import React, { useContext, useState } from "react";
import TaskCard from "./TaskCard";
import { RiEditBoxLine, RiDeleteBin6Line } from "react-icons/ri";
import { TaskContext } from "./UserContext";

const Content: React.FC = () => {
  const [isClicked, setIsClicked] = useState<boolean>(false);

  const [isEditing, setIsEditing] = useState<boolean>(false);

  const [selectedTask, setSelectedTask] = useState<number | null>(null);

  const { taskDetails, setTaskDetails } = useContext(TaskContext);

  const timeFrame = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const formattedHours = h % 12 || 12;
    return `${String(formattedHours).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
  };

  const handleDelete = (id: number): void => {
    const newListOfTasks = taskDetails.filter((task) => task.id !== id);
    setTaskDetails(newListOfTasks);
  };

  const handleEdit = (id: number): void => {
    setSelectedTask(id);
    setIsClicked(true);
    setIsEditing(true);
  };

  const handleAddTask = () => {
    setSelectedTask(null);
    setIsEditing(false);
    setIsClicked(true);
  };

  const handleCompleted = (id: number): void => {
    const updateTask = taskDetails.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTaskDetails(updateTask);
  };

  const inProgressTask = taskDetails.filter((task) => !task.completed);

  const completedTask = taskDetails.filter((task) => task.completed);

  const renderTask = (tasks: typeof taskDetails) => {
    if (tasks.length === 0) {
      return (
        <div className="flex justify-center items-center h-4/5">
          <p className="text-lg font-medium">No Tasks to show, please create tasks</p>
        </div>
      );
    }

    return tasks.map((task) => (
      <div>
        <div
          key={task.id}
          className={`rounded-md m-2 p-4 flex items-center gap-2 shadow-md bg-sky-200 `}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => handleCompleted(task.id)}
            className="w-5 h-5 accent-sky-700 cursor-pointer"
            id={`task-${task.id}`}
          />

          <div className="flex justify-between items-center w-full">
            <div>
              <div className="flex gap-4 items-center">
                <p
                  className={`text-lg md:text-xl font-semibold ${
                    task.completed ? "line-through opacity-50" : ""
                  }`}
                >
                  {task.name}
                </p>
                <span
                  className={`${
                    task.priority === "High"
                      ? "bg-red-300"
                      : task.priority === "Medium"
                        ? "bg-amber-300"
                        : task.priority === "Low"
                          ? "bg-green-300"
                          : "bg-gray-300"
                  } text-sm py-1 px-2 rounded-sm text-gray-800`}
                >
                  {task.priority}
                </span>
              </div>
              <p className="text-sm">{task.date}</p>
            </div>

            <div className="flex gap-3 items-center">
              <span className="text-lg md:text-xl">{timeFrame(task.time)}</span>

              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleEdit(task.id)}
                  className="cursor-pointer hover:scale-110 ease-in duration-100"
                >
                  <RiEditBoxLine size={25} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  className="cursor-pointer hover:scale-110 ease-in duration-100"
                >
                  <RiDeleteBin6Line size={25} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="my-6 relative">
      <div className="flex justify-between">
        <h2 className="text-2xl py-1">Tasks</h2>
        {isClicked ? (
          <TaskCard
            setIsClicked={setIsClicked}
            selectedTask={selectedTask}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
          />
        ) : (
          <button
            className="flex items-center bg-sky-300 gap-1 md:gap-2 p-2 rounded-md cursor-pointer"
            onClick={handleAddTask}
          >
            <span>+</span> Add task
          </button>
        )}
      </div>
      <div className={`my-5 p-2 flex flex-col gap-4 md:flex-row`}>
        <div className="border border-slate-400 rounded-lg p-3 w-full md:flex-1 md:min-w-0">
          <div className="flex justify-between items-center px-2 py-2">
            <h3 className="text-xl font-semibold">In-Progress Tasks</h3>
            <span className="bg-sky-100 font-medium px-3 py-1 rounded-lg text-sm">
              {inProgressTask.length}
            </span>
          </div>
          {renderTask(inProgressTask)}
        </div>
        <div className="border border-slate-400 p-3 rounded-lg w-full md:flex-1 md:min-w-0">
          <p className="font-semibold text-xl">Completed Tasks</p>
          {renderTask(completedTask)}
        </div>
      </div>
    </div>
  );
};

export default Content;

// {taskDetails.map((task) => (
//           <div
//             key={task.id}
//             className={`rounded-md m-2 p-4 flex items-center gap-2 ${
//               task.priority === "High"
//                 ? "bg-red-300"
//                 : task.priority === "Medium"
//                   ? "bg-amber-300"
//                   : task.priority === "Low"
//                     ? "bg-green-300"
//                     : "bg-gray-300"
//             }`}
//           >
//             <div>
//               <input
//                 type="checkbox"
//                 checked={task.completed}
//                 onChange={() => handleCompleted(task.id)}
//                 className="w-5 h-5 accent-sky-700 cursor-pointer outline-0"
//                 name="taskIsCompleted"
//                 id={`task-${task.id}`}
//               />
//             </div>
//             <div className="flex justify-between items-center w-full">
//               <div className="col-span-5">
//                 <p className="text-lg md:text-xl font-semibold">{task.name}</p>
//                 <p className="text-sm md:text-md">{task.date}</p>
//               </div>
//               <div className="flex gap-3 items-center">
//                 <span className="text-lg md:text-xl">
//                   {timeFrame(task.time)}
//                 </span>

//                 <div className="flex flex-col gap-1">
//                   <button
//                     type="button"
//                     className="cursor-pointer hover:scale-110 ease-in duration-100"
//                     onClick={() => handleEdit(task.id)}
//                   >
//                     <RiEditBoxLine size={25} />
//                   </button>
//                   <button
//                     type="button"
//                     className="cursor-pointer hover:scale-110 ease-in duration-100"
//                     onClick={() => handleDelete(task.id)}
//                   >
//                     <RiDeleteBin6Line size={25} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
