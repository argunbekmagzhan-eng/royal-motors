import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, updateProfile } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import DeleteModal from "../components/DeleteModal";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const { orders } = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [logoutModal, setLogoutModal] = useState(false);

  if (!user) {
    return (
      <section className="profile-modern-page">
        <div className="profile-modern-card">
          <h2>No user data</h2>
        </div>
      </section>
    );
  }

  const userOrders = orders.filter((order) => order.userId === user.id);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    dispatch(
      updateProfile({
        name: name.trim(),
        email: email.trim(),
      })
    );

    toast.success("Profile updated successfully");
    setIsEditOpen(false);
  };

  return (
    <section className="profile-premium-page">
      <div className="profile-premium-wrapper">
        <div className="profile-premium-left">
          <div className="profile-glow"></div>

          <div className="profile-avatar-large">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>

          <h1>{user.name}</h1>
          <p className="profile-premium-email">{user.email}</p>

          <div className="profile-role-chip">
            {user.role === "admin" ? "Administrator" : "User"}
          </div>

          <div className="profile-main-actions">
            <button className="btn outline-btn" onClick={() => setIsEditOpen(true)}>
              Edit Profile
            </button>

            <button className="btn btn-danger" onClick={() => setLogoutModal(true)}>
              Logout
            </button>
          </div>
        </div>

        <div className="profile-premium-right">
          <div className="profile-info-panel">
            <h2>Account Overview</h2>

            <div className="profile-info-grid">
              <div className="profile-info-box">
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>

              <div className="profile-info-box">
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>

              <div className="profile-info-box">
                <span>Role</span>
                <strong>{user.role}</strong>
              </div>

              <div className="profile-info-box">
                <span>Total Orders</span>
                <strong>{userOrders.length}</strong>
              </div>
            </div>
          </div>

          <div className="profile-info-panel">
            <h2>Activity</h2>
            <p className="profile-activity-text">
              Your profile stores account information and your order activity in Royal Motors.
              You can edit your personal information and continue managing your selected vehicles.
            </p>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <div className="modal-overlay">
          <div className="modal-box profile-edit-modal">
            <h3>Edit Profile</h3>

            <form onSubmit={handleSaveProfile} className="profile-edit-form">
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn outline-btn"
                  onClick={() => setIsEditOpen(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <DeleteModal
        isOpen={logoutModal}
        title="Logout"
        message="Are you sure you want to logout?"
        onClose={() => setLogoutModal(false)}
        onConfirm={handleLogout}
        confirmText="Yes"
        cancelText="No"
      />
    </section>
  );
}