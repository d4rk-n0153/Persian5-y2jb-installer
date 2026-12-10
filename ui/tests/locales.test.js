// SPDX-License-Identifier: GPL-3.0-or-later
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { en } from '../src/lib/locales/en.js';
import { fa } from '../src/lib/locales/fa.js';

// Every locale must expose exactly the same key tree, so no UI string can be
// missing in one language. Function strings must keep the same arity, so
// interpolated values (IPs, versions, counts) still land in the sentence.
function keyTree(value, path = []) {
  const keys = {};
  for (const [key, child] of Object.entries(value)) {
    const here = [...path, key];
    keys[key] =
      child !== null && typeof child === 'object' && !Array.isArray(child)
        ? keyTree(child, here)
        : typeof child === 'function'
          ? `fn/${child.length}`
          : 'string';
  }
  return keys;
}

test('fa and en locales have identical key sets and function arities', () => {
  assert.deepEqual(keyTree(fa), keyTree(en));
});

test('every fa string is non-empty and differs from the English fallback where it should', () => {
  const walk = (faNode, enNode) => {
    for (const [key, faValue] of Object.entries(faNode)) {
      const enValue = enNode[key];
      if (typeof faValue === 'string') {
        assert.notEqual(faValue.trim(), '', `fa.${key} is empty`);
        // Brand and technical terms intentionally stay Latin.
        if (!/^(Y2JB|Y2JB Installer|YouTube|USA|Europe|Japan|latest|pre-release|owner\/repo|Kernel R&W|Payload)$/.test(enValue)) {
          assert.notEqual(faValue, enValue, `fa.${key} is untranslated`);
        }
      } else if (typeof faValue === 'function') {
        assert.equal(faValue.length, enValue.length, `fa.${key} arity mismatch`);
      } else {
        walk(faValue, enValue);
      }
    }
  };
  walk(fa, en);
});
