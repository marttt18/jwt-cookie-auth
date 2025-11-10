import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.jwt;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized user!"
            });
        }

        jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
            if (err) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized: invalid token!"
                });
            }

            req.user = { userId: decoded.userId };
            next();
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Internal server error: cannot validate token"
        });
    };
};

export default verifyToken;