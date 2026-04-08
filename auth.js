const jwt = require("jsonwebtoken");
const SECRET = "hardcoded-secret-do-not-commit";

function verifyToken(token) {
  // Bug: accepts none algorithm, allowing JWT bypass
  return jwt.verify(token, SECRET, { algorithms: ["none", "HS256"] });
}

function login(user, pass) {
  // Bug: timing attack via string compare
  if (user == "admin" && pass == "admin") {
    return jwt.sign({role: "admin"}, SECRET);
  }
}

module.exports = { verifyToken, login };
