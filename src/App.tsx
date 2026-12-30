import { useState } from "react";
import Content from "./components/Content";
import { TaskContext, type Task } from "./components/UserContext";
import { Toaster } from "react-hot-toast";
import SideBar from "./components/SideBar";
import Title from "./components/Title";

function App({ children }: { children: React.ReactNode }) {
  const [taskDetails, setTaskDetails] = useState<Task[]>([
    {
      id: 1,
      name: "Meet a Friend",
      time: "15:30",
      date: "05 Aug, 2026",
      priority: "Medium",
      completed: false,
    },
    {
      id: 2,
      name: "Got to Mall",
      time: "16:30",
      date: "05 Aug, 2026",
      priority: "High",
      completed: false,
    },
    {
      id: 3,
      name: "Eat at KFC",
      time: "16:30",
      date: "05 Aug, 2026",
      priority: "Low",
      completed: false,
    },
  ]);

  return (
    
        <TaskContext.Provider value={{ taskDetails, setTaskDetails }}>
          {children}
          <div className="flex">
            <SideBar></SideBar>
            <div className="flex-1 px-5 py-4">
              <Title />
              <Content></Content>
            </div>
          </div>

          <Toaster position="top-right" reverseOrder={false} />
        </TaskContext.Provider>
      
  );
}

export default App;
