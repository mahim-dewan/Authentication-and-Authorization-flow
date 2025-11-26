
import { Link, useLocation } from "react-router";

const Menubar = () => {
  const location = useLocation();
  
  return (
    <div className="flex items-center">
      <Link
        to={"/"}
        className={`text-xl font-semibold m-5 ${location.pathname === "/" && "active-btn"}`}
      >
        Home
      </Link>

      <Link
        to={"/products"}
        className={`text-xl font-semibold m-5 ${location.pathname === "/products" && "active-btn"}`}
      >
        Products
      </Link>
     

      <div className="flex items-center gap-2">
        <Link to="/login" className="btn-outline">
          Login
        </Link>
        <Link to="/register" className="btn-fill text-white">
          Resister
        </Link>
      </div>
    </div>
  );
};

export default Menubar;
