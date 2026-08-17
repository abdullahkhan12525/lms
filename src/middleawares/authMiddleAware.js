import  jwt  from "jsonwebtoken"


export async function authMiddleAware(req, res, next) {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token not found"
            })
        }

        const token = authHeader.split(" ")[1]

        const decoded = jwt.verify(
            token,
            process.env.SECRET_KEY
        )

        req.user = decoded.id

        next()

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}