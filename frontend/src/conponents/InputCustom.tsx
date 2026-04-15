type props = {
  icon?: any;
  type?: string;
  place?: string;
};

export const InputCustom = ({ icon, type, place, ...props }: props) => {
  return (
    <div className="flex items-center w-full h-12 md:h-14 px-4 md:px-5 gap-3 rounded-full text-gray-500 md:text-lg font-medium border-2 border-violet-400 focus-within:border-violet-700 transition">
      {icon}
      <input
        type={type}
        placeholder={place}
        className="flex-1 bg-transparent outline-none text-sm md:text-base placeholder-gray-400"
        {...props}
      />
    </div>
  );
};
