import { Lock, Mail, User } from "lucide-react";
import fundo from "../assets/fundoSign.jpg";
import { Link } from "react-router-dom";
import { InputCustom } from "../conponents/InputCustom";

export const Signin = () => {
  return (
    <div className="min-h-screen flex items-center justify-center x-4">
      <div className="w-full h-screen md:h-145 md:m-5 max-w-4xl flex bg-neutral-900 rounded-2xl shadow-lg overflow-hidden">
        <div
          className="hidden md:flex flex-col justify-between flex-1 p-6 bg-cover bg-center"
          style={{ backgroundImage: `url(${fundo})` }}
        >
          <h2 className="text-white top-0 text-5xl font-semibold">
            NEXORA
          </h2>
          <p className="text-lg text-white font-mono text-center">Organize tarefas, converse com seu time e mantenha tudo em um só lugar.</p>
        </div>
        <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
          <h3 className="text-2xl md:text-3xl mb-5 font-semibold text-violet-500">
            Criar sua conta
          </h3>
          <p className="text-sm font-monoi text-gray-500 mt-1">
            Preencha os dados abaixo para começar
          </p>
          <div className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Nome
              </label>
              <InputCustom
                icon={<User className="text-gray-400" />}
                place="usuario"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Email
              </label>
              <InputCustom
                icon={<Mail className="text-gray-400" />}
                place="exemplo@email.com"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Senha
              </label>
              <InputCustom
                icon={<Lock className="text-gray-400" />}
                place="********"
                type="password"
              />
            </div>
            <button className="w-full mt-2 px-6 py-3 rounded-full bg-violet-500 text-white font-semibold text-sm md:text-base  hover:bg-violet-900 active:scale-95 transition-all duration-400 shadow-md">
              Cadastrar
            </button>
            <p className="text-sm text-gray-500 text-center mt-4">
              Já tem uma conta?{" "}
              <Link to={"/"} className="text-violet-400 hover:underline cursor-pointer">
                Entrar
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
