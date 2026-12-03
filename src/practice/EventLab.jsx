
function EventLab() {
  // First: Named function
  function sayHello() {
    console.log("Hello!");
  }

  // Second: List of names
  const names = ["Brownies", "Rolls", "Cookies"];

  return (
    <div>
      <h2>Event Lab</h2>

      <button onClick={sayHello()}>
        Say hello
      </button>

      <button onClick={() => console.log("Added")}>
        Add
      </button>

      {names.map((name) => (
        <button
          key={name}
          onClick={() => console.log("Chosen:", name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default EventLab;
