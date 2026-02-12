import { useApp } from "../context/AppContext";

function Pantry() {
  const { pantry } = useApp();

  return (
    <div className="page">
      <h2>Pantry</h2>
      {pantry.map((item, i) => (
        <div key={i}>
          {item.name} – Expiry: {item.expiry}
        </div>
      ))}
    </div>
  );
}

export default Pantry;
