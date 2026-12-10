import { userModel } from "../models/user.model.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcrypt"
import { generateAccessToken, generateRefreshToken } from "../utils/tokenGenerator.js"
import sessionModel from "../models/session.model.js";

export const registerController = async (req, res, next) => {
    try {
        const { username, password } = req.body

        const userExists = await userModel.findOne({ username })

        if (userExists) throw new AppError(400, "User with such username already exists")

        await userModel.create({ username, password })

        return res.status(201).json({
            message: "User registered successfully"
        })
    } catch (err) {
        next(err)
    }
}

export const loginController = async (req, res, next) => {
    try {
        const { username, password } = req.body

        const userExists = await userModel
            .findOne({ username })
            .select("+password")

        if (!userExists) {
            throw new AppError(401, "Invalid Credentials")
        }

        const passwordCorrect = await bcrypt.compare(
            password,
            userExists.password
        )

        if (!passwordCorrect) {
            throw new AppError(401, "Invalid Credentials")
        }

        const accessToken = generateAccessToken(
            userExists._id,
            process.env.ACCESS_TOKEN_SECRET
        )

        const refreshToken = generateRefreshToken(
            userExists._id,
            process.env.REFRESH_TOKEN_SECRET
        )

        const hashedRefreshToken = await bcrypt.hash(refreshToken, 12)

        await sessionModel.create({
            user: userExists._id,
            refreshToken: hashedRefreshToken,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        })

        const isProduction = process.env.NODE_ENV === "production"

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: isProduction,
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: isProduction,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            message: "Login successful"
        })

    } catch (err) {
        next(err)
    }
}

export const logoutController = async (req, res) => {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    res.status(200).json({
        message: "Logged out successfully"
    });
};

export const refreshController = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;

        if (!token) {
            return res.status(401).json({
                message: "Refresh token missing"
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(
            token,
            process.env.REFRESH_TOKEN_SECRET
        );

        // Find the session
        const session = await sessionModel.findOne({
            user: decoded.userId
        });

        if (!session || session.expiresAt <= new Date()) {
            return res.status(401).json({
                message: "Session expired"
            });
        }

        // Compare incoming token with stored hash
        const isValid = await bcrypt.compare(
            token,
            session.refreshToken
        );

        if (!isValid) {
            return res.status(401).json({
                message: "Invalid refresh token"
            });
        }

        // Generate new tokens
        const accessToken = generateAccessToken(decoded.userId, process.env.ACCESS_TOKEN_SECRET)
        const newRefreshToken = generateRefreshToken(decoded.userId, process.env.REFRESH_TOKEN_SECRET)

        // Hash new refresh token
        const hashedRefreshToken = await bcrypt.hash(
            newRefreshToken,
            12
        );

        // Rotate stored refresh token
        session.refreshToken = hashedRefreshToken;
        session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        await session.save();

        // Set new cookies
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Token refreshed successfully"
        });

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }
};
