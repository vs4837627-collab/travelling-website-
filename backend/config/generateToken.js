const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  console.log("JWT Secret:", process.env.JWT_SECRET); // ✅ log here inside the function
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

module.exports = generateToken;
