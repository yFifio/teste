import { Sequelize, DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// --- USUÁRIO ---
class User extends Model {
    public id!: string;
    public name!: string;
    public email!: string;
    public password!: string;
    public cpf!: string;
}

User.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    cpf: { type: DataTypes.STRING, unique: true }
}, { sequelize, modelName: 'User' });

// --- CAMPANHA ---
class Campaign extends Model {
    public id!: string;
    public title!: string;
    public description!: string;
    public goal!: number;
    public currentAmount!: number;
    public imagePath!: string;
    public status!: string;
    public UserId!: string;
}

Campaign.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    goal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    currentAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    imagePath: { type: DataTypes.STRING },
    status: { type: DataTypes.ENUM('ACTIVE', 'FINISHED', 'CANCELED'), defaultValue: 'ACTIVE' },
    deadline: { type: DataTypes.DATE }
}, { sequelize, modelName: 'Campaign' });

// --- DOAÇÃO ---
class Donation extends Model {
    public id!: string;
    public amount!: number;
    public paymentMethod!: string;
    public paymentStatus!: string;
    public CampaignId!: string;
    public UserId!: string;
}

Donation.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    paymentMethod: { type: DataTypes.STRING },
    paymentStatus: { type: DataTypes.ENUM('PENDING', 'PAID'), defaultValue: 'PENDING' }
}, { sequelize, modelName: 'Donation' });

// Relacionamentos
User.hasMany(Campaign); Campaign.belongsTo(User);
User.hasMany(Donation); Donation.belongsTo(User);
Campaign.hasMany(Donation); Donation.belongsTo(Campaign);

export { sequelize, User, Campaign, Donation };