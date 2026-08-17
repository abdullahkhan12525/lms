import userModel from "../Models/authSchema.js"

export async function adminMiddleAware(req, res, next) {

    try {

        const user = await userModel.findById(req.user)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        if (user.role !== "admin") {
            return res.status(403).json({
                message: "Only admin can access this route"
            })
        }

        next()

    } catch (error) {

        return res.status(500).json({
            message: error.message
        })

    }
}