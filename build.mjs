// 배포 전에 실행: node build.mjs
// index.html 내용의 해시를 버전으로 만들어 window.APP_VERSION 에 넣고, 같은 값으로 version.json 을 만든다.
// 해시는 APP_VERSION 값을 비운 상태로 계산하므로 여러 번 실행해도 결과가 같다.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const file = join(dir, 'index.html');
const RE = /window\.APP_VERSION="[^"]*"/;

const html = readFileSync(file, 'utf8');
if (!RE.test(html)) throw new Error('index.html 에서 window.APP_VERSION="..." 을 찾지 못했어요');

const blank = html.replace(RE, 'window.APP_VERSION=""');
const v = createHash('sha256').update(blank, 'utf8').digest('hex').slice(0, 10);

writeFileSync(file, blank.replace(RE, `window.APP_VERSION="${v}"`), 'utf8');
writeFileSync(join(dir, 'version.json'), JSON.stringify({ v, built: new Date().toISOString() }) + '\n', 'utf8');
console.log('APP_VERSION =', v);
