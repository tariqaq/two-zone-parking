import { readFileSync as read, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), at = (...p) => join(here, ...p);
mkdirSync(at('dist'), { recursive: true });
const vendor = f => read(at('vendor', f), 'utf8');
const url = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const main = vendor('three.module.min.js').replace(/(["'])\.\/three\.core\.min\.js\1/g, '"three-core"');
const importmap = JSON.stringify({ imports: {
  'three-core': url(vendor('three.core.min.js')),
  three: url(main),
  orbit: url(vendor('OrbitControls.js')),
} });
const data = JSON.parse(read(at('data.json'), 'utf8'));
const LT = String.fromCharCode(92) + 'u003c';
const json = v => JSON.stringify(v).replaceAll('<', LT);
const script = f => existsSync(at(f)) ? read(at(f), 'utf8').replaceAll('</script', '<' + String.fromCharCode(92) + '/script') : '';
const parts = { LICENSE: vendor('LICENSE').trim(), CSS: read(at('style.css'), 'utf8'), IMPORTMAP: importmap, BOARDS: json(data.BOARDS), PARTS: json(data.PARTS), NETS: json(data.NETS), CORE: script('core.js'), SIM: script('sim.js'), APP: script('app.js') };
const html = read(at('template.html'), 'utf8').replace(/@@(\w+)@@/g, (m, k) => parts[k] ?? m);
writeFileSync(at('dist', 'index.html'), html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB', parts.SIM ? 'with sim' : 'NO sim.js');
