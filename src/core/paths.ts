import path from 'node:path';
import os from 'node:os';

export const PROJECT_DIR = process.cwd();
export const GUARDIAN_DIR = path.join(PROJECT_DIR, '.guardian');
export const META_PATH = path.join(GUARDIAN_DIR, 'meta.json');
export const ENC_DIR = path.join(GUARDIAN_DIR, 'envs');
export const GLOBAL_DIR = path.join(os.homedir(), '.dotenv-guardian');
