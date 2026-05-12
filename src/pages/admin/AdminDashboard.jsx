export default function AdminDashboard() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head">
          <div className="section-kicker">Admin Panel</div>
          <h2 className="section-title">Dashboard</h2>
          <p className="section-subtitle">
            Welcome to Royal Motors admin dashboard.
          </p>
        </div>

        <div className="dashboard-grid">
          <div className="stat-card">
            <h3>24</h3>
            <p>Total Cars</p>
          </div>
          <div className="stat-card">
            <h3>8</h3>
            <p>Total Brands</p>
          </div>
          <div className="stat-card">
            <h3>12</h3>
            <p>Total Orders</p>
          </div>
          <div className="stat-card">
            <h3>2</h3>
            <p>User Roles</p>
          </div>
        </div>
      </div>
    </section>
  );
}