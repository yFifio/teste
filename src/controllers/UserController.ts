import { Request, Response } from 'express';
import { User } from '../models';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt';

export default {
    async register(req: Request, res: Response) {
        try {
            const { name, email, password, cpf } = req.body;

            if (await User.findOne({ where: { email } })) {
                return res.status(400).json({ error: 'Email já cadastrado' });
            }

            const passwordHash = await bcrypt.hash(password, 10);

            const user = await User.create({
                name, email, password: passwordHash, cpf
            });

            const userReturn = user.toJSON();
            delete (userReturn as any).password;

            // Gera o token automaticamente no cadastro
            const token = generateToken({ id: user.id });

            return res.status(201).json({ user: userReturn, token });
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ where: { email } });

            if (!user) return res.status(401).json({ error: 'Usuário não encontrado' });

            if (!(await bcrypt.compare(password, user.password))) {
                return res.status(401).json({ error: 'Senha incorreta' });
            }

            // Usa a função do utils
            const token = generateToken({ id: user.id });

            const userReturn = user.toJSON();
            delete (userReturn as any).password;

            return res.json({ user: userReturn, token });
        } catch (err) {
            return res.status(500).json({ error: 'Erro no login' });
        }
    }
};