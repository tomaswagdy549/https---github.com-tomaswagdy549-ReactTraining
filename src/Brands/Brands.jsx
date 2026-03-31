import React, { Component, useEffect, useState } from "react";
import axios from "axios";
import Loading from "../Loading/Loading";
import Brand from "../Brand/Brand";
export default function Brands() {
  async function fetchDataFromAPI() {
    let data = await axios.get("https://ecommerce.routemisr.com/api/v1/brands");
    console.log(data.data.data);
    setBrands(data.data.data);
    setLoading(false);
  }
  let [brands, setBrands] = useState([]);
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
          brands.map((val) => <Brand key={val.id} brandData={val} />)
        )}
      </div>
    </div>
  );
}
