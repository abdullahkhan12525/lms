import userModel from "../Models/authSchema.js";

export async function trainerMiddleAware(req,res,next) {
    

        const user = await userModel.findById(req.user)


try {

    
    if(!user) return res.status(403).json({message:"User not found"})


if(user.role !== 'trainer')    return res.status(403).json({message:"Only trainer can access this page"})
    
    next()
} 

catch (error) {
    
     return res.status(500).json({
      message: error.message,
    });
}

}