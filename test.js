// The pipeline runs this before deploying. A failure blocks the release.
const fs = require('fs');
const assert = require('assert');

const window = {};
eval(fs.readFileSync('site/updates.js', 'utf8'));
assert(Array.isArray(window.UPDATES), 'UPDATES must be a list');
for (const u of window.UPDATES) {
  assert(/^\d{4}-\d{2}-\d{2}$/.test(u.date), 'date must be YYYY-MM-DD');
  assert(u.title && u.text, 'each update needs a title and text');
}
assert(fs.readFileSync('site/index.html', 'utf8').includes('updates.js'), 'index.html must load updates.js');
console.log('All checks passed');
