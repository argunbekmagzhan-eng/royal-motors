import { Link } from "react-router-dom";

export default function CarCard({ car, brandName, onDelete, isAdmin = false }) {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.title} className="car-image" />

      <div className="car-card-body">
        <h3>{car.title}</h3>
        <p><strong>Brand:</strong> {brandName}</p>
        <p><strong>Year:</strong> {car.year}</p>
        <p><strong>Fuel:</strong> {car.fuel}</p>
        <p><strong>Transmission:</strong> {car.transmission}</p>
        <p className="price">${Number(car.price).toLocaleString()}</p>

        <div className="card-actions">
          <Link to={`/cars/${car.id}`} className="btn btn-primary small-btn">
            Details
          </Link>

          {isAdmin && (
            <button
              className="btn btn-danger small-btn"
              onClick={() => onDelete(car)}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}