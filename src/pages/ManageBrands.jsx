import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBrand,
  updateBrand,
  deleteBrand,
} from "../features/brands/brandsSlice";
import { deleteCarsByBrandId } from "../features/cars/carsSlice";
import { createBrand, updateBrandApi, deleteBrandApi } from "../api/brandApi";
import { toast } from "react-toastify";
import BrandForm from "../components/BrandForm";
import DeleteModal from "../components/DeleteModal";

export default function ManageBrands() {
  const dispatch = useDispatch();
  const { brands } = useSelector((state) => state.brands);

  const [editingBrand, setEditingBrand] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSubmit = async (brand) => {
    try {
      if (editingBrand) {
        const updated = await updateBrandApi(editingBrand.id, brand);
        dispatch(updateBrand(updated));
        toast.success("Brand updated successfully");
        setEditingBrand(null);
      } else {
        const created = await createBrand(brand);
        dispatch(addBrand(created));
        toast.success("Brand added successfully");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Brand operation failed");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;

    try {
      await deleteBrandApi(deleteTarget.id);

      dispatch(deleteBrand(deleteTarget.id));
      dispatch(deleteCarsByBrandId(deleteTarget.id));

      toast.success("Brand deleted successfully");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Brand delete failed");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <p className="section-mini">Admin Panel</p>
        <h1>Manage Brands</h1>
      </div>

      <div className="admin-crud-layout">
        <div className="admin-form-card">
          <BrandForm
            key={editingBrand ? editingBrand.id : "new-brand"}
            onSubmit={handleSubmit}
            editingBrand={editingBrand}
            onCancel={() => setEditingBrand(null)}
          />
        </div>

        <div className="admin-list-card">
          <h2>Brands List</h2>

          {brands.length === 0 ? (
            <p>No brands found</p>
          ) : (
            brands.map((brand) => (
              <div key={brand.id} className="admin-item-row">
                <div>
                  <h3>{brand.name}</h3>
                  <p>{brand.country}</p>
                </div>

                <div className="item-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditingBrand(brand)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => setDeleteTarget(brand)}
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
        title="Delete Brand"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? All related cars will also be removed.`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        confirmText="Yes"
        cancelText="No"
      />
    </section>
  );
}