import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && context.parentURL?.endsWith('.ts')) {
      const tsModule = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(tsModule))) return nextResolve(tsModule.href, context);
    }
    return nextResolve(specifier, context);
  }
});

const { run } = await import('./_validate_entry.ts');
hooks.deregister();

const { failures } = run();
if (failures.length) {
  console.error(`FAIL: ${failures.length} issue(s)`);
  for (const f of failures.slice(0, 60)) console.error('  - ' + f);
  process.exit(1);
}
console.log('PASS: 40 topics, groups, related links, Place/WebPage schemas and language purity validated from source.');
