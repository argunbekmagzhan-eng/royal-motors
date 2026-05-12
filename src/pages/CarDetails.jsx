import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { addFavorite, deleteFavorite } from "../features/favorites/favoritesSlice";
import { createFavorite, deleteFavoriteApi } from "../api/favoriteApi";
import { createOrder } from "../api/orderApi";
import { addOrder } from "../features/orders/ordersSlice";

export default function CarDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { cars } = useSelector((state) => state.cars);
  const { brands } = useSelector((state) => state.brands);
  const { favorites } = useSelector((state) => state.favorites);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const [rentDays, setRentDays] = useState(3);

  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <section className="product-page">
        <div className="product-not-found">Car not found</div>
      </section>
    );
  }

  const getBrandName = (brandId) => {
    const found = brands.find((brand) => brand.id === brandId);
    return found ? found.name : "Unknown";
  };

  const currentFavorite = favorites.find(
    (fav) => fav.userId === user?.id && fav.carId === car?.id
  );

  const canBuy = car.dealType === "sale" || car.dealType === "both";
  const canRent = car.dealType === "rent" || car.dealType === "both";

  const handleBuyCar = async () => {
    if (!isAuthenticated || user?.role !== "user") {
      toast.error("Only users can buy cars");
      return;
    }

    try {
      const createdOrder = await createOrder({
        userId: user.id,
        userName: user.name,
        carId: car.id,
        carTitle: car.title,
        orderType: "purchase",
        totalPrice: car.price,
      });

      dispatch(addOrder(createdOrder));
      toast.success("Purchase request sent");
    } catch (error) {
      toast.error(error.response?.data?.message || "Purchase failed");
    }
  };

  const handleRentCar = async () => {
    if (!isAuthenticated || user?.role !== "user") {
      toast.error("Only users can rent cars");
      return;
    }

    if (!rentDays || rentDays < 1) {
      toast.error("Please enter correct rent days");
      return;
    }

    try {
      const createdOrder = await createOrder({
        userId: user.id,
        userName: user.name,
        carId: car.id,
        carTitle: car.title,
        orderType: "rental",
        rentDays: Number(rentDays),
        totalPrice: Number(car.rentPrice) * Number(rentDays),
      });

      dispatch(addOrder(createdOrder));
      toast.success("Rental request sent");
    } catch (error) {
      toast.error(error.response?.data?.message || "Rental failed");
    }
  };

  const handleFavorite = async () => {
    if (!isAuthenticated || user?.role !== "user") {
      toast.error("Only users can add favorites");
      return;
    }

    try {
      if (currentFavorite) {
        await deleteFavoriteApi(currentFavorite.id);
        dispatch(deleteFavorite(currentFavorite.id));
        toast.success("Removed from favorites");
      } else {
        const created = await createFavorite({
          userId: user.id,
          carId: car.id,
        });

        dispatch(addFavorite(created));
        toast.success("Added to favorites");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Favorite action failed");
    }
  };

  return (
    <section className="product-page">
      <div className="product-layout">
        <div className="product-gallery">
          <div className="product-main-image-box">
            <img src={car.image} alt={car.title} className="product-main-image" />
          </div>
        </div>

        <div className="product-info-card">
          <p className="section-mini">Luxury Details</p>
          <h1>{car.title}</h1>

          <div className="product-price-block">
            {canBuy && car.price && (
              <div className="product-price">
                Sale: ${Number(car.price).toLocaleString()}
              </div>
            )}

            {canRent && car.rentPrice && (
              <div className="product-rent-price">
                Rent: ${Number(car.rentPrice).toLocaleString()} / day
              </div>
            )}
          </div>

          <div className="product-specs">
            <div className="product-spec-item">
              <span>Brand</span>
              <strong>{getBrandName(car.brandId)}</strong>
            </div>

            <div className="product-spec-item">
              <span>Category</span>
              <strong>{car.category || "Not selected"}</strong>
            </div>

            <div className="product-spec-item">
              <span>Country</span>
              <strong>{car.country || "Not selected"}</strong>
            </div>

            <div className="product-spec-item">
              <span>Deal Type</span>
              <strong>
                {car.dealType === "both"
                  ? "Sale and Rent"
                  : car.dealType === "rent"
                  ? "Rent only"
                  : "Sale only"}
              </strong>
            </div>

            <div className="product-spec-item">
              <span>Year</span>
              <strong>{car.year}</strong>
            </div>

            <div className="product-spec-item">
              <span>Fuel</span>
              <strong>{car.fuel}</strong>
            </div>

            <div className="product-spec-item">
              <span>Transmission</span>
              <strong>{car.transmission}</strong>
            </div>
          </div>

          <p className="product-description">
            This premium vehicle combines strong performance, elegant design,
            modern comfort and a luxury driving experience.
          </p>

          {user?.role === "user" && (
            <>
              {canRent && (
                <div className="rent-days-box">
                  <label>Rent days</label>
                  <input
                    type="number"
                    min="1"
                    value={rentDays}
                    onChange={(e) => setRentDays(e.target.value)}
                  />
                  <span>
                    Total rent: $
                    {(Number(car.rentPrice || 0) * Number(rentDays || 0)).toLocaleString()}
                  </span>
                </div>
              )}

              <div className="product-actions">
                {canBuy && (
                  <button className="btn" onClick={handleBuyCar}>
                    Buy Car
                  </button>
                )}

                {canRent && (
                  <button className="btn outline-btn" onClick={handleRentCar}>
                    Rent Car
                  </button>
                )}

                <button
                  className={`btn ${
                    currentFavorite ? "favorite-active-btn" : "outline-btn"
                  }`}
                  onClick={handleFavorite}
                >
                  {currentFavorite ? "♥ Favorite" : "♡ Add Favorite"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}