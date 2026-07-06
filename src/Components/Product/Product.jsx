import { Link } from "react-router-dom";
import data from "../../data/data";
import "./Product.css";

export default function Product({ catalog }) {
  const [addToCart, setAddToCart] = useState(0);
  const products = data[catalog];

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
            <button onClick={() => {setAddToCart(addToCart + 1)}}>Add to cart</button>
        </div>
      ))}
    </div>
  );
}