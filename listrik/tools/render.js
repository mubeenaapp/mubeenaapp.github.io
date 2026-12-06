// Render the explainer to MP4 with headless Chrome: every frame is window.seek(i / fps), copied out as a JPEG and piped
// to ffmpeg. Workers take short segments from a queue (each its own browser), and the segments are joined at the end.
// usage: node render.js OUTDIR [--samples 8] [--w 1920] [--h 1080] [--workers 4] [--fps 30] [--seg 60] [--from 0] [--to N]
// Needs playwright (chromium) and ffmpeg. ROOT serves this folder; three.js is read from THREE_DIR when the CDN is blocked.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const THREE_DIR = process.env.THREE_DIR || '';
const args = process.argv.slice(2), out = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i > 0 ? +args[i + 1] : d; };
const SAMPLES = opt('samples', 8), W = opt('w', 1920), H = opt('h', 1080), WORKERS = opt('workers', 4), FPS = opt('fps', 30), SEG = opt('seg', 60), CRF = opt('crf', 16);
fs.mkdirSync(out, { recursive: true });
const log = (s) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${s}`; console.log(line); fs.appendFileSync(path.join(out, 'progress.log'), line + '\n'); };

async function openPage() {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  page.on('pageerror', (e) => log('pageerror ' + e.message));
  if (THREE_DIR) await page.route('https://cdn.jsdelivr.net/npm/three@0.187.0/**', (r) => r.fulfill({ path: path.join(THREE_DIR, path.basename(new URL(r.request().url()).pathname)), contentType: 'text/javascript' }));
  await page.route('http://local/**', (r) => { const f = path.join(ROOT, new URL(r.request().url()).pathname); if (!fs.existsSync(f)) return r.fulfill({ status: 404 }); r.fulfill({ path: f, contentType: f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); });
  await page.goto(`http://local/dev.html?s=${SAMPLES}&w=${W}&h=${H}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 600000 });
  return { browser, page };
}

function encoder(file) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', String(CRF), '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => ff.on('close', (c) => (c === 0 ? ok() : no(new Error('ffmpeg ' + c)))));
  return { write: (buf) => new Promise((ok) => (ff.stdin.write(buf) ? ok() : ff.stdin.once('drain', ok))), end: () => { ff.stdin.end(); return done; } };
}

(async () => {
  const first = await openPage();
  const duration = await first.page.evaluate(() => window.DURATION);
  const N = Math.ceil(duration * FPS), from = opt('from', 0), to = Math.min(N, opt('to', N));
  const segs = []; for (let a = from; a < to; a += SEG) segs.push([a, Math.min(to, a + SEG)]);
  log(`duration ${duration}s, frames ${from}..${to} of ${N}, ${segs.length} segments, ${W}x${H}, ${SAMPLES} samples, ${WORKERS} workers`);
  let next = 0, framesDone = 0; const t0 = Date.now();
  const work = async (k, ctx) => {
    ctx = ctx || (await openPage());
    while (next < segs.length) {
      const si = next++, [a, b] = segs[si], file = path.join(out, `seg_${String(si).padStart(5, '0')}.mp4`);
      if (fs.existsSync(file) && fs.existsSync(file + '.ok')) { framesDone += b - a; continue; }
      const enc = encoder(file);
      for (let i = a; i < b; i++) {
        const b64 = await ctx.page.evaluate(async (t) => { window.seek(t); const c = document.getElementById('c'); const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.97)); const u8 = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let j = 0; j < u8.length; j += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(j, j + 0x8000)); return btoa(s); }, i / FPS);
        await enc.write(Buffer.from(b64, 'base64'));
        framesDone++;
      }
      await enc.end(); fs.writeFileSync(file + '.ok', '');
      const el = (Date.now() - t0) / 1000, rate = framesDone / el;
      log(`worker ${k} segment ${si} (${a}-${b}) done; ${framesDone}/${to - from} frames, ${rate.toFixed(2)} fps, eta ${Math.round((to - from - framesDone) / rate / 60)} min`);
    }
    await ctx.browser.close();
  };
  await Promise.all(Array.from({ length: WORKERS }, (_, k) => work(k, k === 0 ? first : null)));
  fs.writeFileSync(path.join(out, 'list.txt'), segs.map((_, si) => `file 'seg_${String(si).padStart(5, '0')}.mp4'`).join('\n') + '\n');
  await new Promise((ok, no) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(out, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', path.join(out, 'video.mp4')], { stdio: 'inherit' }).on('close', (c) => (c === 0 ? ok() : no(new Error('concat ' + c)))));
  log('video.mp4 written');
})().catch((e) => { log('FAILED ' + e.stack); process.exit(1); });
