import { Router } from 'express';
import upload from '../config/multer';
import authMiddleware from '../middlewares/auth';
import CampaignController from '../controllers/CampaignController';

const campaignRoutes = Router();

// Rotas Públicas
campaignRoutes.get('/', CampaignController.index);
campaignRoutes.get('/:id', CampaignController.show);

// Rotas Privadas (Precisa de Token)
campaignRoutes.use(authMiddleware);

campaignRoutes.post('/', upload.single('image'), CampaignController.create);
campaignRoutes.post('/:id/donate', CampaignController.donate);

export default campaignRoutes;