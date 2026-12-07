import jwt from 'jsonwebtoken'
import { exactOptional } from 'zod';

const JWT_SECRET = process.env.JWT_SECRET;


if (!JWT_SECRET) {
    throw new Error("Error_SECRET is not configured")
}

export const generateToken = (userId) => {
    return jwt.sign(
        {
            sub: String(userId)
        },
        JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
            issuer: "neu-api",
            audience: 'neu-client'

        }
    )
};

export const verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET, {
        algorithms: ["HS256"],
        issuer: "neu-api",
        audience: "neu-client"
    })
} 