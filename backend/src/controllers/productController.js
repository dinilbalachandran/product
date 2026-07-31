const Product = require("../models/Product");
const Category = require("../models/Category");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

const CATEGORY_FIELDS = "name description";

// @desc    Get all products
// @route   GET /api/products
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find()
    .populate("category", CATEGORY_FIELDS)
    .sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    "Products fetched successfully",
    products,
    products.length
  ).send(res);
});

// @desc    Get a single product by id
// @route   GET /api/products/:id
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    "category",
    CATEGORY_FIELDS
  );

  if (!product) {
    throw ApiError.notFound("Product not found");
  }

  return new ApiResponse(200, "Product fetched successfully", product).send(
    res
  );
});

// @desc    Create a new product
// @route   POST /api/products
const createProduct = asyncHandler(async (req, res) => {
  const { title, description, price, image, category, rating } = req.body;

  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    throw ApiError.badRequest("Category does not exist");
  }

  const product = await Product.create({
    title,
    description,
    price,
    image,
    category,
    rating,
  });

  const populated = await product.populate("category", CATEGORY_FIELDS);

  return new ApiResponse(201, "Product created successfully", populated).send(
    res,
    201
  );
});

// @desc    Update a product
// @route   PUT /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
  const { title, description, price, image, category, rating } = req.body;

  const product = await Product.findById(req.params.id);
  if (!product) {
    throw ApiError.notFound("Product not found");
  }

  if (category) {
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      throw ApiError.badRequest("Category does not exist");
    }
    product.category = category;
  }

  if (title !== undefined) product.title = title;
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = price;
  if (image !== undefined) product.image = image;
  if (rating?.rate !== undefined) product.rating.rate = rating.rate;
  if (rating?.count !== undefined) product.rating.count = rating.count;

  await product.save();
  const populated = await product.populate("category", CATEGORY_FIELDS);

  return new ApiResponse(200, "Product updated successfully", populated).send(
    res
  );
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw ApiError.notFound("Product not found");
  }

  await product.deleteOne();

  return new ApiResponse(200, "Product deleted successfully", null).send(res);
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
