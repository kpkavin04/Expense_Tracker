const Transaction = require("../models/Transaction");

// POST /transactions
exports.createTransaction = async (req, res) => {
  try {
    const { amount, type, category, description, date } = req.body;

    const transaction = await Transaction.create({
      userId: req.user,
      amount,
      type,
      category,
      description,
      date
    });

    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: "Failed to create transaction", "error": error });
  }
};

// GET /transactions
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user
    }).sort({ date: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions" });
    console.log({ error });
  }
};

// PUT /transactions/:id
exports.updateTransaction = async (req, res) => {
    try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Authorization check
    if (transaction.userId.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
      res.status(500).json({ message: "Failed to update transaction" });
      console.log({ error });
  }
};


// DELETE /transactions/:id
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.userId.toString() !== req.user) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await transaction.deleteOne();

    res.json({ message: "Transaction deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete transaction" });
  }
};



