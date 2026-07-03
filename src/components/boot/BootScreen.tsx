import { useEffect, useState } from "react";

const lines = [
  "BIOS v3.21.0 initializing...",
  "Checking memory... OK",
  "Loading kernel modules...",
  "Mounting /system...",
  "Starting UI engine...",
  "Initializing window manager...",
  "Loading portfolio OS...",
];

export default function BootScreen({ onFinish }: { onFinish: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= lines.length) {
      const t = setTimeout(() => onFinish(), 800);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => setIndex((i) => i + 1), 600);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div className="w-screen h-screen bg-black text-[#00ff66] flex flex-col justify-center items-start px-10"
         style={{ fontFamily: '"HomeVideo", monospace' }}>

      <div className="text-xs opacity-70 mb-6">
        PORTFOLIO OS BOOT SEQUENCE
      </div>

      {lines.slice(0, index).map((line, i) => (
        <div key={i} className="text-sm leading-6">
          {"> "}{line}
        </div>
      ))}

      <div className="mt-4 text-xs opacity-40 animate-pulse">
        booting...
      </div>
    </div>
  );
}