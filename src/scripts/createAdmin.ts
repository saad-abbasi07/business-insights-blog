import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User";
import { connectDB } from "../src/lib/db";

async function createAdmin() {
  await connectDB();

  const hashedPassword = await bcrypt.hash("admin123", 10);

  const user = new User({
    email: "admin@test.com",
    password: hashedPassword,
    role: "admin"
  });

  await user.save();
  console.log("Admin created!");
  process.exit(0);
}

createAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
