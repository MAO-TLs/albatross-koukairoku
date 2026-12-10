import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { REPOSITORY_URL } from '../site-target.mjs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('reader uses the shared script-version label', () => {
  const reader = read("app/script/page.tsx");
  const patch = JSON.parse(read("public/patch-release.json"));
  assert.equal(patch.scriptVersion, '1.0.3');
  assert.ok(reader.includes('Script version v{patch.scriptVersion}'));
  assert.ok(reader.includes('../../public/patch-release.json'));
});

test('GitHub navigation opens this title repository', () => {
  for (const file of ["app/SiteNav.tsx"]) {
    const text = read(file);
    assert.equal(REPOSITORY_URL, 'https://github.com/MAO-TLs/albatross-koukairoku');
    assert.ok(text.includes('href={REPOSITORY_URL}>GitHub</a>'), file);
    assert.ok(!text.includes('href="https://github.com/MAO-TLs">GitHub</a>'), file);
  }
});

test('release metadata links to the existing installation section', () => {
  const home = read("app/page.tsx");
  assert.ok(home.includes('href="#install">Installation instructions</a>'));
  assert.ok(home.includes('id="install"'));
  assert.ok(home.includes('Patch version'));
});

