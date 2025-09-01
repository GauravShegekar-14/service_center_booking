// import sequelize from '../config/db.js';
// import { DataTypes } from 'sequelize';

// export async function up() {
//   await sequelize.getQueryInterface().addConstraint('users', {
//     fields: ['role_id'],
//     type: 'foreign key',
//     name: 'fk_users_role_id', // custom constraint name
//     references: {
//       table: 'roles',
//       field: 'id',
//     },
//     onUpdate: 'CASCADE',
//     onDelete: 'SET NULL', // if role is deleted, user.role_id becomes NULL
//   });

//   console.log('✅ Foreign key added: users.role_id → roles.id');
// }

// export async function down() {
//   await sequelize.getQueryInterface().removeConstraint('users', 'fk_users_role_id');
//   console.log('🗑 Foreign key removed: users.role_id → roles.id');
// }
