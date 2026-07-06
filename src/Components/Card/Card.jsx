import { useCart } from "../../context/CartContext";
import "./Card.css";
export default function Card() {
  const { cart, removeFromCart, updateQty, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="card">
        <h2>Кошик</h2>
        <p>Кошик порожній.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Кошик</h2>
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} width={60} />
          <span>{item.name}</span>
          <input
            type="number"
            min={1}
            value={item.qty || 1}
            onChange={(e) => updateQty(item.id, Number(e.target.value))}
          />
          <span>${(item.price * (item.qty || 1)).toFixed(2)}</span>
          <button onClick={() => removeFromCart(item.id)}>Видалити</button>
        </div>
      ))}
      <p className="cart-total">
        <strong>Разом: ${total.toFixed(2)}</strong>
      </p>
    </div>
  );
}