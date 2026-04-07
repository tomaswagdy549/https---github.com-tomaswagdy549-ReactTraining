import React from "react";
import NotFound from "../NotFound/NotFound";
import SignIn from "../SignIn/SignIn";
import Products from "../Products/Products";
import { Navigate } from "react-router-dom";

export default function ProtectedRoutes(props) {
  let token = localStorage.getItem("token");
  if (token && props.isProtected) {
    return props.children;
  } else {
    return <Navigate to={"/Products"} />;
  }
}
