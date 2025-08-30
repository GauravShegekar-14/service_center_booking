import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationsPath = path.join(__dirname);
const migrationFiles = fs.readdirSync(migrationsPath).filter(f => f.endsWith('.js') && f !== 'runMigrations.js');

for (const file of migrationFiles) {
  const migrationPath = path.join(migrationsPath, file);
  // Convert Windows path to file:// URL
  const migrationUrl = pathToFileURL(migrationPath).href;
  const migration = await import(migrationUrl);

  if (migration.up) {
    console.log(`Running migration: ${file}`);
    await migration.up();
  }
}

console.log('✅ All migrations completed');
process.exit();
