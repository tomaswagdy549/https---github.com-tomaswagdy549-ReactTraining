import React, { Component, useEffect, useState } from "react";
import Recipe from "../Recipe/Recipe";
import axios from "axios";
import Loading from "../Loading/Loading";
export default function Recipes() {
  async function fetchDataFromAPI() {
    let data = await axios.get(
      "https://forkify-api.jonas.io/api/v2/recipes?search=beef",
    );
    setRecipes(data.data.data.recipes);
    setLoading(false);
  }
  let [recipes, setRecipes] = useState([]);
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
          recipes.map((val) => <Recipe key={val.id} productData={val} />)
        )}
      </div>
    </div>
  );
}
