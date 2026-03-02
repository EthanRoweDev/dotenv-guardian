import fs from 'node:fs';
import path from 'node:path';
import { ensureDirs, writeMeta } from '../core/store.js';
import { PROJECT_DIR } from '../core/paths.js';

export async function cmdInit() {
  ensureDirs();
  const ex = path.join(PROJECT_DIR, '.env.example');
  if (!fs.existsSync(ex)) fs.writeFileSync(ex, 'APP_ENV=development\n');
  writeMeta({ version: 1, createdAt: new Date().toISOString() });
  console.log('initialized .guardian and .env.example');
}
