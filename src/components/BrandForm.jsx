import { useState } from "react";

export default function BrandForm({ onSubmit, editingBrand, onCancel }) {
  const [name, setName] = useState(editingBrand ? editingBrand.name : "");
  const [country, setCountry] = useState(
    editingBrand ? editingBrand.country : ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !country.trim()) return;

    onSubmit({
      id: editingBrand ? editingBrand.id : Date.now(),
      name: name.trim(),
      country: country.trim(),
    });

    if (!editingBrand) {
      setName("");
      setCountry("");
    }
  };

  return (
    <form className="brand-form" onSubmit={handleSubmit}>
      <h2>{editingBrand ? "Edit Brand" : "Add Brand"}</h2>

      <input
        type="text"
        placeholder="Brand name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />

      <div className="form-actions">
        <button type="submit" className="btn">
          {editingBrand ? "Update Brand" : "Add Brand"}
        </button>

        {editingBrand && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}