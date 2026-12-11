
const express = require("express");
const router = express.Router();

const {
  authenticate,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Protected route: Any logged-in user
router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    message: "You have accessed a protected route!",
    user: req.user
  });
});

// Admin-only route
router.get(
  "/admin",
  authenticate,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome Admin! You have admin access."
    });
  }
);

module.exports = router;
