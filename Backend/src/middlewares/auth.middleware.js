import jwt from "jsonwebtoken";
import blacklistModel from "../models/blacklist.model.js";
import userModel from "../models/user.model.js";
import redis from "../config/cache.js";

async function authUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    const isRedisBlacklisted = await redis.get(token);
    if (isRedisBlacklisted) {
        return res.status(401).json({ message: "Token blacklisted" });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
        )

        req.user = decoded

        next()
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
}

export default authUser;