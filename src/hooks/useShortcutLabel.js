import { useEffect, useState } from "react";

export default function useShortcutLabel() {
  const [label, setLabel] = useState("Ctrl K");

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    setLabel(isMac ? "⌘ K" : "Ctrl K");
  }, []);

  return label;
}
