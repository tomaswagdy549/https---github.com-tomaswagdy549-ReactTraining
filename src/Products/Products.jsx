import React, { Component, useEffect, useState } from "react";
import Product from "../Product/Product";
import axios from "axios";
import Loading from "../Loading/Loading";
export default function Products() {
  async function fetchDataFromAPI() {
    let data = await axios.get(
      "https://ecommerce.routemisr.com/api/v1/products",
    );
    setProducts(data.data.data);
    setLoading(false);
  }
  let [products, setProducts] = useState([]);
  let [loading, setLoading] = useState(true);
  useEffect(() => {
    let data = fetchDataFromAPI();
  }, []);

  return (
    <div className="container">
      <div className="row">
        {loading ? (
          <Loading />
        ) : (
          products.map((val) => <Product key={val.id} productData={val} />)
        )}
      </div>
    </div>
  );
}
