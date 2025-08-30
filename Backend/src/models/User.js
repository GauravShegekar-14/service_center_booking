import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/db.js';

class User extends Model {}

User.init({
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING },
  role_id: { type: DataTypes.STRING },
  updated_by: { type: DataTypes.STRING },
  updated_at: { type: DataTypes.DATE },
  deleted_at: { type: DataTypes.DATE },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, {
  sequelize,
  modelName: 'User',
  tableName: 'users',
  timestamps: false
});

// Associations can be defined later
// User.belongsTo(Role, { foreignKey: 'role_id' });
// User.belongsTo(User, { as: 'updatedBy', foreignKey: 'updated_by' });

export default User;
