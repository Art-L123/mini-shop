export default function FiltersPanel({
  search,
  onSearchChange,
  categories,
  category,
  onCategoryChange,
  sortBy,
  onSortByChange,
}) {
  return (
    <div className="toolbar">
      <input
        placeholder="Поиск по названию..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
        <option value="все">Все категории</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
        <option value="default">Без сортировки</option>
        <option value="priceAsc">Сначала дешевле</option>
        <option value="priceDesc">Сначала дороже</option>
        <option value="rating">По рейтингу</option>
      </select>
    </div>
  );
}
