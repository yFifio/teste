import request from 'supertest';
import app from '../app'; // <--- MUDANÇA: Importa o app, não mais '../routes'
import { sequelize } from '../models';

describe('Fluxo Completo da Vaquinha', () => {
    
    // Conecta e limpa o banco antes de testar
    beforeAll(async () => {
        await sequelize.sync({ force: true });
    });

    // Fecha a conexão depois de testar
    afterAll(async () => {
        await sequelize.close();
    });

    let token = '';

    it('Deve registrar um novo usuário', async () => {
        const response = await request(app)
            .post('/register') // A rota agora é direta no app
            .send({
                name: "Testador Mestre",
                email: "teste@vaquinha.com",
                password: "123",
                cpf: "99988877766"
            });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('token');
        token = response.body.token;
    });

    it('Deve criar uma campanha usando o token', async () => {
        const response = await request(app)
            .post('/campaigns')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: "Vaquinha de Teste",
                description: "Testando API automatizada",
                goal: 1000.00,
                deadline: new Date()
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe("Vaquinha de Teste");
    });
});