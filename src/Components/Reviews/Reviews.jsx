import reviews from "../../data/Reviews";
import "./Reviews.css";

export default function Reviews() {
  return (
    <div className="reviews">
      <h2>⭐ Customer Reviews</h2>

      {reviews.map((item) => (
        <div className="review-card" key={item.id}>
          <h3>{item.name}</h3>
          <p>⭐ {item.rating}/5</p>
          <p>{item.review}</p>
        </div>
      ))}
    </div>
  );
}