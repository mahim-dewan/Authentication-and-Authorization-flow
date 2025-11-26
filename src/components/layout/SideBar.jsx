import { AiFillCloseCircle } from "react-icons/ai";
import { Link, useLocation } from "react-router";
import Button from "../common/Button";

const SideBar = ({ openSidebar, setOpenSidebar }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col items-start mt-14 relative">
      <AiFillCloseCircle
        onClick={() => setOpenSidebar(!openSidebar)}
        className="text-retro text-3xl cursor-pointer font-bold absolute -top-10 left-5"
      />

      <Link
        to={"/"}
        onClick={() => setOpenSidebar(false)}
        className={`text-xl font-semibold my-2 m-5 ${
          location.pathname === "/" && "active-btn"
        }`}
      >
        Home
      </Link>
      <Link
        to={"/products"}
        onClick={() => setOpenSidebar(false)}
        className={`text-xl font-semibold my-2 m-5 ${
          location.pathname === "/products" && "active-btn"
        }`}
      >
        Products
      </Link>

      <div className="flex flex-col items-start">
        <Link
          to={"/login"}
          className="btn-outline"
          onClick={() => setOpenSidebar(false)}
        >
          Login
        </Link>
        <Link
          to={"/register"}
          className="btn-fill text-white"
          onClick={() => setOpenSidebar(false)}
        >
          Resister
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
