import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET!;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN!;

export const signToken = (payload: object) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: EXPIRES_IN })
}

export const verifyToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET);
}