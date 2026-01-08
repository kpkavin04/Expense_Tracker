const express = require("express");
const router = express.Router();
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction
} = require("../controllers/transactionController");

// POST
router.route("/").post(createTransaction);
// GET
router.route("/").get(getTransactions);
// PUT
router.route("/:id").put(updateTransaction);
// DELETE
router.route("/:id").delete(deleteTransaction);

module.exports = router;
