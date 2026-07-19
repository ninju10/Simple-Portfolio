import { Link } from "react-router-dom";
import { FloatingAstronautSVG } from "../components/art";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative z-10">
    <div className="anim-bob-slow mb-6"><FloatingAstronautSVG size={110} /></div>
    <h1 className="display-outline text-7xl md:text-9xl font-extrabold" style={{ color: "var(--pink)", fontFamily: "var(--font-display)" }}>404</h1>
    <p className="text-lg mt-4 font-bold" style={{ color: "var(--text)" }}>You've drifted into uncharted space.</p>
    <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>This sector has no planet — let's fly back home.</p>
    <Link
      to="/"
      className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full font-extrabold text-sm"
      style={{ background: "var(--cyan)", color: "var(--ink)", border: "3px solid var(--ink)", boxShadow: "4px 4px 0 var(--shadow)", fontFamily: "var(--font-display)", textDecoration: "none" }}
    >
      🚀 Return to base
    </Link>
  </div>
);

export default NotFound;
