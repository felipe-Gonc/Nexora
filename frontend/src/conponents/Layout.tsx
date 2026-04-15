import { SideBar } from "./home/SideBar"

export const Layout = () =>{
    return(
        <div className="bg-neutral-900 flex w-full h-full p-5 rounded-xl shadow-2xl">
            <SideBar />
        </div>
    )
}