import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateOrderStatus, deleteOrder } from "../features/orders/ordersSlice";
import { updateOrderApi, deleteOrderApi } from "../api/orderApi";
import { toast } from "react-toastify";
import DeleteModal from "../components/DeleteModal";

export default function ManageOrders() {
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.orders);
  const { cars } = useSelector((state) => state.cars);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const getCarById = (carId) => cars.find((car) => car.id === carId);

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await updateOrderApi(id, { status });

      dispatch(
        updateOrderStatus({
          id: updated.id,
          status: updated.status,
        })
      );

      toast.success(`Order ${status.toLowerCase()} successfully`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Status update failed");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;

    try {
      await deleteOrderApi(deleteTarget.id);
      dispatch(deleteOrder(deleteTarget.id));
      toast.success("Order deleted successfully");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Order delete failed");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <p className="section-mini">Admin Panel</p>
        <h1>Manage Orders</h1>
        <p className="admin-page-subtitle">
          Review customer orders and update order status.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="admin-info-card">
          <h2>No orders found</h2>
          <p>There are no customer orders yet.</p>
        </div>
      ) : (
        <div className="admin-orders-grid">
          {orders.map((order) => {
            const car = getCarById(order.carId);
            const isPending = order.status === "Pending";

            return (
              <div key={order.id} className="admin-order-card">
                <img
                  src={
                    car?.image ||
                    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt={order.carTitle}
                  className="admin-order-image"
                />

                <div className="admin-order-content">
                  <div className="admin-order-top">
                    <div>
                      <h3>{order.carTitle}</h3>
                      <p>User: {order.userName}</p>
                    </div>

                    <span
                      className={`status-badge status-${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="admin-order-info-grid">
                    <div>
                      <span>Order ID</span>
                      <strong>#{order.id}</strong>
                    </div>

                    <div>
                      <span>Date</span>
                      <strong>{order.createdAt}</strong>
                    </div>

                    <div>
                      <span>Car</span>
                      <strong>{order.carTitle}</strong>
                    </div>
                  </div>

                  <div className="admin-order-actions">
                    {isPending ? (
                      <>
                        <button
                          className="btn btn-secondary"
                          onClick={() =>
                            handleStatusChange(order.id, "Approved")
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="btn outline-btn"
                          onClick={() =>
                            handleStatusChange(order.id, "Rejected")
                          }
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <p className="order-finished-text">
                        This order is already {order.status.toLowerCase()}.
                      </p>
                    )}

                    <button
                      className="btn btn-danger"
                      onClick={() => setDeleteTarget(order)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <DeleteModal
        isOpen={!!deleteTarget}
        title="Delete Order"
        message="Are you sure you want to delete this order?"
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        confirmText="Yes"
        cancelText="No"
      />
    </section>
  );
}