import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import blacklistModel from "../models/blacklist.model.js";
import redis from "../config/cache.js";


const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const user = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        if (user) {
            return res.status(409).json({ message: "User already exists" });
        }

        let newUser = await userModel.create({
            username,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({
            id: newUser._id
        },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        return res.status(201).json({
            message: "User registered successfully", newUser: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

const loginUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const identifier = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        }).select("+password");

        if (!identifier) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, identifier.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }

        const token = jwt.sign({
            id: identifier._id
        },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        return res.status(200).json({
            message: "User logged in successfully", identifier: {
                id: identifier._id,
                username: identifier.username,
                email: identifier.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error });
    }
}

async function getMe(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User fetched successfully",
        user
    })
}

async function logoutUser(req, res) {

    const token = req.cookies.token

    res.clearCookie("token")

    redis.set(token, Date.now().toString(), "EX", 60 * 60);
    console.log("token blacklisted in redis");

    res.status(200).json({
        message: "logout successfully."
    })

}

export {
    registerUser,
    loginUser,
    getMe,
    logoutUser
};

