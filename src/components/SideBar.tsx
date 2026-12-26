import { RiMenuUnfold4Line  } from "react-icons/ri";
import {
  RiHome4Line,
  RiDashboardHorizontalLine,
  RiSettings5Line,
  RiUserLine 
} from "react-icons/ri";
import { IoLogoBuffer } from "react-icons/io";
import { FaTasks } from "react-icons/fa";
import { useEffect, useState } from "react";

const SideBar = () => {

    const [open, setOpen] = useState<boolean>(true)

    useEffect( ()=>{
      const handleResize = ()=>{
        if(window.innerWidth < 768 ){
          setOpen(false)
        }
        else{
          setOpen(true)
        }
      }

      handleResize()

      window.addEventListener("resize", handleResize)

      return ()=>{
        window.removeEventListener("resize", handleResize)
      }
    }, [] )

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
        <RiMenuUnfold4Line  size={35} className={`cursor-pointer absolute -right-6 top-2 bg-amber-200 rounded-full p-2 duration-200 ${!open ? 'rotate-180' : ''}`} onClick={()=> setOpen(!open)}/>
      </div>
      <div className="flex-1">
        <ul>
          {menuItems.map((items, index) => {
            return (
              <li key={index} className="flex gap-2 py-2 px-1 hover:bg-amber-100 duration-150 cursor-pointer group rounded-md relative">
                <span>{items.icon}</span>
                <p className={`${!open && 'w-0 translate-x-24'} overflow-hidden duration-200 font-semibold`}>{items.label}</p>
                <p className={`${open && "hidden"} absolute left-24 z-10 bg-white w-0 overflow-hidden font-semibold shadow-md rounded-md group-hover:w-fit group-hover:px-2 group-hover:py-1 group-hover:left-12`}>{items.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mb-4 flex items-center gap-2">
        <span><RiUserLine  size={40} className="bg-amber-300 p-2 rounded-full hover:bg-amber-500 cursor-pointer"/></span>
        <div className={`text-xs ${!open && 'w-0 translate-x-24'} overflow-hidden`}>
            <p className="text-sm font-semibold">Tharun</p>
            <p>tharun@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default SideBar;