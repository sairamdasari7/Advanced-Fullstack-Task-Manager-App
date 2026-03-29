const jwt = require("jsonwebtoken");

// ✅ Protect Routes (Check Token)
exports.protect = (req, res, next) => {
  try {
    let token;

    // Check Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // No token
    if (!token) {
      return res.status(401).json({
        message: "Not authorized, no token"
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Token failed or expired"
    });
  }
};

// ✅ Admin Only Middleware
exports.admin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Not authorized"
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied (Admin only)"
      });
    }

    next();

  } catch (err) {
    return res.status(500).json({
      message: "Server error"
    });
  }
};