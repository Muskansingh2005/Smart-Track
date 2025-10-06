const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authcontroller");

// Define routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// CRUCIAL: Export the router
module.exports = router;
