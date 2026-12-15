// Assemble the web app into www/ (bundles fonts and Capacitor scripts so the APK works offline)
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';

const nm = p => `node_modules/${p}`;
const need = p => { if (!existsSync(p)) throw new Error('Missing ' + p); return p; };

rmSync('www', { recursive: true, force: true });
mkdirSync('www/plugins', { recursive: true });
mkdirSync('www/fonts', { recursive: true });

cpSync('src', 'www', { recursive: true });
cpSync(need(nm('@capacitor/core/dist/capacitor.js')), 'www/capacitor.js');
cpSync(need(nm('@capacitor-community/text-to-speech/dist/plugin.js')), 'www/plugins/tts.js');
cpSync(need(nm('@capacitor/app/dist/plugin.js')), 'www/plugins/app.js');
cpSync(need(nm('peerjs/dist/peerjs.min.js')), 'www/peerjs.min.js');

const css = [];
for (const [pkg, weights] of [['hind-siliguri', [400, 600, 700]], ['galada', [400]]]) {
  const dir = nm('@fontsource/' + pkg);
  cpSync(need(dir + '/files'), `www/fonts/${pkg}/files`, { recursive: true });
  for (const w of weights) {
    cpSync(need(`${dir}/${w}.css`), `www/fonts/${pkg}/${w}.css`);
    css.push(`@import url("${pkg}/${w}.css");`);
  }
}
writeFileSync('www/fonts/fonts.css', css.join('\n') + '\n');
console.log('www/ built');
