import userModel from "../Models/authSchema.js";
import bcrypt from "bcrypt";

export async function createFirstAdmin(req, res) {
  try {

    const { name, email, password, SecretCode } = req.body;

    if (!name || !email || !password || !SecretCode) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Secret check
    if (SecretCode !== process.env.FIRST_ADMIN_SECRET) {
      return res.status(403).json({
        message: "Invalid secret code"
      });
    }

    // Check if admin already exists
    const adminExists = await userModel.findOne({
      role: "admin"
    });

    if (adminExists) {
      return res.status(403).json({
        message: "First admin already exists"
      });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const admin = await userModel.create({
      name,
      email,
      password: hashPassword,
      isVerify: true,
      role: "admin"
    });

    return res.status(201).json({
      message: "First admin created successfully",
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}