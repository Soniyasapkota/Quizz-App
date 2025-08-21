const { verify } = require("jsonwebtoken");

function validateTokenMiddleware(req, res, next) {
  const rawAccessToken = req.headers.authorization;
  console.log("Authorization header:", rawAccessToken); // Debug

  if (!rawAccessToken) {
    return res.status(401).json({ message: "User is not Authenticated" });
  }

  const accessToken = rawAccessToken.split(" ")[1];
  console.log("Extracted token:", accessToken); // Debug

  if (!accessToken || accessToken === "null") {
    return res.status(401).json({ message: "User is not Authenticated" });
  }

  try {
   const verifyToken = verify(accessToken, process.env.AUTH_SECRET_KEY);
    req.user = verifyToken;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token has expired",
      });
    }
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

module.exports = { validateTokenMiddleware };
