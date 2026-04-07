import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Products from "./Products/Products";
import Footer from "./Footer/Footer";
import HomeLayout from "./Layouts/HomeLayout/HomeLayout";
import Recipes from "./Recipes/Recipes";
import Brands from "./Brands/Brands";
import NotFound from "./NotFound/NotFound";
import SignUp from "./SignUp/SignUp";
import SignIn from "./SignIn/SignIn";
import ProtectedRoutes from "./ProtectedRoutes/ProtectedRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProductDetails from "./ProductDetails/ProductDetails";
export default function App() {
  let routes = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        { index: true, element: <SignIn /> },
        {
          path: "/Products",
          element: (
            <ProtectedRoutes isProtected={true}>
              <Products />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/product-details/:id",
          element: (
            <ProtectedRoutes isProtected={true}>
              <ProductDetails />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/Recipes",
          element: (
            <ProtectedRoutes isProtected={true}>
              <Recipes />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/Brands",
          element: (
            <ProtectedRoutes isProtected={true}>
              <Brands />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/SignUp",
          element: (
            <ProtectedRoutes isProtected={false}>
              <SignUp />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/Signin",
          element: (
            <ProtectedRoutes isProtected={false}>
              <SignIn />
            </ProtectedRoutes>
          ),
        },
        { path: "*", element: <NotFound /> },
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
  let queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={routes} />
      </QueryClientProvider>
    </>
  );
}
