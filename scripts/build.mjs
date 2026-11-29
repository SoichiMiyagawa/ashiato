// node_modules からライブラリを vendor/ にコピーし、アプリに入れるファイルを www/ にまとめる
import { cpSync, rmSync, mkdirSync } from 'node:fs';

const copy = (from, to) => cpSync(from, to, { recursive: true });

mkdirSync('vendor/leaflet', { recursive: true });
copy('node_modules/leaflet/dist/leaflet.js', 'vendor/leaflet/leaflet.js');
copy('node_modules/leaflet/dist/leaflet.css', 'vendor/leaflet/leaflet.css');
copy('node_modules/leaflet/dist/images', 'vendor/leaflet/images');
copy('node_modules/@capacitor/core/dist/capacitor.js', 'vendor/capacitor.js');

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'app.js', 'style.css', 'sw.js', 'manifest.webmanifest', 'icons', 'vendor']) {
  copy(f, `www/${f}`);
}
console.log('built www/');
