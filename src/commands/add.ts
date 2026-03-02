import fs from 'node:fs';
import { encryptText } from '../crypto/aes.js';
import { saveEnvBlob } from '../core/store.js';

export async function cmdAdd(env: string, file = '.env', opts?: { password: string }) {
  const raw = fs.readFileSync(file, 'utf8');
  const blob = encryptText(raw, opts?.password || '');
  saveEnvBlob(env, blob);
  console.log(`added encrypted env: ${env}`);
}
