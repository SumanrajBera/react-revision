import jwt from "jsonwebtoken"

export const generateAccessToken = (userID, secret) => {
    return jwt.sign({ userID }, secret, { expiresIn: "15m" });
};

export const generateRefreshToken = (userID, secret) => {
    return jwt.sign({ userID }, secret, { expiresIn: "7d" });
};