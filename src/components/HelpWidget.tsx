import { fileIcons } from "../data/fileIcons";
import { useWindowStore } from "../store/useWindowStore";

export default function HelpWidget() {
  const openWindow = useWindowStore((s) => s.openWindow);

  return (
    <div className="absolute bottom-6 right-6">
      <button
        onClick={() => openWindow("help", "Help Center")}
        className="group flex flex-col items-center gap-2"
      >
        <img
          src={fileIcons.image}
          alt="Help"
          className="w-20 h-20 object-contain pixel-icon cursor-pointer transition-transform duration-200 group-hover:scale-105"
        />

        <span className="text-[#00ff66] text-sm opacity-90 group-hover:opacity-100">
          Help Center
        </span>
      </button>
    </div>
  );
}