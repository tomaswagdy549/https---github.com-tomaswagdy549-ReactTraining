import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Products from "./Products/Products";
import Footer from "./Footer/Footer";
import HomeLayout from "./Layouts/HomeLayout/HomeLayout";
import Recipes from "./Recipes/Recipes";
import Brands from "./Brands/Brands";
export default function App() {
  let routes = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        { index: true, element: <Products /> },
        { path: "/Products", element: <Products /> },
        { path: "/Recipes", element: <Recipes /> },
        { path: "/Brands", element: <Brands /> },
      ],
      
    },
    {
      path: "/Admin",
      children: [
        { index: true, element: <h1>Hi from default admin</h1> },
        { path: "Products", element: <h1>Hi from product admin</h1> },
        { path: "Recipes", element: <h1>Hi from recipe admin</h1> },
        { path: "Brands", element: <h1>Hi from brand admin</h1> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}
