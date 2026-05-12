import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import { addOrder } from "../features/orders/ordersSlice";
import { createOrder } from "../api/orderApi";
import { toast } from "react-toastify";

export default function Cart() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [selectedItems, setSelectedItems] = useState([]);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    setSelectedItems((prev) => prev.filter((itemId) => itemId !== id));
    toast.success("Car removed from cart");
  };

  const handleToggleSelect = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  const handlePlaceOrder = async () => {
    if (selectedItems.length === 0) {
      toast.error("Please select at least one car");
      return;
    }

    try {
      const selectedCars = cartItems.filter((car) =>
        selectedItems.includes(car.id)
      );

      for (const car of selectedCars) {
        const createdOrder = await createOrder({
          userId: user.id,
          userName: user.name,
          carId: car.id,
          carTitle: car.title,
        });

        dispatch(addOrder(createdOrder));
        dispatch(removeFromCart(car.id));
      }

      setSelectedItems([]);
      toast.success("Selected cars placed successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Order failed");
    }
  };

  return (
    <section className="cart-page">
      <div className="cars-page-header">
        <p className="section-mini">Shopping Cart</p>
        <h1>Your Cart</h1>
        <p className="cars-page-subtitle">
          Select the vehicles you want to order.
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="admin-info-card">
          <h2>Your cart is empty</h2>
          <p>Add cars to your cart first.</p>
        </div>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map((car) => {
              const isSelected = selectedItems.includes(car.id);

              return (
                <div
                  key={car.id}
                  className={`shop-car-card ${
                    isSelected ? "selected-cart-card" : ""
                  }`}
                >
                  <div className="cart-top-row">
                    <label className="custom-check">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(car.id)}
                      />
                      <span className="checkmark"></span>
                    </label>

                    {isSelected && <div className="selected-badge">Selected</div>}
                  </div>

                  <div className="shop-car-image-wrap">
                    <img
                      src={car.image}
                      alt={car.title}
                      className="shop-car-image"
                    />
                  </div>

                  <div className="shop-car-content">
                    <h3>{car.title}</h3>
                    <p>Year: {car.year}</p>
                    <p>Fuel: {car.fuel}</p>
                    <p>Transmission: {car.transmission}</p>

                    <div className="shop-car-footer">
                      <span>${Number(car.price).toLocaleString()}</span>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleRemove(car.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-actions-bar">
            <div className="cart-selected-info">
              Selected: <strong>{selectedItems.length}</strong>
            </div>

            <button className="btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </section>
  );
}