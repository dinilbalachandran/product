const Category = require("../models/Category");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// @desc    Get all categories
// @route   GET /api/categories
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  return new ApiResponse(
    200,
    "Categories fetched successfully",
    categories,
    categories.length
  ).send(res);
});

// @desc    Get a single category by id
// @route   GET /api/categories/:id
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    throw ApiError.notFound("Category not found");
  }

  return new ApiResponse(200, "Category fetched successfully", category).send(
    res
  );
});

// @desc    Create a new category
// @route   POST /api/categories
const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const existing = await Category.findOne({ name: name.trim() });
  if (existing) {
    throw ApiError.conflict("A category with this name already exists");
  }

  const category = await Category.create({ name, description });

  return new ApiResponse(201, "Category created successfully", category).send(
    res,
    201
  );
});

// @desc    Update a category
// @route   PUT /api/categories/:id
const updateCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const category = await Category.findById(req.params.id);
  if (!category) {
    throw ApiError.notFound("Category not found");
  }

  if (name && name.trim() !== category.name) {
    const existing = await Category.findOne({ name: name.trim() });
    if (existing) {
      throw ApiError.conflict("A category with this name already exists");
    }
    category.name = name;
  }

  if (description !== undefined) {
    category.description = description;
  }

  await category.save();

  return new ApiResponse(200, "Category updated successfully", category).send(
    res
  );
});

// @desc    Delete a category
// @route   DELETE /api/categories/:id
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    throw ApiError.notFound("Category not found");
  }

  await category.deleteOne();

  return new ApiResponse(200, "Category deleted successfully", null).send(
    res
  );
});

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
