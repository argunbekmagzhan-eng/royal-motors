import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites } = useSelector((state) => state.favorites);
  const { cars } = useSelector((state) => state.cars);
  const { user } = useSelector((state) => state.auth);

  const userFavorites = favorites.filter((fav) => fav.userId === user?.id);

  const favoriteCars = userFavorites
    .map((fav) => cars.find((car) => car.id === fav.carId))
    .filter(Boolean);

  return (
    <section className="cars-page">
      <div className="cars-page-header">
        <p className="section-mini">Wishlist</p>
        <h1>My Favorites</h1>
        <p className="cars-page-subtitle">
          Cars you saved for later.
        </p>
      </div>

      {favoriteCars.length === 0 ? (
        <div className="admin-info-card">
          <h2>No favorite cars yet</h2>
          <p>Add cars to favorites from the car details page.</p>
        </div>
      ) : (
        <div className="cars-grid-page">
          {favoriteCars.map((car) => (
            <div key={car.id} className="shop-car-card">
              <div className="shop-car-image-wrap">
                <img src={car.image} alt={car.title} className="shop-car-image" />
                <div className="shop-car-badge">Favorite</div>
              </div>

              <div className="shop-car-content">
                <h3>{car.title}</h3>
                <p>Year: {car.year}</p>
                <p>Fuel: {car.fuel}</p>
                <p>Transmission: {car.transmission}</p>

                <div className="shop-car-footer">
                  <span>${Number(car.price).toLocaleString()}</span>
                  <Link to={`/cars/${car.id}`} className="small-btn-link">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}