import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const SECRET = process.env.JWT_SECRET as string;

interface TokenPayload {
    id: string;
}

export const generateToken = (payload: TokenPayload): string => {
    // Token expira em 7 dias, igual ao exemplo
    return jwt.sign(payload, SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string): TokenPayload => {
    return jwt.verify(token, SECRET) as TokenPayload;
};