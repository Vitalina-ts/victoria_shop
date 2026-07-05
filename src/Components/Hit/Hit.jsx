import data from "../../data/data";
import "./Hit.css";

export default function Hit() {
  const products = [
    ...data.spray,
    ...data.lotion,
    ...data.lingerie,
  ];

  const hitProducts = products.filter((product) => product.isHit);

  return (
    <div>
      <h2 className="main-text"> Hit Products</h2>

      <div className="products">
        {hitProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <button> Add to card </button>
          </div>
        ))}
        
      </div>
      
    </div>
  );
}