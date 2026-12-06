
import { useState } from "react";

// 1. Data arrays outside the component
const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 },
];

const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {

  // 2. Four states
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  // 3. Find the price of the selected size
  let sizePrice = 0;
  let selectedSize = "";

  for (const size of sizes) {
    if (size.id === sizeId) {
      sizePrice = size.price;
      selectedSize = size.label;
    }
  }

  // 4. Compute total before return
  let total = sizePrice;

  if (withMessage) {
    total = total + 150;
  }

  if (withCandles) {
    total = total + 100;
  }

  return (
    <div className="cake-builder">

      <h2>🎂 Build Your Custom Cake</h2>

      <p className="cake-subtitle">
        Choose your favourite size, flavour and extras!
      </p>

      {/* Choose Size */}
      <h3>Choose Size</h3>

      <div className="cake-options">
        {sizes.map((size) => (
          <button
            key={size.id}
            className={sizeId === size.id ? "chip on" : "chip"}
            onClick={() => setSizeId(size.id)}
          >
            {size.label} - Rs {size.price}
          </button>
        ))}
      </div>

      {/* Choose Flavour */}
      <h3>Choose Flavour</h3>

      <div className="cake-options">
        {flavours.map((item) => (
          <button
            key={item}
            className={flavour === item ? "chip on" : "chip"}
            onClick={() => setFlavour(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Extras */}
      <h3>Choose Extras</h3>

      <div className="cake-extras">

        <button
          onClick={() => setWithMessage(!withMessage)}
        >
          {withMessage
            ? "✓ Message on cake (+ Rs 150)"
            : "Add message on cake (+ Rs 150)"}
        </button>

        <button
          onClick={() => setWithCandles(!withCandles)}
        >
          {withCandles
            ? "✓ Candles (+ Rs 100)"
            : "Add candles (+ Rs 100)"}
        </button>

      </div>

      {/* Total Price */}
      <div className="cake-total">
        <h3>Total: Rs {total}</h3>
      </div>

      {/* Cake Summary */}
      <p className="cake-summary">
        {flavour} cake, {selectedSize}
      </p>

    </div>
  );
}

export default CakeBuilder;
