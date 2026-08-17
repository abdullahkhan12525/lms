import courseModel from "../Models/courseSchema.js";
import categoryModel from "../Models/categroySchema.js";
import uploadFile from "../services/imageKit.js";
import mongoose from "mongoose";

export async function createCourse(req, res) {
  try {
    const {
      title,
      description,
      thumbnail,
      price,
      category
    } = req.body;

    if (!title || !description  || !price || !category) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

     if (!req.file) {
      return res.status(400).json({
        message: "Thumbnail is required"
      });
    }

    let findCategory = await categoryModel.findOne({
      name: category.trim()
    });

    if (!findCategory) {
      findCategory = await categoryModel.create({
        name: category.trim()
      });
    }


        const result = await uploadFile(req.file.buffer);

    const course = await courseModel.create({
      title,
      description,
      thumbnail:result.url,
      price,
      status:"published"
      ,
      category: findCategory._id,
      trainer: req.user
    });

    return res.status(201).json({
      message: "Course created successfully",
      data: course
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}




export async function getAllCourses(req, res) {
  try {

    let { page = 1, limit = 10 } = req.query;

    page = Number(page);
    limit = Number(limit);

    const skip = (page - 1) * limit;

    const totalCourses = await courseModel.countDocuments();

    const courses = await courseModel
      .find()
      .populate("category", "name")
      .populate("trainer", "name email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Courses fetched successfully",

      pagination: {
        totalCourses,
        currentPage: page,
        limit,
        totalPages: Math.ceil(totalCourses / limit)
      },

      data: courses
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message
    });

  }
}


export async function courseDetail(req, res) {
  try {

    const { id } = req.params;


     if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid course ID"
      });
    }

    const course = await courseModel
      .findById(id)
      .populate("category", "name")
      .populate("trainer", "name email");

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    return res.status(200).json({
      message: "Course details fetched successfully",
      data: course
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message
    });

  }
}



export async function deleteCourse(req, res) {
  try {

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid course ID"
      });
    }

    const course = await courseModel.findById(id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    if (course.trainer.toString() !== req.user.toString()) {
      return res.status(403).json({
        message: "You can only delete your own course"
      });
    }

    await courseModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Course deleted successfully"
    });

  } catch (error) {

    return res.status(500).json({
      message: error.message
    });

  }
}