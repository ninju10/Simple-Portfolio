import { createContext, useContext } from "react";
import { useSound } from "../hooks";

const SoundContext = createContext({ enabled: false, setEnabled: () => {}, play: () => {} });

export function SoundProvider({ children }) {
  const sound = useSound();
  return <SoundContext.Provider value={sound}>{children}</SoundContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSfx = () => useContext(SoundContext);
