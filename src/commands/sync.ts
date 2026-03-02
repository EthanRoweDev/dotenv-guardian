import { execa } from 'execa';

export async function cmdSync() {
  await execa('git', ['add', '.guardian'], { stdio: 'inherit' });
  await execa('git', ['commit', '-m', 'chore: sync encrypted env blobs'], { stdio: 'inherit', reject: false });
  await execa('git', ['push'], { stdio: 'inherit' });
  console.log('synced encrypted files');
}
