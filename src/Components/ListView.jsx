import "../Styles/ListView.css";

function ListView({ numbers, isAsc, onSort, onReset }) {


  const max = Math.max(...numbers);
  const min = Math.min(...numbers);

  return (
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div className="list">
        {numbers.map((num, index) => (
          <div
            key={index}
            className={`list-item ${num === max ? "max" : num === min ? "min" : ""}`}
          >
            {num}
          </div>
        ))}
      </div>
      <div>
        <button onClick={onSort} >
          Sort {isAsc ? "↓" : "↑"}
        </button>
        <button onClick={onReset} >
          Reset List
        </button>
      </div>
    </div>
  );
}

export default ListView;