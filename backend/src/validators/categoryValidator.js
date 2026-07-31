const { body, param } = require("express-validator");

const createCategoryRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Category name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Category name must be between 2 and 50 characters"),
  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must be at most 500 characters"),
];

const updateCategoryRules = [
  param("id").isMongoId().withMessage("Invalid category id"),
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Category name must be between 2 and 50 characters"),
  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must be at most 500 characters"),
];

const idParamRule = [param("id").isMongoId().withMessage("Invalid category id")];

module.exports = { createCategoryRules, updateCategoryRules, idParamRule };
