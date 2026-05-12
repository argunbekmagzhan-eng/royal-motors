import { ToastContainer } from "react-toastify";

export default function NotificationProvider() {
  return <ToastContainer position="top-right" autoClose={900} />;
}