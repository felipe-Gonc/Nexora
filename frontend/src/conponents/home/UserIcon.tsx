export const UserIcon = () =>{
    return(
        <div className="flex gap-4 md:gap-5 items-center">
            <div>
                <div className="w-[clamp(35px,5vw,60px)] h-[clamp(35px,5vw,60px)] rounded-full bg-linear-to-tr text-[clamp(14px,2vw,26px)] flex items-center justify-center font-mono font-medium text-white from-violet-500 to-purple-900">
                    Te
                </div>
            </div>
            <div className="font-mono text-gray-300">
                <p className="text-2xl text-[clamp(18px,2vw,24px)]">Teste</p>
                <p className="text-xl text-gray-500 text-[clamp(16px,2vw,22px)]">teste@email.com</p>
            </div>
        </div>
    )
}