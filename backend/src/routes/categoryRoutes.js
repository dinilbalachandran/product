const express = require("express");
const router = express.Router();

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const validate = require("../middleware/validate");
const {
  createCategoryRules,
  updateCategoryRules,
  idParamRule,
} = require("../validators/categoryValidator");

router.route("/").get(getCategories).post(createCategoryRules, validate, createCategory);

router
  .route("/:id")
  .get(idParamRule, validate, getCategoryById)
  .put(updateCategoryRules, validate, updateCategory)
  .delete(idParamRule, validate, deleteCategory);

module.exports = router;
