import { useState } from "react";
import BIOSScreen from "./BIOSScreen";
import BootScreen from "./BootScreen";
import Desktop from "../../app/Desktop";

export default function BootManager() {
  const [stage, setStage] = useState<"bios" | "boot" | "desktop">("bios");

  if (stage === "bios") {
    return <BIOSScreen onFinish={() => setStage("boot")} />;
  }

  if (stage === "boot") {
    return <BootScreen onFinish={() => setStage("desktop")} />;
  }

  return <Desktop />;
}