# DotEnv Guardian

Local-first encrypted `.env` manager for teams.

## Features

- AES-256-GCM encryption for env payloads
- `scrypt` key derivation
- Manage multiple environments (`development`, `staging`, `production`)
- Run commands with injected env without polluting current shell
- Sync encrypted blobs via git

## Commands

```bash
guardian init
guardian set -p <master-password>
guardian add <env> [file] -p <master-password>
guardian switch <env> -p <master-password>
guardian run -e <env> -p <master-password> -- <command>
guardian sync
```

## Quick Start

```bash
npm install
npm run build

# in your project
guardian init
guardian set -p demo123
guardian add production .env.prod -p demo123
guardian switch production -p demo123
guardian run -e production -p demo123 -- node app.js
```

## Security Notes

- Encrypted files are stored in `.guardian/envs/*.enc`
- Plain `.env` is generated only during `switch`
- Never commit plaintext `.env`

## License

MIT
