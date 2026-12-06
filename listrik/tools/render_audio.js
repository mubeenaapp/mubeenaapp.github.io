// Render the score (sound effects only, voiceover mode) with SOUND.renderOffline and write a 32-bit float WAV.
// usage: node render_audio.js OUT.wav
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), THREE_DIR = process.env.THREE_DIR || '';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  if (THREE_DIR) await page.route('https://cdn.jsdelivr.net/npm/three@0.187.0/**', (r) => r.fulfill({ path: path.join(THREE_DIR, path.basename(new URL(r.request().url()).pathname)), contentType: 'text/javascript' }));
  await page.route('http://local/**', (r) => { const f = path.join(ROOT, new URL(r.request().url()).pathname); r.fulfill({ path: f, contentType: f.endsWith('.js') ? 'text/javascript' : 'text/html' }); });
  await page.goto('http://local/dev.html?s=1&w=320&h=180');
  await page.waitForFunction(() => window.ready, null, { timeout: 300000 });
  const info = await page.evaluate(async () => {
    const r = await SOUND.renderOffline((k) => style.sound(k), window.DURATION, 48000, { voiceover: true });
    window.__pcm = new Uint8Array(r.inter.buffer);
    return { frames: r.frames, sr: r.sr, peak: r.peak, bytes: window.__pcm.length };
  });
  console.log('rendered', info.frames, 'frames at', info.sr, 'peak', info.peak.toFixed(3));
  const parts = [], CH = 8 << 20;
  for (let o = 0; o < info.bytes; o += CH) {
    const b64 = await page.evaluate(([o, n]) => { const u8 = window.__pcm.subarray(o, o + n); let s = ''; for (let j = 0; j < u8.length; j += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(j, j + 0x8000)); return btoa(s); }, [o, CH]);
    parts.push(Buffer.from(b64, 'base64'));
  }
  const data = Buffer.concat(parts), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16);
  h.writeUInt16LE(3, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(info.sr, 24); h.writeUInt32LE(info.sr * 8, 28); h.writeUInt16LE(8, 32); h.writeUInt16LE(32, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(process.argv[2], Buffer.concat([h, data]));
  console.log('wrote', process.argv[2]);
  await browser.close();
})();
