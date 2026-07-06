import { Link } from "react-router-dom";
import data from "../../data/data";
import { useCart } from "../../context/CartContext";
import "./Product.css";

export default function Product({ catalog }) {
  const products = data[catalog];
  const { addToCart } = useCart();

  return (
    <div className="products">
      {products.map((item) => (
        <div className="product-card" key={item.id}>
            <Link to={`/product/${catalog}/${item.id}`}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className="price">${item.price}</p>
            </Link>
            <button 
              onClick={() => {
                addToCart(item);
                alert(`${item.name} додано в кошик`);
              }}
            >Add to cart</button>
        </div>
      ))}
    </div>
  );
}