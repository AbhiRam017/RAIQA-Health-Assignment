
import { useState } from "react";


function Counter({ onAdd }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);
  const handleAdd = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      
      <div>
        <button onClick={decrement}>-</button>
        <h2>{count}</h2>
        <button onClick={increment}>+</button>
        <br />
        <button onClick={handleAdd} >Add</button>
      </div>
    </div>
  );
}

export default Counter;