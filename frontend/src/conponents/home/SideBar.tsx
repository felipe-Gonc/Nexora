import { useState } from "react";
import { UserIcon } from "./UserIcon";
import { ChevronUp, LogOut, TextAlignJustify } from "lucide-react";
import { NavMenu } from "./NavMenu";

export const SideBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full md:max-w-80 flex flex-col md:border-r-[3px] border-violet-900 md:pr-5 gap-3.75 md:overflow-hidden">
      <div className="flex justify-between gap-5 items-center">
        <UserIcon />
        <div onClick={() => setOpen(!open)} className="flex md:hidden">
          {open ? (
            <ChevronUp className="text-gray-300 w-[clamp(55px,5vw,60px)] h-[clamp(24px,5vw,60px)]" />
          ) : (
            <TextAlignJustify className="text-gray-300 w-[clamp(45px,5vw,60px)] h-[clamp(24px,5vw,60px)]" />
          )}
        </div>
      </div>
      <div className="h-full hidden md:flex flex-col justify-between">
        <NavMenu/>
        <button className="text-red-400 flex gap-3 cursor-pointer hover:text-red-500 transition-colors duration-100">
            <p className="text-2xl font-mono">Sair</p>
            <LogOut className="size-7"/>
        </button>
      </div>
    </div>
  );
};
