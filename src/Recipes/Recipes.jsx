import Recipe from "../Recipe/Recipe";
import axios from "axios";
import Loading from "../Loading/Loading";
import { useQuery } from "@tanstack/react-query";
export default function Recipes() {
  function fetchRecipesFromAPI() {
    return axios.get("https://forkify-api.jonas.io/api/v2/recipes?search=beef");
  }
  let { data, isLoading } = useQuery({
    queryKey: ["fetchRecipesFromAPI"],
    queryFn: fetchRecipesFromAPI,
  });
  return (
    <div className="container">
      <div className="row">
        {isLoading ? (
          <Loading />
        ) : (
          data.data.data.recipes.map((val) => (
            <Recipe key={val.id} productData={val} />
          ))
        )}
      </div>
    </div>
  );
}
