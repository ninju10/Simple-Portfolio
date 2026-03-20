import { memo, useMemo } from "react";
import { cn } from "../lib/utils";

export const Meteors = memo(({ number = 10 }) => {
  const meteorStyles = useMemo(() =>
    Array.from({ length: number }, () => ({
      top: -5,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 8 + 0.2}s`,
      animationDuration: `${Math.floor(Math.random() * 8 + 2)}s`,
    })), [number]);

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span key={idx}
          className={cn(
            "meteor h-0.5 w-0.5 rotate-[215deg] animate-meteor",
            "before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2",
            "before:w-[50px] before:h-[1px]",
            "before:bg-gradient-to-r before:from-[#00f2ff] before:to-transparent"
          )}
          style={style}
        />
      ))}
    </>
  );
});
Meteors.displayName = "Meteors";
export default Meteors;
