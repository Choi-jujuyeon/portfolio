// 슬라이드를 PNG(장마다)와 PDF(버전마다)로 내보낸다.
// 사용: node tools/export.mjs [fe|pm ...]   (PLAYWRIGHT 경로는 환경변수 PW로 바꿀 수 있다)
// 결과: export/fe/01.png …, export/최주연_포트폴리오_FE.pdf
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW || 'playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const versions = process.argv.slice(2).length ? process.argv.slice(2) : ['fe', 'pm'];
const NAME = { fe: 'FE', pm: 'PM' };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

for (const v of versions) {
  const url = pathToFileURL(path.join(root, `${v}.html`)).href + '?export';
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.PF_READY === true);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  // 넘친 요소 찾기: 본문(.bd)이나 장 밖으로 나간 글자 상자
  const issues = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.slide').forEach((s, i) => {
      const sr = s.getBoundingClientRect();
      const bd = s.querySelector('.bd');
      const lim = bd ? bd.getBoundingClientRect().bottom : sr.bottom - 100;
      s.querySelectorAll('.bd *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (r.bottom > lim + 2 || r.right > sr.right - 60 || r.left < sr.left + 60) {
          out.push(`${String(i + 1).padStart(2, '0')} ${el.tagName.toLowerCase()}.${[...el.classList].join('.')} bottom+${Math.round(r.bottom - lim)} right=${Math.round(r.right - sr.left)} "${(el.textContent || '').trim().slice(0, 30)}"`);
        }
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow === 'hidden' && el.children.length === 0) {
          out.push(`${String(i + 1).padStart(2, '0')} clipped ${el.tagName.toLowerCase()}.${el.className}`);
        }
      });
      const hd = s.querySelector('.hd');
      if (hd && bd && hd.getBoundingClientRect().bottom > bd.getBoundingClientRect().top - 8) {
        out.push(`${String(i + 1).padStart(2, '0')} header overlaps body by ${Math.round(hd.getBoundingClientRect().bottom - bd.getBoundingClientRect().top + 8)}px`);
      }
    });
    return out;
  });
  // 바깥 상자가 넘치면 안쪽 요소도 모두 잡히므로 장마다 앞의 몇 개만 보인다
  const per = {};
  issues.forEach((l) => { const k = l.slice(0, 2); (per[k] ||= []).push(l); });
  console.log(`\n[${v}] overflow: ${issues.length ? '' : 'none'}`);
  Object.values(per).forEach((ls) => { ls.slice(0, 4).forEach((l) => console.log('  ' + l)); if (ls.length > 4) console.log(`  … +${ls.length - 4}`); });

  const dir = path.join(root, 'export', v);
  mkdirSync(dir, { recursive: true });
  const n = await page.locator('.slide').count();
  for (let i = 0; i < n; i++) {
    await page.locator('.slide').nth(i).screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, '0')}.png`) });
  }
  await page.pdf({ path: path.join(root, 'export', `최주연_포트폴리오_${NAME[v]}.pdf`), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  console.log(`[${v}] ${n} slides → export/${v}/, export/최주연_포트폴리오_${NAME[v]}.pdf`);
}
await browser.close();
