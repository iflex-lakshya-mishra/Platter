const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const User = require("../models/user.model");
const {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  compareRefreshToken,
} = require("../utils/token");

const REFRESH_COOKIE = "refreshToken";

// The browser only sends this cookie to /api/auth/* routes.
function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "strict",
    secure: env.isProduction,
    path: "/api/auth",
  };
}

// Never send password or refreshToken hash back to the client
function toPublicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    city: user.city,
    createdAt: user.createdAt,
  };
}

// Creates both tokens, saves the refresh token hash and sets the cookie.
// Returns the access token so it can be sent in the JSON body.
async function issueTokens(res, user) {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshToken = await hashRefreshToken(refreshToken);
  await user.save();

  // Cookie expires at the same moment as the refresh token itself
  const { exp } = jwt.decode(refreshToken);
  res.cookie(REFRESH_COOKIE, refreshToken, { ...getCookieOptions(), expires: new Date(exp * 1000) });

  return accessToken;
}

function rejectRefresh(res, message) {
  res.clearCookie(REFRESH_COOKIE, getCookieOptions());
  return res.status(401).json({ message });
}

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password, role = "customer", city, ownerRegistrationCode } = req.body;

  if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "name, email and password are required" });
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Password must be 8 to 72 bytes long" });
  }
  if (!["customer", "owner"].includes(role)) {
    return res.status(400).json({ message: "role must be customer or owner" });
  }

  if (role === "owner") {
    const expectedCode = Buffer.from(env.OWNER_REGISTRATION_CODE || "", "utf8");
    const suppliedCode = Buffer.from(typeof ownerRegistrationCode === "string" ? ownerRegistrationCode : "", "utf8");
    const validCode = expectedCode.length > 0 && expectedCode.length === suppliedCode.length
      && crypto.timingSafeEqual(expectedCode, suppliedCode);

    if (!validCode) {
      return res.status(403).json({ message: "A valid owner invitation code is required" });
    }
  }

  const normalizedName = name.trim();
  const normalizedCity = typeof city === "string" ? city.trim() : "";
  if (normalizedName.length < 2 || normalizedName.length > 100 || normalizedCity.length > 100) {
    return res.status(400).json({ message: "Name or city is invalid" });
  }

  // No unique index yet, so we check for duplicates by hand
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: "Enter a valid email address" });
  }
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: normalizedName,
    email: normalizedEmail,
    password: hashedPassword,
    role,
    city: normalizedCity,
  });

  const accessToken = await issueTokens(res, user);
  res.status(201).json({ message: "Registered successfully", user: toPublicUser(user), accessToken });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const accessToken = await issueTokens(res, user);
  res.json({ message: "Logged in successfully", user: toPublicUser(user), accessToken });
}

// POST /api/auth/refresh
// Gives a new access token AND a new refresh token (rotation).
async function refresh(req, res) {
  const token = req.cookies[REFRESH_COOKIE];
  if (!token) {
    return rejectRefresh(res, "Refresh token missing");
  }

  let payload;
  try {
    payload = jwt.verify(token, env.REFRESH_TOKEN_SECRET, { algorithms: ["HS256"] });
  } catch {
    return rejectRefresh(res, "Invalid or expired refresh token");
  }

  const user = await User.findById(payload.id).select("+refreshToken");
  if (!user || !user.refreshToken) {
    return rejectRefresh(res, "Invalid refresh token");
  }

  // Only the latest refresh token is accepted. Old (already rotated) ones fail here.
  const isMatch = await compareRefreshToken(token, user.refreshToken);
  if (!isMatch) {
    return rejectRefresh(res, "Invalid refresh token");
  }

  const accessToken = await issueTokens(res, user);
  res.json({ accessToken });
}

// POST /api/auth/logout
async function logout(req, res) {
  const token = req.cookies[REFRESH_COOKIE];

  if (token) {
    try {
      const payload = jwt.verify(token, env.REFRESH_TOKEN_SECRET, { algorithms: ["HS256"] });
      await User.findByIdAndUpdate(payload.id, { refreshToken: null });
    } catch {
      // Token is invalid or expired: nothing to revoke, just clear the cookie
    }
  }

  res.clearCookie(REFRESH_COOKIE, getCookieOptions());
  res.json({ message: "Logged out successfully" });
}

// GET /api/auth/me
async function getMe(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json({ user: toPublicUser(user) });
}

module.exports = { register, login, refresh, logout, getMe };
