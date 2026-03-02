#!/usr/bin/env node
import { Command } from 'commander';
import { cmdInit } from './commands/init.js';
import { cmdSet } from './commands/set.js';
import { cmdAdd } from './commands/add.js';
import { cmdSwitch } from './commands/switch.js';
import { cmdRun } from './commands/run.js';
import { cmdSync } from './commands/sync.js';

const program = new Command();
program
  .name('guardian')
  .description('Local-first encrypted .env manager')
  .enablePositionalOptions();

program.command('init').description('initialize project').action(cmdInit);
program.command('set').description('set master password').requiredOption('-p, --password <password>').action(cmdSet);
program.command('add').description('add env file').argument('<env>').argument('[file]').requiredOption('-p, --password <password>').action(cmdAdd);
program.command('switch').description('switch environment').argument('<env>').requiredOption('-p, --password <password>').action(cmdSwitch);
program.command('run').description('run command with env injected').allowUnknownOption(true).passThroughOptions().requiredOption('-e, --env <env>').requiredOption('-p, --password <password>').argument('<command...>').action(cmdRun);
program.command('sync').description('sync encrypted files to git').action(cmdSync);

await program.parseAsync(process.argv);
