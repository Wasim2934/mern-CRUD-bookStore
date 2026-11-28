import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization ?? ""
    const token = authorization.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authorization token is required."
        })
    }

    const jwtSecret = process.env.JWT_SECRET

    if (!jwtSecret) {
        console.error("JWT_SECRET is not configured")
        return res.status(500).json({
            success: false,
            message: "Server authentication is not configured."
        })
    }

    try {
        const decoded = jwt.verify(token, jwtSecret)

        if (!decoded || !decoded.userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token."
            })
        }

        req.user = decoded
        return next()
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        })
    }
}

export default authMiddleware