import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateOrderStatus } from "../features/orders/ordersSlice";
import { updateOrderApi } from "../api/orderApi";
import { toast } from "react-toastify";
import DeleteModal from "../components/DeleteModal";

export default function UserOrders() {
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.orders);
  const { cars } = useSelector((state) => state.cars);
  const { user } = useSelector((state) => state.auth);

  const [cancelTarget, setCancelTarget] = useState(null);

  const userOrders = orders.filter((order) => order.userId === user?.id);

  const getCarById = (carId) => {
    return cars.find((car) => car.id === carId);
  };

  const handleCancelOrder = async () => {
    if (!cancelTarget) return;

    try {
      const updated = await updateOrderApi(cancelTarget.id, {
        status: "Cancelled",
      });

      dispatch(
        updateOrderStatus({
          id: updated.id,
          status: updated.status,
        })
      );

      toast.success("Order cancelled successfully");
      setCancelTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    }
  };

  return (
    <section className="orders-page">
      <div className="cars-page-header">
        <p className="section-mini">Orders</p>
        <h1>My Orders</h1>
        <p className="cars-page-subtitle">
          Track your ordered vehicles and view current order details.
        </p>
      </div>

      {userOrders.length === 0 ? (
        <div className="admin-info-card">
          <h2>No orders yet</h2>
          <p>You have not placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-grid">
          {userOrders.map((order) => {
            const car = getCarById(order.carId);

            return (
              <div key={order.id} className="order-card">
                <div className="order-image-wrap">
                  <img
                    src={
                      car?.image ||
                      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={order.carTitle}
                    className="order-image"
                  />
                </div>

                <div className="order-card-content">
                  <h3>{order.carTitle}</h3>

                  {car && (
                    <>
                      <p>Year: {car.year}</p>
                      <p>Fuel: {car.fuel}</p>
                      <p>Transmission: {car.transmission}</p>
                      <div className="order-price">
                        ${Number(car.price).toLocaleString()}
                      </div>
                    </>
                  )}

                  <div className="order-meta">
                    <div className="order-meta-item">
                      <span>Order ID</span>
                      <strong>#{order.id}</strong>
                    </div>

                    <div className="order-meta-item">
                      <span>Status</span>
                      <strong
                        className={`status-badge status-${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </strong>
                    </div>

                    <div className="order-meta-item">
                      <span>Date</span>
                      <strong>{order.createdAt}</strong>
                    </div>
                  </div>

                  {order.status === "Pending" && (
                    <div className="order-card-actions">
                      <button
                        className="btn btn-danger"
                        onClick={() => setCancelTarget(order)}
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <DeleteModal
        isOpen={!!cancelTarget}
        title="Cancel Order"
        message="Are you sure you want to cancel this order?"
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancelOrder}
        confirmText="Yes"
        cancelText="No"
      />
    </section>
  );
}