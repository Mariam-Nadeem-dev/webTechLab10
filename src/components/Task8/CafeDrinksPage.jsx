
import { drinks } from "../data/cafeDrinks.js";
import DrinkCard from "./DrinkCard.jsx";

function CafeDrinksPage() {
  const totalDrinks = drinks.length;

  return (
    <section className="cafe-drinks">
      <h2>Our Cafe Drinks</h2>

      <p className="total-drinks">
        Explore our refreshing drinks
      </p>

      <p>Total Drinks: {totalDrinks}</p>

      {drinks.length === 0 ? (
        <p>No drinks available at the moment.</p>
      ) : (
        <div className="drinks-list">
          {drinks.map((drink) => (
            <DrinkCard key={drink.id} {...drink} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CafeDrinksPage;
