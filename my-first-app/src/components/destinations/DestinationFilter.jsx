function DestinationFilter({ onFilter }) {
  return (
    <select onChange={(e) => onFilter(e.target.value)}>
      <option value="">Усі напрямки</option>
      <option value="Україна">Україна</option>
      <option value="Греція">Греція</option>
    </select>
  );
}
export default DestinationFilter;
