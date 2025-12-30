import express from "express";
import cors from "cors";
import Product from "./Models/Product.js";
const app = express();

app.use(express.json());
app.use(cors());

app.post("/api/products", async (req, res) => {
  try {
    const { productCode, productName, category, price } = req.body;

    if (!productCode || !productName || !category || price == null) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const product = await Product.create(req.body);

    res.status(201).json({
      message: "Product created successfully",
      product
    });

  } catch (error) {

    // 🔑 Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Product Code already exists"
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});


app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({productCode:1}); // fetching all id.in sorted id 
    res.status(200).json(products);
  } catch (err) {
    res.status(404).json({ message: "Product Not Found" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    if (!productId) {
      res.status(404).json({
        message: "Product ID is required",
      });
    }
    const product = await Product.findOne({ productCode: productId });
    res.status(200).json({ Product: product });
  } catch (err) {
    res.status(404).json({ error: "Failed Fetching the Product" });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const updates = req.body;
    
    //  if (price === undefined) {
    //   return res.status(400).json({
    //     message: "Price is required"
    //   });
    // }

    const product = await Product.findOneAndUpdate(
      { productCode: productId },   // Search

    {$set:updates},  // Update 

      {new:true}
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update product",
    });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const productCode = req.params.id;

    if (!productCode) {
      return res.status(400).json({
        message: "Product code is required",
      });
    }

    const product = await Product.findOneAndDelete({
      productCode: productCode,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product,
    });

  } catch (err) {
    res.status(500).json({
      error: "Failed to delete product",
    });
  }
});


export default app;
