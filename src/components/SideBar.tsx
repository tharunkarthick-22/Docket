import { RiMenuFoldFill } from "react-icons/ri";
import {
  RiHome4Line,
  RiDashboardHorizontalLine,
  RiSettings5Line,
  RiUserLine 
} from "react-icons/ri";
import { IoLogoBuffer } from "react-icons/io";
import { FaTasks } from "react-icons/fa";
import { useState } from "react";

const SideBar = () => {

    const [open, setOpen] = useState<boolean>(true)

  const menuItems = [
    {
      icon: <RiHome4Line size={25} />,
      label: "Home",
    },
    {
      icon: <RiDashboardHorizontalLine size={25} />,
      label: "Dashboard",
    },
    {
      icon: <FaTasks size={25} />,
      label: "Task",
    },
    {
      icon: <IoLogoBuffer size={25} />,
      label: "Logs",
    },
    {
      icon: <RiSettings5Line size={25} />,
      label: "Settings",
    },
  ];

  return (
    <div className={` ${open ? "w-50" : 'w-13' } px-2 shadow-md bg-sky-200 duration-200 h-screen flex flex-col`}>
      <div className="flex pt-5 pb-6 items-center relative">
        {
            open ? <h1 className="text-3xl md:text-4xl font-semibold">Docket</h1> : <h1 className="text-3xl md:text-4xl font-semibold">D</h1>
        }
        <RiMenuFoldFill size={35} className={`cursor-pointer absolute -right-6 top-2 bg-amber-200 rounded-full p-2 ${open ? 'trans' : ''}`} onClick={()=> setOpen(!open)}/>
      </div>
      <div className="flex-1">
        <ul>
          {menuItems.map((items, index) => {
            return (
              <li key={index} className="flex gap-2 py-2 px-1 hover:bg-amber-100 duration-150 cursor-pointer rounded-md">
                <span>{items.icon}</span>
                <p>{items.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mb-4 flex items-center gap-2">
        <span><RiUserLine  size={40} className="bg-amber-300 p-2 rounded-full"/></span>
        <div className="text-xs">
            <p>Tharun</p>
            <p>tharun@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
