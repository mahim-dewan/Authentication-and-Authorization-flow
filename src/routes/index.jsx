import { createBrowserRouter } from "react-router";
import App from "../App";
import RootRoute from "./root";
import RegisterForm from "@/pages/Register";
import { LoginForm } from "@/pages/Login";
import Products from "@/pages/Products";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRoute />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/login",
        element: <LoginForm />,
      },
      {
        path: "/register",
        element: <RegisterForm />,
      },
    ],
  },
]);
