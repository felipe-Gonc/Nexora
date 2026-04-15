import { MessageSquare, StickyNote, User, UsersRound } from "lucide-react"
import { ButtonNavMenu } from "./ButtonNavManu"

export const NavMenu =()=>{
    return(
        <div className="flex flex-col gap-2">
            <ButtonNavMenu
                icon={<StickyNote className="size-7"/>}
                text="Tarefas"
            />
            <ButtonNavMenu
                icon={<UsersRound className="size-7"/>}
                text="Grupos"
            />
            <ButtonNavMenu
                icon={<MessageSquare className="size-7"/>}
                text="Mensagens"
            />
            <ButtonNavMenu
                icon={<User className="size-7"/>}
                text="Perfil"
            />
        </div>
    )
} 