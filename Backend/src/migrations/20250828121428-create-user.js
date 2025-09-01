// import sequelize from '../config/db.js';
// import { DataTypes } from 'sequelize';

// export async function up() {
//   await sequelize.getQueryInterface().createTable('users', {
//     id: { type: DataTypes.STRING, primaryKey: true, allowNull: false },
//     name: { type: DataTypes.STRING, allowNull: false },
//     email: { type: DataTypes.STRING, allowNull: false, unique: true },
//     password: { type: DataTypes.STRING, allowNull: false },
//     phone: { type: DataTypes.STRING, allowNull: true },
//     role_id: { type: DataTypes.STRING, allowNull: true },
//     updated_by: { type: DataTypes.STRING, allowNull: true },
//     updated_at: { type: DataTypes.DATE, allowNull: true },
//     deleted_at: { type: DataTypes.DATE, allowNull: true },
//     created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
//   });

//   console.log('✅ Users table created');
// }

// export async function down() {
//   await sequelize.getQueryInterface().dropTable('users');
//   console.log('🗑 Users table dropped');
// }
