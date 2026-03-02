import fs from 'node:fs';
import path from 'node:path';
import { loadEnvBlob } from '../core/store.js';
import { decryptText } from '../crypto/aes.js';

export async function cmdSwitch(env: string, opts?: { password: string }) {
  const blob = loadEnvBlob(env);
  const plain = decryptText(blob, opts?.password || '');
  fs.writeFileSync(path.join(process.cwd(), '.env'), plain, 'utf8');
  console.log(`switched to ${env}`);
}
