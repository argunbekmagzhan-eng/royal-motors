import { useSelector } from "react-redux";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="page-wrap">
      <div className="form-box">
        <h2>Dashboard</h2>
        <p>Welcome, {user?.name}</p>
        <p>Your role: {user?.role}</p>
      </div>
    </div>
  );
};

export default Dashboard;