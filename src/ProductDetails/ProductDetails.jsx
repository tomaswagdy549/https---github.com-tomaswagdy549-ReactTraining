import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loading from "../Loading/Loading";

export default function ProductDetails({ item }) {
  let {data,isLoading} = useQuery({
    queryKey:["getProductDetails"],
    queryFn:getProductDetails
  });
  function getProductDetails() {
    return axios
      .get("https://ecommerce.routemisr.com/api/v1/products/" + parameters.id)
  }
  let parameters = useParams();
  if(isLoading){
    return (<Loading />)
  }
  return (
    <div className="my-5 container">
      <div className="row">
        <div className="col-md-3">
          <img src={data.data.data.imageCover} alt="" className="w-100" />
        </div>
        <div className="col-md-9">
          <h4>{data.data.data.title}</h4>
          <h4>{data.data.data.description}</h4>
        </div>
        <span className="text-main"></span>
        <div className="d-flex justify-content-between my-3"></div>
        <button className="btn bg-main w-100 text-white">Add to cart</button>
      </div>
    </div>
  );
}
