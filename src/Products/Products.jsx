import Product from "../Product/Product";
import axios from "axios";
import Loading from "../Loading/Loading";
import { useQuery } from "@tanstack/react-query";
export default function Products() {
  function fetchDataFromAPI() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  }
  let { data, isLoading } = useQuery({
    queryKey: ["fetchDataFromAPI"],
    queryFn: fetchDataFromAPI,
  });
  return (
    <div className="container">
      <div className="row">
        {isLoading ? (
          <Loading />
        ) : (
          data.data.data.map((val) => (
            <Product key={val.id} productData={val} />
          ))
        )}
      </div>
    </div>
  );
}
