// Small fixes to the generated Android project: portrait only, keep app name, version from package.json
import { readFileSync, writeFileSync } from 'node:fs';

const mf = 'android/app/src/main/AndroidManifest.xml';
let m = readFileSync(mf, 'utf8');
if (!m.includes('screenOrientation')) m = m.replace('<activity', '<activity\n            android:screenOrientation="portrait"');
writeFileSync(mf, m);

const gf = 'android/app/build.gradle';
let g = readFileSync(gf, 'utf8');
const run = parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10);
const ver = JSON.parse(readFileSync('package.json', 'utf8')).version;
g = g.replace(/versionCode \d+/, `versionCode ${run}`).replace(/versionName "[^"]*"/, `versionName "${ver}.${run}"`);
writeFileSync(gf, g);
console.log('android patched: portrait, version', `${ver}.${run}`);
