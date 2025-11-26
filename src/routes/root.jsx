import Header from "../components/layout/Header";
import { Outlet } from "react-router";

const RootRoute = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default RootRoute;
