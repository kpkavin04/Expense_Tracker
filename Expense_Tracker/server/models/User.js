const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    // User's display name
    name: {
      type: String,
      required: true,
      trim: true
    },

    // User's email (used for login)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    // Hashed password (never store plaintext)
    password: {
      type: String,
      required: true,
      minlength: 6
    }
  },
  {
    timestamps: true
  }
);

// password hashing
// this is a pre-save hook, runs automatically everytime "save" is ran
// 🔐 Pre-save hook: hash password before saving
userSchema.pre("save", async function (next) {
  // Only hash if password is new or modified
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    next(error);
  }
});

// custom function to every "user" object
// bcrypt.compare makes use of the original salt generated and checks if the new hash matches the old hash
// this salt is part of the hash produced, so when comparison is to be bcrypt can obtain the hash from the hash
// example:
  // $2b$10$n94HygW86asf9snvK868xeNP28UvA6D63E.XQ1S6.m1H.R1y
  // $2b$	The version of the bcrypt algorithm used.
  // $10$	The "rounds" of hashing (how slow/secure it is).
  //n94HygW86asf9snvK868xe	The first 22 characters of the long string.
  // NP28UvA6D63E...The actual resulting hash of the password + salt.
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
