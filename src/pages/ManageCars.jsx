import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCar,
  updateCar,
  deleteCar,
} from "../features/cars/carsSlice";
import { createCar, updateCarApi, deleteCarApi } from "../api/carApi";
import { toast } from "react-toastify";
import CarForm from "../components/CarForm";
import DeleteModal from "../components/DeleteModal";

export default function ManageCars() {
  const dispatch = useDispatch();
  const { cars } = useSelector((state) => state.cars);
  const { brands } = useSelector((state) => state.brands);

  const [editingCar, setEditingCar] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSubmit = async (car) => {
    try {
      if (editingCar) {
        const updated = await updateCarApi(editingCar.id, car);
        dispatch(updateCar(updated));
        toast.success("Car updated successfully");
        setEditingCar(null);
      } else {
        const created = await createCar(car);
        dispatch(addCar(created));
        toast.success("Car added successfully");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Car operation failed");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;

    try {
      await deleteCarApi(deleteTarget.id);

      dispatch(deleteCar(deleteTarget.id));
      toast.success("Car deleted successfully");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Car delete failed");
    }
  };

  const getBrandName = (brandId) => {
    const found = brands.find((brand) => brand.id === brandId);
    return found ? found.name : "Unknown";
  };

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <p className="section-mini">Admin Panel</p>
        <h1>Manage Cars</h1>
      </div>

      <div className="admin-crud-layout">
        <div className="admin-form-card">
          <CarForm
            key={editingCar ? editingCar.id : "new-car"}
            brands={brands}
            onSubmit={handleSubmit}
            editingCar={editingCar}
            onCancel={() => setEditingCar(null)}
          />
        </div>

        <div className="admin-list-card">
          <h2>Cars List</h2>

          {cars.length === 0 ? (
            <p>No cars found</p>
          ) : (
            cars.map((car) => (
              <div key={car.id} className="admin-item-row admin-car-row">
                <div className="admin-car-info">
                  <img
                    src={car.image}
                    alt={car.title}
                    className="admin-car-thumb"
                  />

                  <div>
                    <h3>{car.title}</h3>
                    <p>Brand: {getBrandName(car.brandId)}</p>
                    <p>Year: {car.year}</p>
                    <p>Fuel: {car.fuel}</p>
                    <p>Transmission: {car.transmission}</p>
                    <p>${Number(car.price).toLocaleString()}</p>
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditingCar(car)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => setDeleteTarget(car)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <DeleteModal
        isOpen={!!deleteTarget}
        title="Delete Car"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        confirmText="Yes"
        cancelText="No"
      />
    </section>
  );
}