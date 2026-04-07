import React, { Component } from "react";
import { Link } from "react-router-dom";

export default function Product({ productData }) {
  return (
    <Link to={"/product-details/" + productData._id}>
      <div className="card m-4" style={{ width: "18rem" }}>
        <img
          className="card-img-top"
          src={productData.imageCover}
          alt="Card image cap"
        />
        <div className="card-body">
          <h5 className="card-title">{productData.title}</h5>
          <p className="card-text">{productData.description}</p>
          <p className="btn btn-primary">
            Go somewhere
          </p>
        </div>
      </div>
    </Link>
  );
}
