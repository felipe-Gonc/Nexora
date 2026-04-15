import { MessagesSquare } from "lucide-react"

export const Logo = () =>{
    return(
        <div className="flex gap-2">
            <MessagesSquare className="text-violet-600" size={40}/>
            <h1 className="font-medium text-4xl">NEXORA</h1>
        </div>
    )
}