import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('locales contain the same non-empty messages', async () => {
  const [uk, en] = await Promise.all(['uk', 'en'].map(async (locale) => JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8'))));
  function check(a, b) {
    assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
    for (const key of Object.keys(a)) {
      if (typeof a[key] === 'object' && a[key] !== null) check(a[key], b[key]);
      else { assert.equal(typeof b[key], 'string'); assert.ok(a[key].trim()); assert.ok(b[key].trim()); }
    }
  }
  check(uk, en);
});
