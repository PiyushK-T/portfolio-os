import { useWindowStore } from "../store/useWindowStore";
import Window from "../components/Window";
import IconColumn from "../components/IconColumn";
import HelpWidget from "../components/HelpWidget";

export default function Desktop() {
  const windows = useWindowStore((s) => s.windows);

  const hasWindows = windows.length > 0;

  return (
    // <div className="w-screen h-screen relative overflow-hidden animate-fadeIn">
      <div
        className="w-screen h-screen relative overflow-hidden animate-fadeIn"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}assets/wallpaper.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
      {/* BACKGROUND */}
      <div
        className={`absolute inset-0 transition-all duration-300 ${
          hasWindows ? "blur-[2px] brightness-75" : ""
        }`}
      >
        {/* wallpaper base is already on parent */}

        {/* subtle dark overlay instead of full black */}
        <div className="absolute inset-0 bg-black/40" />

        {/* grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00ff6630_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      {/* DESKTOP LAYER */}
      <div className="relative z-10 w-screen h-screen">
        {/* <div className="absolute inset-0 bg-black/40" /> */}
        <IconColumn />

        {windows.map((w) => (
          <Window key={w.id} window={w} />
        ))}

        <HelpWidget />
      </div>
    </div>
  );
}