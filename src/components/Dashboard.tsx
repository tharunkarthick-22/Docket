import { useContext, type ReactNode } from "react"
import { TaskContext } from "./UserContext";
import {
  RiTaskLine,
  RiTimeLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
} from "react-icons/ri";


interface DashboardBoxProps{
    title:string;
    count:number;
    icon: ReactNode;
    iconBgColour: string;
}

const DashboardBox = ({ title, count, icon, iconBgColour }: DashboardBoxProps) => {
  return (
    <div className="border p-4 rounded-lg shadow-sm border-slate-300 flex justify-between items-center">
      <div className="flex flex-col gap-2">
        <h4 className="font-medium text-base">{title}</h4>
        <p className="text-xl font-semibold text-center">{count}</p>
      </div>

      <div className={`w-10 h-10 flex justify-center items-center rounded-full  ${iconBgColour}`}>
        {icon}
      </div>
    </div>
  );
};


const Dashboard = () => {

    const { taskDetails } = useContext(TaskContext);

    const totalTasks = taskDetails.length

    const inprogressTasks = taskDetails.filter( task=> !task.completed  ).length

    const completedTask = taskDetails.filter( task=> task.completed ).length

    const highPriorityTasks = taskDetails.filter( task => task.priority === "High" ).length

  return (
    <div className="mt-3 mx-2 border border-emerald-200 shadow-sm shadow-emerald-200 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-5 md:gap-x-10 gap-y-5 text-sm p-3 rounded-md">
        <DashboardBox title="Total Tasks" count={totalTasks} icon={<RiTaskLine size={25}/>} iconBgColour="bg-sky-200"/>
        <DashboardBox title="In-Progress" count={inprogressTasks} icon={<RiTimeLine size={25}/>} iconBgColour="bg-yellow-200"/>
        <DashboardBox title="Completed" count={completedTask} icon={<RiCheckboxCircleLine size={25}/>} iconBgColour="bg-green-200"/>
        <DashboardBox title="High Priority" count={highPriorityTasks} icon={<RiErrorWarningLine size={25}/>} iconBgColour="bg-red-200"/>
    </div>
  )
}

export default Dashboard