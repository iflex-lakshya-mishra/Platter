const path = require("node:path");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../src/models/user.model");

require("dotenv").config({ path: path.resolve(__dirname, "../.env"), quiet: true });

const users = [
  { name: "Aarav Sharma", email: "user1@test.com", city: "Varanasi" },
  { name: "Ananya Singh", email: "user2@test.com", city: "Varanasi" },
  { name: "Rohan Gupta", email: "user3@test.com", city: "Varanasi" },
  { name: "Priya Verma", email: "user4@test.com", city: "Varanasi" },
  { name: "Arjun Mishra", email: "user5@test.com", city: "Varanasi" },
  { name: "Sneha Patel", email: "user6@test.com", city: "Varanasi" },
  { name: "Rahul Yadav", email: "user7@test.com", city: "Lucknow" },
];
const password = "Test@123";

async function seedUsers() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is not set in server/.env");
  }

  const mongoUrl = new URL(mongoUri);
  if (!["localhost", "127.0.0.1", "[::1]", "::1"].includes(mongoUrl.hostname)
    || mongoUrl.pathname !== "/foodhub") {
    throw new Error("Refusing to seed: MONGO_URI must target local foodhub");
  }

  await mongoose.connect(mongoUri, { autoIndex: false });
  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const createdEmails = [];
    const skippedEmails = [];

    for (const user of users) {
      const email = user.email.toLowerCase();
      const existingUser = await User.findOne({ email }).select("_id");
      if (existingUser) {
        skippedEmails.push(email);
        continue;
      }

      const createdUser = await User.create({
        ...user,
        email,
        password: passwordHash,
        role: "customer",
        refreshToken: null,
        createdAt: new Date(),
      });
      createdEmails.push(createdUser.email);
    }

    console.log(`Created: ${createdEmails.length ? createdEmails.join(", ") : "none"}`);
    console.log(`Skipped existing: ${skippedEmails.length ? skippedEmails.join(", ") : "none"}`);
  } finally {
    await mongoose.disconnect();
  }
}

seedUsers().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
