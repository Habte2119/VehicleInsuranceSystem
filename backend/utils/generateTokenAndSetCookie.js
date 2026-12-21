import jwt from "jsonwebtoken";

export const getCookieOptions = (maxAge) => {
  const isCrossSite = process.env.CROSS_SITE_COOKIES === "true";
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || isCrossSite,
    sameSite: isCrossSite ? "none" : "lax",
    path: "/",
    domain: process.env.COOKIE_DOMAIN || undefined,
  };
  if (maxAge !== undefined) {
    options.maxAge = maxAge;
  }
  return options;
};

export const generateTokenAndSetCookie = (res, user, rememberMe = false) => {
  if (!user?.id) {
    throw new Error("User ID is required for token generation");
  }

  const tokenPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
    iss: "your-insurance-app",
    iat: Math.floor(Date.now() / 1000),
  };

  // If user selected "Remember Me" / "Save Account", maintain session for 30 days
  const expiresIn = rememberMe ? "30d" : "7d";
  const maxAge = rememberMe
    ? 30 * 24 * 60 * 60 * 1000 // 30 days
    : 7 * 24 * 60 * 60 * 1000;  // 7 days

  const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, {
    expiresIn,
  });

  // Set cookie with secure options
  res.cookie("token", token, getCookieOptions(maxAge));

  return token;
};
