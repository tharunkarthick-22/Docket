import { useContext, type ReactNode } from "react"
import { TaskContext } from "./UserContext";
import { FaTasks } from "react-icons/fa";
import { GrInProgress } from "react-icons/gr";
import {
  RiTaskLine,
  RiTimeLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
} from "react-icons/ri";


interface DashboardBoxProps{
    title:string;
    count:number;
    icon: ReactNode
}

const DashboardBox = ({title, count, icon}: DashboardBoxProps)=>{
    return <div className="border py-2 px-3 rounded-lg shadow-md border-slate-300 flex gap-8 items-center">
        <div className="flex flex-col gap-4 ">
            <h4 className="font-normal">{title}</h4>
            <p className="text-center font-medium">{count}</p>
        </div>
        <div className="w-10 h-10 flex justify-center items-center rounded-full">{icon}</div>
    </div>
}


const Dashboard = () => {

    const { taskDetails, setTaskDetails } = useContext(TaskContext);

    const totalTasks = taskDetails.length

    const inprogressTasks = taskDetails.filter( task=> !task.completed  ).length

    const completedTask = taskDetails.filter( task=> task.completed ).length

    const highPriorityTasks = taskDetails.filter( task => task.priority === "High" ).length

  return (
    <div className="mt-3 mx-2 border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm border-slate-400 p-3 rounded-md">
        <DashboardBox title="Total Tasks" count={totalTasks} icon={<RiTaskLine size={30} />} />
        <DashboardBox title="In-Progress" count={inprogressTasks} icon={<RiTimeLine size={30}/>} />
        <DashboardBox title="Completed" count={completedTask} icon={<RiCheckboxCircleLine size={30}/>} />
        <DashboardBox title="High Priority" count={highPriorityTasks} icon={<RiErrorWarningLine size={30}/>} />
    </div>
  )
}

export default Dashboard