import { userModel } from "../models/user.model.js"
import AppError from "../utils/AppError.js"
import bcrypt from "bcrypt"
import { generateAccessToken, generateRefreshToken } from "../utils/tokenGenerator.js"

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

        const userExists = await userModel.findOne({ username }).select("+password")

        if (!userExists) throw new AppError(401, "Invalid Credentials")

        const passwordCorrect = await bcrypt.compare(password, userExists.password)

        if (!passwordCorrect) throw new AppError(401, "Invalid Credentials")


        const accessToken = generateAccessToken(userExists._id, process.env.ACCESS_TOKEN_SECRET)
        const refreshToken = generateRefreshToken(userExists._id, process.env.REFRESH_TOKEN_SECRET)

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV == "production" ? true : false,
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV == "production" ? true : false,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        return res.status(200).json({
            message: "Login successfully"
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