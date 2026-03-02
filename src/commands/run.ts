import { execa } from 'execa';
import dotenv from 'dotenv';
import { loadEnvBlob } from '../core/store.js';
import { decryptText } from '../crypto/aes.js';

export async function cmdRun(command: string[], opts?: { env: string; password: string }) {
  const blob = loadEnvBlob(opts?.env || 'development');
  const plain = decryptText(blob, opts?.password || '');
  const parsed = dotenv.parse(plain);
  const [cmd, ...args] = command;
  if (!cmd) throw new Error('missing command');
  await execa(cmd, args, { stdio: 'inherit', env: { ...process.env, ...parsed } });
}
