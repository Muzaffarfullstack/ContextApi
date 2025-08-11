import { useGlobalContext } from "../hooks/useGlobalContext";
import Product from "./Product";

function ProductList({ products }) {
  const { totalPrice, dispatch } = useGlobalContext();
  return (
    <div className="card-container">
      <div className="card-container__header">
        <p className="card-container__title">Product List:</p>
        <div>
          <span className="card-container__price">
            Total price: ${totalPrice}
          </span>
          <button
            className="btn card-container__btn"
            onClick={() => dispatch({ type: "CLEAR" })}
          >
            Clear
          </button>
        </div>
      </div>
      {products.map((product) => {
        return <Product key={product.id} product={product} />;
      })}
    </div>
  );
}

export default ProductList;
