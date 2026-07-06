import { useParams, useNavigate } from "react-router-dom";
import data from "../data/data";
import { useCart } from "../context/CartContext";

export default function ProductPage() {
  const { catalog, id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const products = data[catalog];
  const product = products?.find((item) => item.id === Number(id));

  if (!product) {
    return <p>Товар не знайдено</p>;
  }

  return (
    <div>
      <div className="product-page">
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">${product.price}</p>
        <button 
          onClick={() => {
            addToCart(product);
            alert(`${product.name} додано в кошик`);
          }}
        >Add to cart</button>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}