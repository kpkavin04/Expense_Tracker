const mongoose = require("mongoose");

// userId, amount, type, category, description, date
const transactionSchema = new mongoose.Schema(
  {
    // The user who owns this transaction
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false
    },

    // Amount of money (positive number)
    amount: {
      type: Number,
      required: true
    },

    // Whether this is income or expense
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true
    },

    // Category of the transaction (e.g. Food, Rent, Salary)
    category: {
      type: String,
      required: true,
      trim: true
    },

    // Optional description
    description: {
      type: String,
      default: ""
    },

    // Date when the transaction occurred
    date: {
      type: Date,
      required: true
    }
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true
  }
);

// Export the model so it can be used in controllers
module.exports = mongoose.model("Transaction", transactionSchema);
