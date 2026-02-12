function FilterBar() {
  return (
    <div className="filters">
      <label><input type="checkbox" /> Vegan</label>
      <label><input type="checkbox" /> In-Stock</label>
      <label><input type="checkbox" /> On-Sale</label>
    </div>
  );
}

export default FilterBar;
