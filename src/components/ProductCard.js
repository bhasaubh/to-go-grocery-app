function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h4>{name}</h4>
      <p>${price}</p>
      <button>Add to List</button>
    </div>
  );
}

export default ProductCard;
