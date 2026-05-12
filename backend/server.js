/* global process */
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { pool } from "./db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "royal_motors_secret_key";

const mapCar = (car) => ({
  stock: car.stock,
  discountPercent: car.discount_percent,
  city: car.city,
  tags: car.tags || [],
  id: car.id,
  title: car.title,
  price: car.price ? Number(car.price) : null,
  year: car.year,
  fuel: car.fuel,
  transmission: car.transmission,
  image: car.image,
  brandId: car.brand_id,
  category: car.category,
  country: car.country,
  dealType: car.deal_type,
  rentPrice: car.rent_price ? Number(car.rent_price) : null,
});

const mapOrder = (order) => ({
  id: order.id,
  userId: order.user_id,
  userName: order.user_name,
  carId: order.car_id,
  carTitle: order.car_title,
  status: order.status,
  createdAt: order.created_at,
  orderType: order.order_type,
  rentDays: order.rent_days,
  totalPrice: order.total_price ? Number(order.total_price) : null,
});

const createAdminIfNotExists = async () => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    "admin@gmail.com",
  ]);

  if (result.rows.length === 0) {
    const hashedPassword = await bcrypt.hash("123456", 10);

    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
      ["Admin", "admin@gmail.com", hashedPassword, "admin"]
    );
  }
};

createAdminIfNotExists();

/* AUTH */
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (exists.rows.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
      [name, email, hashedPassword, "user"]
    );

    res.status(201).json({ message: "Registration successful" });
  } catch {
    res.status(500).json({ message: "Registration failed" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const foundUser = result.rows[0];

    const isMatch = await bcrypt.compare(password, foundUser.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: foundUser.id, role: foundUser.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
      },
      token,
    });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
});

/* BRANDS CRUD */
app.get("/api/brands", async (req, res) => {
  const result = await pool.query("SELECT * FROM brands ORDER BY id ASC");
  res.json(result.rows);
});

app.get("/api/brands/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM brands WHERE id = $1", [
    req.params.id,
  ]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Brand not found" });
  }

  res.json(result.rows[0]);
});

app.post("/api/brands", async (req, res) => {
  const { name, country } = req.body;

  const result = await pool.query(
    "INSERT INTO brands (name, country) VALUES ($1, $2) RETURNING *",
    [name, country]
  );

  res.status(201).json(result.rows[0]);
});

app.put("/api/brands/:id", async (req, res) => {
  const { name, country } = req.body;

  const result = await pool.query(
    "UPDATE brands SET name = $1, country = $2 WHERE id = $3 RETURNING *",
    [name, country, req.params.id]
  );

  res.json(result.rows[0]);
});

app.delete("/api/brands/:id", async (req, res) => {
  await pool.query("DELETE FROM brands WHERE id = $1", [req.params.id]);
  res.json({ message: "Brand deleted successfully" });
});

/* CARS CRUD */
app.get("/api/cars", async (req, res) => {
  const result = await pool.query("SELECT * FROM cars ORDER BY id ASC");
  res.json(result.rows.map(mapCar));
});

app.get("/api/cars/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM cars WHERE id = $1", [
    req.params.id,
  ]);

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Car not found" });
  }

  res.json(mapCar(result.rows[0]));
});

app.post("/api/cars", async (req, res) => {
  const {
    title,
    price,
    year,
    fuel,
    transmission,
    image,
    brandId,
    category,
    country,
    city,
    dealType,
    rentPrice,
    stock,
    discountPercent,
    tags,
  } = req.body;

  const result = await pool.query(
    `INSERT INTO cars 
    (title, price, year, fuel, transmission, image, brand_id, category, country, city, deal_type, rent_price, stock, discount_percent, tags)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    RETURNING *`,
    [
      title,
      price,
      year,
      fuel,
      transmission,
      image,
      brandId,
      category,
      country,
      city,
      dealType,
      rentPrice,
      stock,
      discountPercent,
      tags,
    ]
  );

  res.status(201).json(mapCar(result.rows[0]));
});

app.put("/api/cars/:id", async (req, res) => {
  const {
    title,
    price,
    year,
    fuel,
    transmission,
    image,
    brandId,
    category,
    country,
    dealType,
    rentPrice,
  } = req.body;

  const result = await pool.query(
    `UPDATE cars
     SET title = $1,
         price = $2,
         year = $3,
         fuel = $4,
         transmission = $5,
         image = $6,
         brand_id = $7,
         category = $8,
         country = $9,
         deal_type = $10,
         rent_price = $11
     WHERE id = $12
     RETURNING *`,
    [
      title,
      price,
      year,
      fuel,
      transmission,
      image,
      brandId,
      category,
      country,
      dealType,
      rentPrice,
      req.params.id,
    ]
  );

  res.json(mapCar(result.rows[0]));
});

app.delete("/api/cars/:id", async (req, res) => {
  await pool.query("DELETE FROM cars WHERE id = $1", [req.params.id]);
  res.json({ message: "Car deleted successfully" });
});

/* ORDERS CRUD */
app.get("/api/orders", async (req, res) => {
  const result = await pool.query("SELECT * FROM orders ORDER BY id ASC");
  res.json(result.rows.map(mapOrder));
});

app.post("/api/orders", async (req, res) => {
  const {
    userId,
    userName,
    carId,
    carTitle,
    orderType,
    rentDays,
    totalPrice,
  } = req.body;

  // ПРОВЕРКА КОЛИЧЕСТВА МАШИН

  const carStock = await pool.query(
    "SELECT stock FROM cars WHERE id = $1",
    [carId]
  );

  if (carStock.rows.length === 0) {
    return res.status(404).json({ message: "Car not found" });
  }

  if (carStock.rows[0].stock <= 0) {
    return res.status(400).json({ message: "Car is out of stock" });
  }

  await pool.query(
    "UPDATE cars SET stock = stock - 1 WHERE id = $1",
    [carId]
  );

  // СОЗДАНИЕ ЗАКАЗА

  const result = await pool.query(
    `INSERT INTO orders 
    (user_id, user_name, car_id, car_title, status, order_type, rent_days, total_price)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      userId,
      userName,
      carId,
      carTitle,
      "Pending",
      orderType || "purchase",
      rentDays || null,
      totalPrice || null,
    ]
  );

  res.status(201).json(mapOrder(result.rows[0]));
});
app.put("/api/orders/:id", async (req, res) => {
  const { status } = req.body;

  const result = await pool.query(
    "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
    [status, req.params.id]
  );

  res.json(mapOrder(result.rows[0]));
});

app.delete("/api/orders/:id", async (req, res) => {
  await pool.query("DELETE FROM orders WHERE id = $1", [req.params.id]);
  res.json({ message: "Order deleted successfully" });
});

/* FAVORITES MANY-TO-MANY */
app.get("/api/favorites", async (req, res) => {
  const result = await pool.query("SELECT * FROM favorites ORDER BY id ASC");

  res.json(
    result.rows.map((favorite) => ({
      id: favorite.id,
      userId: favorite.user_id,
      carId: favorite.car_id,
    }))
  );
});

app.post("/api/favorites", async (req, res) => {
  try {
    const { userId, carId } = req.body;

    const result = await pool.query(
      "INSERT INTO favorites (user_id, car_id) VALUES ($1, $2) RETURNING *",
      [userId, carId]
    );

    res.status(201).json({
      id: result.rows[0].id,
      userId: result.rows[0].user_id,
      carId: result.rows[0].car_id,
    });
  } catch {
    res.status(400).json({ message: "Already in favorites" });
  }
});

app.delete("/api/favorites/:id", async (req, res) => {
  await pool.query("DELETE FROM favorites WHERE id = $1", [req.params.id]);
  res.json({ message: "Favorite deleted successfully" });
});

app.listen(5000, () => {
  console.log("Backend is running on http://localhost:5000");
});