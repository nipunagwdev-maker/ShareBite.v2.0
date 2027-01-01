import { useEffect, useMemo, useState } from "react";
import foodCoverImage from "../assets/available-food-page-cover-image.jpg";
import FoodCard from "../components/FoodCard.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { loadPosts } from "../utils/postsStorage.js";
import FoodSearchFilters from "../components/food/FoodSearchFilters.jsx";

function AvailableFoodPage() {
  const [posts, setPosts] = useState(loadPosts);

  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All locations");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [deadlineSort, setDeadlineSort] = useState("none");

  // Load posts from localStorage
  useEffect(() => {
    setPosts(loadPosts());
  }, []);

  // Get unique locations
  const locations = useMemo(
    () =>
      [...new Set(posts.map((post) => post.location).filter(Boolean))].sort(),
    [posts],
  );

  // Get unique categories
  const categories = useMemo(
    () =>
      [...new Set(posts.map((post) => post.category).filter(Boolean))].sort(),
    [posts],
  );

  // Filter and sort food
  const availableFood = useMemo(() => {
    let filtered = posts.filter(
      (food) => (food.status || "Available") === "Available",
    );

    // Search by food name or description
    if (search.trim()) {
      const query = search.toLowerCase().trim();

      filtered = filtered.filter(
        (food) =>
          food.title?.toLowerCase().includes(query) ||
          food.description?.toLowerCase().includes(query),
      );
    }

    // Filter by location
    if (selectedLocation !== "All locations") {
      filtered = filtered.filter((food) => food.location === selectedLocation);
    }

    // Filter by category
    if (selectedCategory !== "All categories") {
      filtered = filtered.filter((food) => food.category === selectedCategory);
    }

    // Sort by deadline
    if (deadlineSort !== "none") {
      filtered.sort((a, b) => {
        const dateA = new Date(a.expiresAt).getTime();
        const dateB = new Date(b.expiresAt).getTime();

        return deadlineSort === "soonest" ? dateA - dateB : dateB - dateA;
      });
    }

    return filtered;
  }, [posts, search, selectedLocation, selectedCategory, deadlineSort]);

  // Latest available donation
  const latest = posts
    .filter((food) => (food.status || "Available") === "Available")
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0];

  // Clear all filters
  function clearFilters() {
    setSearch("");
    setSelectedLocation("All locations");
    setSelectedCategory("All categories");
    setDeadlineSort("none");
  }

  // Handle food claim
  function handleClaim(id) {
    const selectedFood = availableFood.find((food) => food.id === id);

    if (!selectedFood) return;

    if (String(id).startsWith("demo-")) {
      alert(
        "This is a demonstration donation. Real claiming is not available yet.",
      );
      return;
    }

    alert(
      `You selected ${selectedFood.title}! Claim functionality coming soon.`,
    );
  }

  const hasActiveFilters =
    search ||
    selectedLocation !== "All locations" ||
    selectedCategory !== "All categories" ||
    deadlineSort !== "none";

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl leading-tight font-bold tracking-tight text-brand-dark sm:text-5xl lg:text-6xl">
              Fresh food, ready to share.
            </h1>

            <p className="mt-5 max-w-md text-lg text-muted">
              Browse surplus food in your community. Reduce waste, save money
              and share the goodness.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#food-search"
                className="rounded-full bg-tomato px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-tomato-dark"
              >
                Find Food
              </a>

              <a
                href="/#how"
                className="rounded-full border-2 border-line px-7 py-3 font-bold text-brand transition hover:border-brand"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img
              src={foodCoverImage}
              alt="Fresh surplus food ready to share"
              className="aspect-4/5 w-full rounded-3xl object-cover shadow-2xl shadow-brand/10 md:aspect-square"
            />

            {latest && (
              <div className="absolute -bottom-5 left-5 max-w-[80%] rounded-2xl bg-white px-5 py-4 shadow-xl shadow-brand/15">
                <div className="flex items-center gap-2 text-sm font-bold text-brand">
                  <span className="size-2.5 rounded-full bg-emerald-500" />
                  Available now
                </div>

                <p className="mt-1 truncate font-bold">{latest.title}</p>

                <p className="line-clamp-2 text-sm text-muted">
                  {latest.description}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Available Food Section */}
        <section id="food-list" className="scroll-mt-16 bg-tint py-20">
          <div className="mx-auto max-w-6xl px-6">
            {/* Section Heading */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-dark">
                Available Food
              </h2>

              <p className="mt-2 text-muted">
                Discover surplus food available in your community.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-6">
              {/* Search Bar */}
              <div className="relative">
                <svg
                  className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="2" />
                  <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search food (e.g. Rice, Bread, Fruits...)"
                  className="w-full rounded-xl border-2 border-line bg-white py-3.5 pr-4 pl-12 transition focus:border-brand focus:outline-none"
                />
              </div>

              {/* Filters */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Location */}
                <div>
                  <label
                    htmlFor="location-filter"
                    className="mb-2 block text-sm font-bold text-ink"
                  >
                    <span className="mr-2">📍</span>
                    Location
                  </label>

                  <select
                    id="location-filter"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 focus:border-brand focus:outline-none"
                  >
                    <option>All locations</option>

                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label
                    htmlFor="category-filter"
                    className="mb-2 block text-sm font-bold text-ink"
                  >
                    <span className="mr-2">🍱</span>
                    Category
                  </label>

                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 focus:border-brand focus:outline-none"
                  >
                    <option>All categories</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Deadline */}
                <div>
                  <label
                    htmlFor="deadline-filter"
                    className="mb-2 block text-sm font-bold text-ink"
                  >
                    <span className="mr-2">⏰</span>
                    Sort by deadline
                  </label>

                  <select
                    id="deadline-filter"
                    value={deadlineSort}
                    onChange={(e) => setDeadlineSort(e.target.value)}
                    className="w-full rounded-xl border-2 border-line bg-white px-4 py-3 focus:border-brand focus:outline-none"
                  >
                    <option value="none">Default order</option>
                    <option value="soonest">Ending soonest</option>
                    <option value="latest">Latest deadline</option>
                  </select>
                </div>
              </div>

              {/* Results and Clear Filters */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-sm text-muted">
                  Showing{" "}
                  <strong className="text-brand-dark">
                    {availableFood.length}
                  </strong>{" "}
                  of{" "}
                  {
                    posts.filter(
                      (food) => (food.status || "Available") === "Available",
                    ).length
                  }{" "}
                  available donations
                </p>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm font-bold text-tomato transition hover:text-tomato-dark"
                  >
                    Clear all filters ✕
                  </button>
                )}
              </div>
            </div>

            {/* Search and Filters Component */}
            <FoodSearchFilters
              filters={filters}
              onFilterChange={setFilters}
              locations={locations}
              categories={categories}
              resultCount={sortedFood.length}
            />

            {/* Demo Notice */}
            <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
              <strong>Demo mode:</strong> Sample food listings are created to
              demonstrate ShareBite. They are not real offers and cannot be
              claimed.
            </div>

            {/* Food Cards */}
            {sortedFood.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sortedFood.map((food) => (
                  <FoodCard key={food.id} food={food} onClaim={handleClaim} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
                <div className="text-5xl">🔍</div>

                <h3 className="mt-5 text-xl font-bold text-brand-dark">
                  No matching food found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-muted">
                  Try changing your search or filters to discover more available
                  food.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter foodPage />
    </div>
  );
}

export default AvailableFoodPage;
