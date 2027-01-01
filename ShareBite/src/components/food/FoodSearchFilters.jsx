function FoodSearchFilters({
  filters,
  onFilterChange,
  locations,
  categories,
  resultCount,
}) {
  const updateFilter = (name, value) => {
    onFilterChange((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      location: "",
      category: "",
      expiry: "",
      sort: "newest",
    });
  };

  const hasFilters =
    filters.search || filters.location || filters.category || filters.expiry;

  return (
    <div
      id="food-search"
      className="mt-8 rounded-3xl border border-line bg-white p-5 shadow-sm md:p-7"
    >
      {/* Search */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-dark">
          Search for food
        </label>

        <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10">
          <span className="text-xl">🔍</span>

          <input
            type="search"
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            placeholder="Search meals, fruits, bakery items..."
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-dark">
            Location
          </label>

          <select
            value={filters.location}
            onChange={(e) => updateFilter("location", e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-dark">
            Food category
          </label>

          <select
            value={filters.category}
            onChange={(e) => updateFilter("category", e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-dark">
            Expiry period
          </label>

          <select
            value={filters.expiry}
            onChange={(e) => updateFilter("expiry", e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="">Any time</option>
            <option value="today">Expiring today</option>
            <option value="tomorrow">Expiring tomorrow</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-brand-dark">
            Sort by
          </label>

          <select
            value={filters.sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="newest">Newest first</option>
            <option value="expiring">Expiring soon</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <p className="text-sm text-muted">
          Showing <strong className="text-brand-dark">{resultCount}</strong>{" "}
          food listings
        </p>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters && filters.sort === "newest"}
          className="text-sm font-bold text-brand transition hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}

export default FoodSearchFilters;
