const express = require("express");
const router = express.Router();
const {
  getSummary,
  getCategoryBreakdown
} = require("../controllers/analyticsController");

// GET /api/analytics/summary
router.get("/summary", getSummary);

// GET /api/analytics/categories
router.get("/categories", getCategoryBreakdown);

module.exports = router;
