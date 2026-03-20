import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-bold text-primary">404</h1>
      <p className="text-2xl mt-4">Oops! You've drifted into deep space.</p>
      <Link to="/" className="mt-8 cosmic-button">
        Return to Earth (Home)
      </Link>
    </div>
  );
};

export default NotFound; // This "default" line is what fixes your error!