import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

export default function authMiddleware(
    req: Request, 
    res: Response, 
    next: NextFunction
) {
    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).json({ error: 'Token não fornecido' });
    }

    // Remove o "Bearer " do início
    const token = authorization.replace('Bearer', '').trim();

    try {
        const decoded = verifyToken(token);
        req.userId = decoded.id;
        return next();
    } catch {
        return res.status(401).json({ error: 'Token inválido ou expirado' });
    }
}