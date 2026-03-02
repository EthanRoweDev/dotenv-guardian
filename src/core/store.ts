import fs from 'node:fs';
import path from 'node:path';
import { ENC_DIR, GUARDIAN_DIR, META_PATH } from './paths.js';

export function ensureDirs() {
  fs.mkdirSync(GUARDIAN_DIR, { recursive: true });
  fs.mkdirSync(ENC_DIR, { recursive: true });
}

export function saveEnvBlob(env: string, blob: string) {
  ensureDirs();
  fs.writeFileSync(path.join(ENC_DIR, `${env}.enc`), blob, 'utf8');
}

export function loadEnvBlob(env: string): string {
  return fs.readFileSync(path.join(ENC_DIR, `${env}.enc`), 'utf8');
}

export function writeMeta(meta: Record<string, unknown>) {
  ensureDirs();
  fs.writeFileSync(META_PATH, JSON.stringify(meta, null, 2));
}
