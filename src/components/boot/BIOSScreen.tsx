import { useEffect, useState } from "react";

export default function BIOSScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 500);
          return 100;
        }
        return p + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-screen h-screen bg-black text-[#00ff66] flex flex-col justify-center items-center"
         style={{ fontFamily: '"HomeVideo", monospace' }}>

      <div className="text-sm mb-6 opacity-70">
        BIOS CHECK
      </div>

      <div className="w-[300px] border border-[#00ff66]/40 h-4">
        <div
          className="h-full bg-[#00ff66]/70"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 text-xs opacity-50">
        {progress < 100 ? "running diagnostics..." : "complete"}
      </div>
    </div>
  );
}