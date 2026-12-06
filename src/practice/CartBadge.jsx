import { useState } from "react";
function CartBadge() {
  const [count, setCount] = useState(0);
  const [warning, setWarning] = useState("Big order!");
if (count > 5) {
  console.log(warning);
}
 function addItem() {
  setCount(count + 1);
}
  function clear() {
    setCount(0);
  }
  return (
    <div>
      <h2>Cart: {count}</h2>
      <button onClick={addItem}>
        Add item
      </button>
      <button onClick={clear}>
        Clear
      </button>
      {count > 0 && <p>Your box has items</p>}
    </div>
  );
}
export default CartBadge;

