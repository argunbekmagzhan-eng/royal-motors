import { useSelector } from "react-redux";

export default function AdminDashboard() {
  const { brands } = useSelector((state) => state.brands);
  const { cars } = useSelector((state) => state.cars);
  const { orders } = useSelector((state) => state.orders);

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <p className="section-mini">Admin Panel</p>
        <h1>Dashboard</h1>
        <p className="admin-page-subtitle">
          Manage brands, cars and customer orders from one panel.
        </p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span>Total Brands</span>
          <h3>{brands.length}</h3>
        </div>

        <div className="admin-stat-card">
          <span>Total Cars</span>
          <h3>{cars.length}</h3>
        </div>

        <div className="admin-stat-card">
          <span>Total Orders</span>
          <h3>{orders.length}</h3>
        </div>

        <div className="admin-stat-card">
          <span>User Roles</span>
          <h3>2</h3>
        </div>
      </div>

      <div className="admin-info-card">
        <h2>System Overview</h2>
        <p>
          This admin panel allows you to create, update and delete brands and
          cars, manage customer orders and monitor the main data of the Royal
          Motors platform.
        </p>
      </div>
    </section>
  );
}