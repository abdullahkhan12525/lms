import userModel from "../Models/authSchema.js";
import bcrypt from "bcrypt";

export async function createTrainer(req, res) {
  try {

    const {
      name,
      email,
      password
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingUser = await userModel.findOne({
      email
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const trainer = await userModel.create({
      name,
      email,
      password: hashPassword,
      isVerify: true,
      role: "trainer"
    });

    return res.status(201).json({
      message: "Trainer created successfully",
      data: {
        id: trainer._id,
        name: trainer.name,
        email: trainer.email,
        role: trainer.role
      }
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message
    });

  }
}