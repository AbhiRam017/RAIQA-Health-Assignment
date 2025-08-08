import { useState, useEffect } from "react";
import Counter from "./Components/Counter.jsx";
import ListView from "./Components/ListView.jsx";
import "./App.css"; 

function App() {
  const [numbers, setNumbers] = useState([]);
  const [isAsc, setIsAsc] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("numbers");
    if (saved) {
      setNumbers(JSON.parse(saved));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("numbers", JSON.stringify(numbers));
  }, [numbers]);

  const handleAdd = (num) => {
    setNumbers((prev) => (prev.includes(num) ? prev : [...prev, num]));
  };

  const handleSort = () => {
    const sorted = [...numbers].sort((a, b) => (isAsc ? b - a : a - b));
    setNumbers(sorted);
    setIsAsc(!isAsc);
  };

  const handleReset = () => setNumbers([]);

  return (
    <div className="container">
      
      <h1>RAIQA Health Assignment </h1>
      <h2>Counter List</h2>
      <Counter onAdd={handleAdd} />
      <ListView
        numbers={numbers}
        isAsc={isAsc}
        onSort={handleSort}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;