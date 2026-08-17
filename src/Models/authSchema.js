import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    isVerify: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
    },
    
    otpExpires: Date,
    
    role:{
        type:String,
        default: "student",
        enum : ["student" , "trainer" , "admin"]
    }
  },
  { timestamps: true }
);

const userModel = mongoose.model("User", userSchema);

export default userModel;