const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

// GET /analytics/summary
exports.getSummary = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user);

    const result = await Transaction.aggregate([
      // Only this user's transactions
      {
        $match: { userId }
      },

      // Group by type (income / expense)
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    // Convert aggregation result into usable values
    let totalIncome = 0;
    let totalExpense = 0;

    result.forEach(item => {
      if (item._id === "income") totalIncome = item.total;
      if (item._id === "expense") totalExpense = item.total;
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch summary" });
    console.log({error})
  }
};


// GET /analytics/categories
exports.getCategoryBreakdown = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user);

    const categories = await Transaction.aggregate([
      // 1️⃣ Filter by user
      {
        $match: {
          userId,
          type: "expense" // usually breakdown is for expenses
        }
      },

      // 2️⃣ Group by category
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      },

      // 3️⃣ Rename fields for clean response
      {
        $project: {
          _id: 0,
          category: "$_id",
          total: 1
        }
      },

      // 4️⃣ Sort descending
      {
        $sort: { total: -1 }
      }
    ]);

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};
