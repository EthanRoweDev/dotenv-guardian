import fs from 'node:fs';
import crypto from 'node:crypto';
import { GLOBAL_DIR } from '../core/paths.js';

export async function cmdSet(opts: { password: string }) {
  fs.mkdirSync(GLOBAL_DIR, { recursive: true });
  const salt = crypto.randomBytes(16).toString('hex');
  const verifier = crypto.scryptSync(opts.password, salt, 32).toString('hex');
  fs.writeFileSync(`${GLOBAL_DIR}/master.json`, JSON.stringify({ salt, verifier }, null, 2));
  console.log('master password set');
}
