import { useState } from "react";
import { useSelector } from "react-redux";

export default function CarForm({ onSubmit, initialData }) {
  const { brands } = useSelector((state) => state.brands);

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    price: initialData?.price || "",
    rentPrice: initialData?.rentPrice || "",
    year: initialData?.year || "",
    fuel: initialData?.fuel || "",
    transmission: initialData?.transmission || "",
    image: initialData?.image || "",
    brandId: initialData?.brandId || brands[0]?.id || "",
    category: initialData?.category || "Sport",
    country: initialData?.country || "Kazakhstan",
    city: initialData?.city || "Almaty",
    dealType: initialData?.dealType || "both",
    stock: initialData?.stock || 1,
    discountPercent: initialData?.discountPercent || 0,
    tags: initialData?.tags?.join(", ") || "",
  });

  const cleanNumber = (value) => {
    const cleaned = String(value || "").replace(/[^0-9.]/g, "");
    return cleaned ? Number(cleaned) : null;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const priceNumber = cleanNumber(formData.price);
    const rentPriceNumber = cleanNumber(formData.rentPrice);

    if (
      (formData.dealType === "sale" || formData.dealType === "both") &&
      !priceNumber
    ) {
      alert("Please enter sale price. Example: 85000");
      return;
    }

    if (
      (formData.dealType === "rent" || formData.dealType === "both") &&
      !rentPriceNumber
    ) {
      alert("Please enter rent price. Example: 300");
      return;
    }

    const tagsArray = formData.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    onSubmit({
      ...formData,
      price: priceNumber,
      rentPrice: rentPriceNumber,
      year: Number(formData.year),
      brandId: Number(formData.brandId),
      stock: Number(formData.stock),
      discountPercent: Number(formData.discountPercent),
      tags: tagsArray,
    });
  };

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Car title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        name="price"
        placeholder="Sale price"
        value={formData.price}
        onChange={handleChange}
      />

      <input
        name="rentPrice"
        placeholder="Rent price per day"
        value={formData.rentPrice}
        onChange={handleChange}
      />

      <input
        name="year"
        placeholder="Year"
        value={formData.year}
        onChange={handleChange}
        required
      />

      <input
        name="fuel"
        placeholder="Fuel type"
        value={formData.fuel}
        onChange={handleChange}
        required
      />

      <input
        name="transmission"
        placeholder="Transmission"
        value={formData.transmission}
        onChange={handleChange}
        required
      />

      <input
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
        required
      />

      <select name="brandId" value={formData.brandId} onChange={handleChange}>
        {brands.map((brand) => (
          <option key={brand.id} value={brand.id}>
            {brand.name}
          </option>
        ))}
      </select>

      <select name="category" value={formData.category} onChange={handleChange}>
        <option value="Sport">Sport</option>
        <option value="SUV">SUV</option>
        <option value="Luxury">Luxury</option>
        <option value="Electric">Electric</option>
        <option value="Business">Business</option>
        <option value="Family">Family</option>
        <option value="Budget">Budget</option>
      </select>

      <select name="country" value={formData.country} onChange={handleChange}>
        <option value="Kazakhstan">Kazakhstan</option>
        <option value="Germany">Germany</option>
        <option value="Japan">Japan</option>
        <option value="USA">USA</option>
        <option value="UAE">UAE</option>
        <option value="South Korea">South Korea</option>
        <option value="Italy">Italy</option>
        <option value="United Kingdom">United Kingdom</option>
        <option value="France">France</option>
        <option value="China">China</option>
      </select>

      <select name="city" value={formData.city} onChange={handleChange}>
        <option value="Almaty">Almaty</option>
        <option value="Astana">Astana</option>
        <option value="Shymkent">Shymkent</option>
        <option value="Dubai">Dubai</option>
        <option value="Berlin">Berlin</option>
        <option value="Tokyo">Tokyo</option>
        <option value="Seoul">Seoul</option>
        <option value="New York">New York</option>
        <option value="London">London</option>
        <option value="Paris">Paris</option>
      </select>

      <select name="dealType" value={formData.dealType} onChange={handleChange}>
        <option value="both">Sale and Rent</option>
        <option value="sale">Sale only</option>
        <option value="rent">Rent only</option>
      </select>

      <input
        name="stock"
        type="number"
        min="0"
        placeholder="Stock quantity"
        value={formData.stock}
        onChange={handleChange}
        required
      />

      <input
        name="discountPercent"
        type="number"
        min="0"
        max="90"
        placeholder="Discount %"
        value={formData.discountPercent}
        onChange={handleChange}
      />

      <input
        name="tags"
        placeholder="Tags: Luxury, Budget, For Flex"
        value={formData.tags}
        onChange={handleChange}
      />

      <button className="btn" type="submit">
        {initialData ? "Update Car" : "Add Car"}
      </button>
    </form>
  );
}