import { FaShoppingCart } from "react-icons/fa";
import { useGlobalContext } from "../hooks/useGlobalContext";

function Product({ product }) {
  const { dispatch, cart } = useGlobalContext();
  const itemInCart = cart.find((item) => item.id == product.id);
  return (
    <div className="card">
      <img className="card__image" src={product.image} alt="" width={50} />
      <div className="card__info">
        <h5 className="card__title">{product.title}</h5>
        <small className="card__price">Price: ${product.price}</small>
      </div>
      {!itemInCart && (
        <button
          className="btn card__btn"
          onClick={() =>
            dispatch({
              type: "ADD_TO_CART",
              payload: { ...product, amount: 1 },
            })
          }
        >
          <FaShoppingCart className="icon" /> Add
        </button>
      )}
      {itemInCart && (
        <div className="card-action-btns">
          <button
            className="btn card__btn__amount"
            onClick={() => {
              if (itemInCart.amount == 1) {
                dispatch({ type: "DELETE", payload: itemInCart.id });
              } else {
                dispatch({ type: "DECREASE", payload: itemInCart.id });
              }
            }}
          >
            &#8722;
          </button>
          <span className="amount">{itemInCart.amount}</span>
          <button
            className="btn card__btn__amount"
            onClick={() => {
              dispatch({ type: "INCREASE", payload: itemInCart.id });
            }}
          >
            &#43;
          </button>
        </div>
      )}
    </div>
  );
}

export default Product;
