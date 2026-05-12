import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Cars() {
  const { cars } = useSelector((state) => state.cars);
  const { brands } = useSelector((state) => state.brands);

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dealFilter, setDealFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const getBrandName = (brandId) => {
    const found = brands.find((brand) => brand.id === brandId);
    return found ? found.name : "Unknown";
  };

  const filteredCars = cars.filter((car) => {
    const finalPrice =
      car.discountPercent > 0
        ? Math.round(car.price * (1 - car.discountPercent / 100))
        : car.price;

    const matchesSearch = car.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand =
      brandFilter === "all" || car.brandId === Number(brandFilter);

    const matchesCategory =
      categoryFilter === "all" || car.category === categoryFilter;

    const matchesDeal =
      dealFilter === "all" ||
      (dealFilter === "sale" &&
        (car.dealType === "sale" || car.dealType === "both")) ||
      (dealFilter === "rent" &&
        (car.dealType === "rent" || car.dealType === "both"));

    const matchesCountry =
      countryFilter === "all" || car.country === countryFilter;

    const matchesCity =
      cityFilter === "all" || car.city === cityFilter;

    const matchesTag =
      tagFilter === "all" || car.tags?.includes(tagFilter);

    const matchesMinPrice =
      !minPrice || finalPrice >= Number(minPrice);

    const matchesMaxPrice =
      !maxPrice || finalPrice <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesBrand &&
      matchesCategory &&
      matchesDeal &&
      matchesCountry &&
      matchesCity &&
      matchesTag &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  return (
    <section className="cars-page">
      <div className="cars-page-header">
        <p className="section-mini">Luxury Collection</p>

        <h1>Explore Premium Cars</h1>

        <p className="cars-page-subtitle">
          Search premium vehicles with advanced filters.
        </p>
      </div>

      <div className="top-search-bar">
        <input
          type="text"
          placeholder="Search car model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn"
          onClick={() => setIsFiltersOpen(true)}
        >
          Filters
        </button>
      </div>

      {isFiltersOpen && (
        <div className="filter-drawer">
          <div className="filter-drawer-header">
            <h2>Filters</h2>

            <button
              className="close-filter-btn"
              onClick={() => setIsFiltersOpen(false)}
            >
              ✕
            </button>
          </div>

          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
          >
            <option value="all">All Brands</option>

            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Sport">Sport</option>
            <option value="SUV">SUV</option>
            <option value="Luxury">Luxury</option>
            <option value="Electric">Electric</option>
            <option value="Business">Business</option>
            <option value="Family">Family</option>
            <option value="Budget">Budget</option>
          </select>

          <select
            value={dealFilter}
            onChange={(e) => setDealFilter(e.target.value)}
          >
            <option value="all">Sale / Rent</option>
            <option value="sale">Sale</option>
            <option value="rent">Rent</option>
          </select>

          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
          >
            <option value="all">All Countries</option>
            <option value="Kazakhstan">Kazakhstan</option>
            <option value="Germany">Germany</option>
            <option value="Japan">Japan</option>
            <option value="USA">USA</option>
            <option value="UAE">UAE</option>
            <option value="Italy">Italy</option>
            <option value="France">France</option>
            <option value="United Kingdom">United Kingdom</option>
          </select>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            <option value="all">All Cities</option>
            <option value="Almaty">Almaty</option>
            <option value="Astana">Astana</option>
            <option value="Dubai">Dubai</option>
            <option value="Tokyo">Tokyo</option>
            <option value="Berlin">Berlin</option>
            <option value="London">London</option>
            <option value="Paris">Paris</option>
          </select>

          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          >
            <option value="all">All Tags</option>
            <option value="Luxury">Luxury</option>
            <option value="Budget">Budget</option>
            <option value="Business">Business</option>
            <option value="For Flex">For Flex</option>
            <option value="Family">Family</option>
            <option value="Sport">Sport</option>
            <option value="Electric">Electric</option>
          </select>

          <input
            type="number"
            placeholder="Price from"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price to"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <button
            className="btn"
            onClick={() => setIsFiltersOpen(false)}
          >
            Apply Filters
          </button>
        </div>
      )}

      <div className="cars-grid-page">
        {filteredCars.length === 0 ? (
          <div className="admin-info-card">
            <h2>No cars found</h2>
            <p>Try another filter option.</p>
          </div>
        ) : (
          filteredCars.map((car) => {
            const finalPrice =
              car.discountPercent > 0
                ? Math.round(
                    car.price *
                      (1 - car.discountPercent / 100)
                  )
                : car.price;

            return (
              <div key={car.id} className="shop-car-card">
                <div className="shop-car-image-wrap">
                  <img
                    src={car.image}
                    alt={car.title}
                    className="shop-car-image"
                  />

                  <div className="shop-car-badge">
                    {getBrandName(car.brandId)}
                  </div>

                  {car.discountPercent > 0 && (
                    <div className="discount-badge">
                      -{car.discountPercent}%
                    </div>
                  )}
                </div>

                <div className="shop-car-content">
                  <h3>{car.title}</h3>

                  <p>Category: {car.category}</p>
                  <p>Country: {car.country}</p>
                  <p>City: {car.city}</p>
                  <p>Stock: {car.stock}</p>

                  <p>
                    Tags:{" "}
                    {car.tags?.length
                      ? car.tags.join(", ")
                      : "No tags"}
                  </p>
                </div>

                <div className="shop-car-footer">
                  <div className="car-price-stack">
                    {car.discountPercent > 0 ? (
                      <>
                        <small
                          style={{
                            textDecoration: "line-through",
                            opacity: 0.6,
                          }}
                        >
                          $
                          {Number(car.price).toLocaleString()}
                        </small>

                        <span>
                          $
                          {Number(finalPrice).toLocaleString()}
                        </span>
                      </>
                    ) : (
                      <span>
                        $
                        {Number(car.price).toLocaleString()}
                      </span>
                    )}

                    {(car.dealType === "rent" ||
                      car.dealType === "both") &&
                      car.rentPrice && (
                        <small>
                          $
                          {Number(
                            car.rentPrice
                          ).toLocaleString()}{" "}
                          / day
                        </small>
                      )}
                  </div>

                  <Link
                    to={`/cars/${car.id}`}
                    className="small-btn-link"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}