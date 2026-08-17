import express  from "express";
import { courseDetail, createCourse, deleteCourse, getAllCourses } from "../controllers/courseController.js";
import { authMiddleAware  } from "../middleawares/authMiddleAware.js";
import { trainerMiddleAware } from "../middleawares/trainerMiddleAware.js";
import upload from "../middleawares/multer.js";

let courseRouter = express.Router()


courseRouter.post("/create-course" , upload.single("thumbnail"),  authMiddleAware , trainerMiddleAware,  createCourse)
courseRouter.get("/get-all-courses" , authMiddleAware , getAllCourses)
courseRouter.get("/course-detail/:id" , authMiddleAware , courseDetail)
courseRouter.delete("/remove-course/:id" , authMiddleAware , trainerMiddleAware  , deleteCourse)

export default courseRouter