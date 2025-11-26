import { useState } from "react";
import { TiThMenu } from "react-icons/ti";
import Menubar from "./Menubar";
import SideBar from "./SideBar";
import { Link } from "react-router";

const Header = () => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <header className="border-b border-dark w-full h-16 flex justify-between items-center pr-5">
      {/* logo */}
      <Link to={"/"}>
        <h1 className="text-retro font-bold text-3xl md:text-5xl">Auth</h1>
      </Link>

      {/* Humburger  */}
      <div className="md:hidden">
        <TiThMenu
          onClick={() => setOpenSidebar(!openSidebar)}
          className="text-retro text-3xl cursor-pointer"
        />
      </div>

      {/* Menubar */}
      <div className="hidden md:block">
        <Menubar />
      </div>

      {/* Sidebar */}
      <div
        className={`min-h-full md:hidden z-50 bg-white border-l border-retro fixed top-0 w-1/2 right-0 transition-all duration-300 ease-in-out ${
          !openSidebar ? "translate-x-96" : "translate-x-0"
        } `}
      >
        <SideBar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      </div>
    </header>
  );
};

export default Header;
