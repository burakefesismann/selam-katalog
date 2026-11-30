/**
 * npm run katalog:pdf  (önce npm run build)
 * dist/'i küçük bir yerel sunucuyla açar, katalog sayfalarını başsız tarayıcıyla A4 PDF'e basar (F6.6: üç sürüm):
 *   /katalog-yazdir/        → dist/selam-insaat-urun-katalogu.pdf        (tam: tüm kod tabloları; "Kataloğu indir")
 *   /katalog-yazdir/kisa/   → dist/selam-insaat-urun-katalogu-kisa.pdf   (ilk modeller + QR)
 *   /katalog-yazdir/vitrin/ → dist/selam-insaat-urun-katalogu-vitrin.pdf (kod tablosu yok)
 * Sayfalama sayfadaki betikle yapılır (src/scripts/katalog-sayfala.ts).
 * Tarayıcı: CHROME_PATH ortam değişkeni; yoksa Linux'ta google-chrome/chromium, Windows'ta Edge/Chrome.
 * GitHub Actions (ubuntu) her yayında çalıştırır (.github/workflows/deploy.yml).
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { KOK } from './ortak.ts';

const DIST = join(KOK, 'dist');
const BASE = '/selam-katalog/'; // astro.config.mjs > base (alan adı bağlanınca "/")
export const PDF_ADI = 'selam-insaat-urun-katalogu.pdf';
const SURUMLER = [
  { yol: 'katalog-yazdir/', ad: PDF_ADI },
  { yol: 'katalog-yazdir/kisa/', ad: 'selam-insaat-urun-katalogu-kisa.pdf' },
  { yol: 'katalog-yazdir/vitrin/', ad: 'selam-insaat-urun-katalogu-vitrin.pdf' },
];

if (!existsSync(join(DIST, 'katalog-yazdir', 'index.html'))) {
  console.error('✗ dist/katalog-yazdir bulunamadı. Önce: npm run build');
  process.exit(1);
}

function tarayiciBul(): string {
  const adaylar = [
    process.env.CHROME_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean) as string[];
  const bulunan = adaylar.find((a) => existsSync(a));
  if (!bulunan) {
    console.error('✗ Chrome/Edge bulunamadı. CHROME_PATH ortam değişkeniyle yolu verin.');
    process.exit(1);
  }
  return bulunan;
}

const TUR: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
};

// Basit statik sunucu: /selam-katalog/... → dist/...
const sunucu = createServer((istek, yanit) => {
  let yol = decodeURIComponent((istek.url ?? '/').split('?')[0]);
  if (!yol.startsWith(BASE)) {
    yanit.writeHead(404).end();
    return;
  }
  yol = yol.slice(BASE.length);
  let dosya = normalize(join(DIST, yol));
  if (!dosya.startsWith(DIST)) {
    yanit.writeHead(403).end();
    return;
  }
  if (existsSync(dosya) && statSync(dosya).isDirectory()) dosya = join(dosya, 'index.html');
  if (!existsSync(dosya)) {
    yanit.writeHead(404).end();
    return;
  }
  yanit.writeHead(200, { 'Content-Type': TUR[extname(dosya)] ?? 'application/octet-stream' });
  createReadStream(dosya).pipe(yanit);
});

await new Promise<void>((tamam) => sunucu.listen(0, '127.0.0.1', () => tamam()));
const adres = sunucu.address();
const port = typeof adres === 'object' && adres ? adres.port : 0;
const tarayici = tarayiciBul();
console.log(`Tarayıcı: ${tarayici}`);
let hata = false;
try {
  for (const { yol, ad } of SURUMLER) {
    const sayfa = `http://127.0.0.1:${port}${BASE}${yol}`;
    const cikti = join(DIST, ad);
    const profil = mkdtempSync(join(tmpdir(), 'selam-pdf-'));
    try {
      // Eşzamansız olmalı: execFileSync Node'u kilitler, yerel sunucu tarayıcıya cevap veremez (zaman aşımı)
      await promisify(execFile)(
        tarayici,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-sandbox',
          '--no-first-run',
          `--user-data-dir=${profil}`,
          '--no-pdf-header-footer',
          '--run-all-compositor-stages-before-draw',
          '--virtual-time-budget=60000',
          `--print-to-pdf=${resolve(cikti)}`,
          sayfa,
        ],
        { timeout: 300_000 },
      );
    } finally {
      rmSync(profil, { recursive: true, force: true });
    }
    if (!existsSync(cikti) || statSync(cikti).size < 10_000) {
      console.error(`✗ ${ad} üretilemedi.`);
      hata = true;
    } else {
      console.log(`✓ ${ad} — ${Math.round(statSync(cikti).size / 1024)} KB`);
    }
  }
} finally {
  sunucu.close();
}
if (hata) process.exit(1);
