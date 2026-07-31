const { body, param } = require("express-validator");

const createProductRules = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 150 })
    .withMessage("Title must be at most 150 characters"),
  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 2000 })
    .withMessage("Description must be at most 2000 characters"),
  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("image")
    .trim()
    .notEmpty()
    .withMessage("Image URL is required")
    .isURL()
    .withMessage("Image must be a valid URL"),
  body("category")
    .trim()
    .notEmpty()
    .withMessage("Category is required")
    .isMongoId()
    .withMessage("Category must be a valid category id"),
  body("rating.rate")
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage("Rating rate must be between 0 and 5"),
  body("rating.count")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Rating count must be a non-negative integer"),
];

const updateProductRules = [
  param("id").isMongoId().withMessage("Invalid product id"),
  body("title")
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage("Title must be at most 150 characters"),
  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 2000 })
    .withMessage("Description must be at most 2000 characters"),
  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Image must be a valid URL"),
  body("category")
    .optional()
    .trim()
    .isMongoId()
    .withMessage("Category must be a valid category id"),
  body("rating.rate")
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage("Rating rate must be between 0 and 5"),
  body("rating.count")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Rating count must be a non-negative integer"),
];

const idParamRule = [param("id").isMongoId().withMessage("Invalid product id")];

module.exports = { createProductRules, updateProductRules, idParamRule };
