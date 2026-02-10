import express from 'express';
import cors from 'cors';
import path from 'path';
import { sequelize } from './models';

// Importa as rotas separadas
import userRoutes from './routes/user.routes';
import campaignRoutes from './routes/campaign.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/images', express.static(path.resolve(__dirname, '..', 'uploads')));

// Usa as rotas com prefixos organizados
app.use(userRoutes);          // Rotas soltas como /login, /register
app.use('/campaigns', campaignRoutes); // Todas as rotas de campanha ganham "/campaigns" antes

// Só inicia o servidor se não estivermos em teste (para não dar erro no Jest)
if (process.env.NODE_ENV !== 'test') {
    sequelize.sync().then(() => {
        console.log('🔥 Banco conectado!');
        app.listen(process.env.PORT || 3000, () => {
            console.log(`🚀 Servidor rodando na porta ${process.env.PORT || 3000}`);
        });
    });
}

export default app;