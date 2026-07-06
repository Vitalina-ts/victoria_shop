import { Link } from "react-router-dom";
import data from "../../data/data";
import "./Hit.css";

export default function Hit() {
  const products = [
    ...data.spray.map((item) => ({ ...item, catalog: "spray" })),
    ...data.lotion.map((item) => ({ ...item, catalog: "lotion" })),
    ...data.lingerie.map((item) => ({ ...item, catalog: "lingerie" })),
  ];

  const hitProducts = products.filter((product) => product.isHit);

  return (
    <div>
      <h2 className="main-text"> Hit Products</h2>

      <div className="products">
        {hitProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.catalog}/${product.id}`}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>${product.price}</p>
            </Link>
            <button>Add to card</button>
          </div>
        ))}
      </div>
    </div>
  );
}