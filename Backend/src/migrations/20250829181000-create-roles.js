// // migrations/20250829181000-create-roles.js
// import sequelize from '../config/db.js';
// import { DataTypes } from 'sequelize';

// export async function up() {
//   await sequelize.getQueryInterface().createTable('roles', {
//     id: { type: DataTypes.STRING, primaryKey: true, allowNull: false },
//     name: { type: DataTypes.STRING, allowNull: false, unique: true },
//   });

//   console.log('✅ Roles table created');
// }

// export async function down() {
//   await sequelize.getQueryInterface().dropTable('roles');
//   console.log('🗑 Roles table dropped');
// }
