type props = {
    icon?: any,
    text?: string
}

export const ButtonNavMenu = ({icon, text}: props) => {
  return (
    <div className="flex gap-3 w-auto py-2 px-4 text-gray-300 rounded-xl transition-colors duration-200 hover:bg-violet-600/90">
      {icon}
      <p className="text-xl font-mono">{text}</p>
    </div>
  );
};
