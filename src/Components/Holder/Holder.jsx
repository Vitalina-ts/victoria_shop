import { NavLink, Link } from "react-router-dom";
import "./Holder.css";
import { useState, useMemo } from "react";
import data from "../../data/data";
import { useAuth } from "../../context/AuthContext";

export default function Holder() {
  const [text, setText] = useState("");
  const { isAuthenticated, user, logout } = useAuth();

  const allProducts = useMemo(() => {
    return [
      ...data.spray.map((item) => ({ ...item, catalog: "spray" })),
      ...data.lotion.map((item) => ({ ...item, catalog: "lotion" })),
      ...data.lingerie.map((item) => ({ ...item, catalog: "lingerie" })),
    ];
  }, []);

  const result = useMemo(() => {
    if (!text.trim()) return [];
    return allProducts.filter((product) =>
      product.name.toLowerCase().includes(text.toLowerCase())
    );
  }, [text, allProducts]);

  function saveText(event) {
    setText(event.target.value);
  }

  return (
    <div className="Holder">
      <h1>Victoria Hall</h1>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/Sleep">Sleep</NavLink>
        <NavLink to="/Spray">Spray</NavLink>
        <NavLink to="/Lotion">Lotion</NavLink>

        {isAuthenticated ? (
          <>
            <NavLink to="/profile">{user.username}</NavLink>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <NavLink to="/Login">Login</NavLink>
        )}

        <div className="search-wrapper">
          <input
            type="text"
            value={text}
            onChange={saveText}
            placeholder="Search..."
          />

          {result.length > 0 && (
            <div className="search-dropdown">
              {result.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.catalog}/${product.id}`}
                  className="search-item"
                  onClick={() => setText("")}
                >
                  <img src={product.image} alt={product.name} />
                  <span>{product.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}