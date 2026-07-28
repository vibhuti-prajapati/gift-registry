'use client';

export default function FilterSortBar({
  categories,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
}) {
  const selectClass =
    'rounded-full border border-blush-200 bg-white px-4 py-2 text-sm text-[#7a6a60] shadow-soft focus:outline-none focus:ring-2 focus:ring-blush-200';

  return (
    <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className={selectClass}
      >
        <option value="all">all categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className={selectClass}
      >
        <option value="all">all gifts</option>
        <option value="available">available only</option>
        <option value="reserved">reserved only</option>
      </select>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className={selectClass}
      >
        <option value="priority">sort: my priority</option>
        <option value="price-asc">sort: price low → high</option>
        <option value="price-desc">sort: price high → low</option>
        <option value="name">sort: name (a–z)</option>
      </select>
    </div>
  );
}
