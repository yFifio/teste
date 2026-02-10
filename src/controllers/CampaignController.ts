import { Request, Response } from 'express';
import { Campaign, Donation, sequelize } from '../models';

export default {
    async create(req: Request, res: Response) {
        try {
            const { title, description, goal, deadline } = req.body;
            const imagePath = req.file ? req.file.filename : null;

            const campaign = await Campaign.create({
                title,
                description,
                goal,
                deadline,
                imagePath,
                UserId: req.userId
            });

            return res.status(201).json(campaign);
        } catch (err: any) {
            return res.status(500).json({ error: 'Erro ao criar campanha' });
        }
    },

    async index(req: Request, res: Response) {
        const campaigns = await Campaign.findAll({
            where: { status: 'ACTIVE' },
            include: ['User']
        });
        return res.json(campaigns);
    },

    async show(req: Request, res: Response) {
        const { id } = req.params;
        
        // CORREÇÃO AQUI: Adicionado "as string"
        const campaign = await Campaign.findByPk(id as string, {
            include: ['User', 'Donations']
        });

        if (!campaign) {
            return res.status(404).json({ error: 'Campanha não encontrada' }); // Retorno explicito aqui evita erros
        }

        return res.json(campaign);
    },

    async donate(req: Request, res: Response) {
        const { id } = req.params;
        const { amount, paymentMethod } = req.body;
        
        const t = await sequelize.transaction();

        try {
            // CORREÇÃO AQUI: Adicionado "as string"
            const campaign = await Campaign.findByPk(id as string, { transaction: t });
            
            if (!campaign) throw new Error('Campanha não existe');

            await Donation.create({
                amount,
                paymentMethod,
                paymentStatus: 'PAID',
                CampaignId: id as string, // Garantindo que é string aqui também
                UserId: req.userId as string // E aqui
            }, { transaction: t });

            // Atualiza saldo
            const currentAmount = Number(campaign.getDataValue('currentAmount'));
            const donationAmount = Number(amount);
            
            await campaign.update({ 
                currentAmount: currentAmount + donationAmount 
            }, { transaction: t });

            await t.commit();
            return res.json({ message: 'Doação realizada!' });
        } catch (err: any) {
            await t.rollback();
            return res.status(400).json({ error: err.message });
        }
    }
};