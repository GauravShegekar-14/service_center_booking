import sequelize from '../config/db.js';
import { DataTypes, UUIDV4 } from 'sequelize';
import { v4 as uuidv4 } from 'uuid';

export async function up() {
  const roles = [
    { id: uuidv4(), name: 'user' },
    { id: uuidv4(), name: 'service_provider' },
    { id: uuidv4(), name: 'admin' },
  ];

  await sequelize.getQueryInterface().bulkInsert('roles', roles);

  console.log('✅ Default roles inserted: user, service_provider, admin');
}

export async function down() {
  await sequelize.getQueryInterface().bulkDelete('roles', null, {});
  console.log('🗑 Default roles removed');
}
