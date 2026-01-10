const express = require("express");
const router = express.Router();
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction
} = require("../controllers/transactionController");

router.route("/").post(createTransaction);
router.route("/").get(getTransactions);
router.route("/:id").put(updateTransaction);
router.route("/:id").delete(deleteTransaction);

module.exports = router;
